const request = require('supertest');
const app = require('../app');
const Order = require('../models/Order');
const {
  createTestUser,
  createTestAdmin,
  createTestProduct,
  generateToken,
  getAuthHeader,
} = require('./utils/testHelpers');

describe('Admin API', () => {
  let admin;
  let adminToken;
  let user;
  let userToken;
  let product;

  beforeEach(async () => {
    admin = await createTestAdmin({ email: 'admin@example.com' });
    adminToken = generateToken(admin._id);
    user = await createTestUser({ email: 'user@example.com' });
    userToken = generateToken(user._id);
    product = await createTestProduct();
  });

  describe('GET /api/admin/dashboard', () => {
    beforeEach(async () => {
      // Create some test data
      await Order.create({
        user: user._id,
        items: [
          {
            product: product._id,
            quantity: 1,
            size: 'M',
            color: 'Black',
            price: product.price,
          },
        ],
        totalAmount: product.price,
        shippingAddress: {
          fullName: 'John Doe',
          phone: '1234567890',
          addressLine1: '123 Main St',
          city: 'New York',
          state: 'NY',
          pincode: '10001',
        },
        paymentMethod: 'cod',
        paymentStatus: 'completed',
      });
    });

    it('should get dashboard statistics as admin', async () => {
      const response = await request(app)
        .get('/api/admin/dashboard')
        .set(getAuthHeader(adminToken))
        .expect(200);

      expect(response.body).toHaveProperty('totalUsers');
      expect(response.body).toHaveProperty('totalProducts');
      expect(response.body).toHaveProperty('totalOrders');
      expect(response.body).toHaveProperty('totalRevenue');
      expect(response.body).toHaveProperty('lowStockProducts');
      expect(response.body).toHaveProperty('recentOrders');
      expect(response.body).toHaveProperty('recentUsers');
      expect(response.body).toHaveProperty('categoryStats');
    });

    it('should not allow regular user to access dashboard', async () => {
      const response = await request(app)
        .get('/api/admin/dashboard')
        .set(getAuthHeader(userToken))
        .expect(403);

      expect(response.body.message).toBe('Not authorized as admin');
    });

    it('should require authentication', async () => {
      await request(app)
        .get('/api/admin/dashboard')
        .expect(401);
    });
  });

  describe('POST /api/admin/products', () => {
    it('should create product as admin', async () => {
      const productData = {
        name: 'Admin Created Product',
        brand: 'Test Brand',
        description: 'Test description',
        category: 'men',
        subcategory: 'Shirts',
        price: 1999,
        discount: 20,
        stock: 100,
        sizes: ['S', 'M', 'L'],
        colors: ['Red', 'Blue'],
        images: ['https://via.placeholder.com/400'],
        material: 'Cotton',
        careInstructions: 'Machine wash',
      };

      const response = await request(app)
        .post('/api/admin/products')
        .set(getAuthHeader(adminToken))
        .send(productData)
        .expect(201);

      expect(response.body.name).toBe(productData.name);
      expect(response.body.price).toBe(productData.price);
    });

    it('should not allow regular user to create product', async () => {
      const productData = {
        name: 'Test Product',
        price: 1999,
      };

      await request(app)
        .post('/api/admin/products')
        .set(getAuthHeader(userToken))
        .send(productData)
        .expect(403);
    });

    it('should require authentication', async () => {
      await request(app)
        .post('/api/admin/products')
        .send({ name: 'Test' })
        .expect(401);
    });
  });

  describe('PUT /api/admin/products/:id', () => {
    it('should update product as admin', async () => {
      const updateData = {
        name: 'Updated Product Name',
        price: 2999,
      };

      const response = await request(app)
        .put(`/api/admin/products/${product._id}`)
        .set(getAuthHeader(adminToken))
        .send(updateData)
        .expect(200);

      expect(response.body.name).toBe(updateData.name);
      expect(response.body.price).toBe(updateData.price);
    });

    it('should not allow regular user to update product', async () => {
      await request(app)
        .put(`/api/admin/products/${product._id}`)
        .set(getAuthHeader(userToken))
        .send({ name: 'Updated' })
        .expect(403);
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .put(`/api/admin/products/${fakeId}`)
        .set(getAuthHeader(adminToken))
        .send({ name: 'Updated' })
        .expect(404);

      expect(response.body.message).toBe('Product not found');
    });
  });

  describe('DELETE /api/admin/products/:id', () => {
    it('should delete product as admin', async () => {
      const response = await request(app)
        .delete(`/api/admin/products/${product._id}`)
        .set(getAuthHeader(adminToken))
        .expect(200);

      expect(response.body.message).toBe('Product deleted successfully');
    });

    it('should not allow regular user to delete product', async () => {
      await request(app)
        .delete(`/api/admin/products/${product._id}`)
        .set(getAuthHeader(userToken))
        .expect(403);
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .delete(`/api/admin/products/${fakeId}`)
        .set(getAuthHeader(adminToken))
        .expect(404);

      expect(response.body.message).toBe('Product not found');
    });
  });

  describe('PATCH /api/admin/products/:id/stock', () => {
    it('should update product stock as admin', async () => {
      const response = await request(app)
        .patch(`/api/admin/products/${product._id}/stock`)
        .set(getAuthHeader(adminToken))
        .send({ stock: 200 })
        .expect(200);

      expect(response.body.stock).toBe(200);
    });

    it('should not allow regular user to update stock', async () => {
      await request(app)
        .patch(`/api/admin/products/${product._id}/stock`)
        .set(getAuthHeader(userToken))
        .send({ stock: 200 })
        .expect(403);
    });
  });

  describe('PATCH /api/admin/products/:id/featured', () => {
    it('should toggle featured status as admin', async () => {
      const initialFeatured = product.featured || false;

      const response = await request(app)
        .patch(`/api/admin/products/${product._id}/featured`)
        .set(getAuthHeader(adminToken))
        .expect(200);

      expect(response.body.featured).toBe(!initialFeatured);
    });

    it('should not allow regular user to toggle featured', async () => {
      await request(app)
        .patch(`/api/admin/products/${product._id}/featured`)
        .set(getAuthHeader(userToken))
        .expect(403);
    });
  });

  describe('PATCH /api/admin/products/:id/trending', () => {
    it('should toggle trending status as admin', async () => {
      const initialTrending = product.trending || false;

      const response = await request(app)
        .patch(`/api/admin/products/${product._id}/trending`)
        .set(getAuthHeader(adminToken))
        .expect(200);

      expect(response.body.trending).toBe(!initialTrending);
    });

    it('should not allow regular user to toggle trending', async () => {
      await request(app)
        .patch(`/api/admin/products/${product._id}/trending`)
        .set(getAuthHeader(userToken))
        .expect(403);
    });
  });

  describe('PATCH /api/admin/products/:id/status', () => {
    it('should toggle product status as admin', async () => {
      const initialStatus = product.status;

      const response = await request(app)
        .patch(`/api/admin/products/${product._id}/status`)
        .set(getAuthHeader(adminToken))
        .expect(200);

      const expectedStatus = initialStatus === 'active' ? 'inactive' : 'active';
      expect(response.body.status).toBe(expectedStatus);
    });

    it('should not allow regular user to toggle status', async () => {
      await request(app)
        .patch(`/api/admin/products/${product._id}/status`)
        .set(getAuthHeader(userToken))
        .expect(403);
    });
  });

  describe('Admin Authorization', () => {
    it('should block all admin routes for regular users', async () => {
      const routes = [
        { method: 'get', path: '/api/admin/dashboard' },
        { method: 'post', path: '/api/admin/products' },
        { method: 'put', path: `/api/admin/products/${product._id}` },
        { method: 'delete', path: `/api/admin/products/${product._id}` },
        { method: 'patch', path: `/api/admin/products/${product._id}/stock` },
        { method: 'patch', path: `/api/admin/products/${product._id}/featured` },
        { method: 'patch', path: `/api/admin/products/${product._id}/trending` },
        { method: 'patch', path: `/api/admin/products/${product._id}/status` },
      ];

      for (const route of routes) {
        const response = await request(app)
          [route.method](route.path)
          .set(getAuthHeader(userToken))
          .send({});

        expect(response.status).toBe(403);
        expect(response.body.message).toBe('Not authorized as admin');
      }
    });

    it('should block all admin routes without authentication', async () => {
      const routes = [
        { method: 'get', path: '/api/admin/dashboard' },
        { method: 'post', path: '/api/admin/products' },
        { method: 'put', path: `/api/admin/products/${product._id}` },
        { method: 'delete', path: `/api/admin/products/${product._id}` },
        { method: 'patch', path: `/api/admin/products/${product._id}/stock` },
      ];

      for (const route of routes) {
        const response = await request(app)
          [route.method](route.path)
          .send({});

        expect(response.status).toBe(401);
      }
    });
  });
});

// Made with Bob
