const request = require('supertest');
const app = require('../app');
const Product = require('../models/Product');
const {
  createTestUser,
  createTestAdmin,
  createTestProduct,
  createTestProducts,
  generateToken,
  getAuthHeader,
} = require('./utils/testHelpers');

describe('Product API', () => {
  describe('GET /api/products', () => {
    beforeEach(async () => {
      await createTestProducts(10);
    });

    it('should get all products', async () => {
      const response = await request(app)
        .get('/api/products')
        .expect(200);

      expect(response.body.products).toHaveLength(10);
      expect(response.body).toHaveProperty('total');
      expect(response.body).toHaveProperty('page');
      expect(response.body).toHaveProperty('pages');
    });

    it('should filter products by category', async () => {
      await createTestProduct({ category: 'women', name: 'Women Product' });

      const response = await request(app)
        .get('/api/products?category=women')
        .expect(200);

      expect(response.body.products.length).toBeGreaterThan(0);
      response.body.products.forEach(product => {
        expect(product.category).toBe('women');
      });
    });

    it('should search products by name', async () => {
      await createTestProduct({ name: 'Unique Product Name' });

      const response = await request(app)
        .get('/api/products?search=Unique')
        .expect(200);

      expect(response.body.products.length).toBeGreaterThan(0);
      expect(response.body.products[0].name).toContain('Unique');
    });

    it('should paginate products', async () => {
      const response = await request(app)
        .get('/api/products?page=1&limit=5')
        .expect(200);

      expect(response.body.products).toHaveLength(5);
      expect(response.body.page).toBe(1);
    });

    it('should filter by price range', async () => {
      const response = await request(app)
        .get('/api/products?minPrice=1000&maxPrice=1500')
        .expect(200);

      response.body.products.forEach(product => {
        expect(product.price).toBeGreaterThanOrEqual(1000);
        expect(product.price).toBeLessThanOrEqual(1500);
      });
    });
  });

  describe('GET /api/products/:id', () => {
    it('should get product by id', async () => {
      const product = await createTestProduct();

      const response = await request(app)
        .get(`/api/products/${product._id}`)
        .expect(200);

      expect(response.body._id).toBe(product._id.toString());
      expect(response.body.name).toBe(product.name);
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = '507f1f77bcf86cd799439011';
      
      const response = await request(app)
        .get(`/api/products/${fakeId}`)
        .expect(404);

      expect(response.body.message).toBe('Product not found');
    });

    it('should return 400 for invalid product id', async () => {
      const response = await request(app)
        .get('/api/products/invalid-id')
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });
  });

  describe('POST /api/products (Admin)', () => {
    let adminToken;

    beforeEach(async () => {
      const admin = await createTestAdmin();
      adminToken = generateToken(admin._id);
    });

    it('should create product as admin', async () => {
      const productData = {
        name: 'New Product',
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
        .post('/api/products')
        .set(getAuthHeader(adminToken))
        .send(productData)
        .expect(201);

      expect(response.body.name).toBe(productData.name);
      expect(response.body.price).toBe(productData.price);
      expect(response.body._id).toBeDefined();
    });

    it('should not create product without authentication', async () => {
      const productData = {
        name: 'New Product',
        price: 1999,
      };

      await request(app)
        .post('/api/products')
        .send(productData)
        .expect(401);
    });

    it('should not create product as regular user', async () => {
      const user = await createTestUser({ email: 'regularuser@example.com' });
      const userToken = generateToken(user._id);

      const productData = {
        name: 'New Product',
        price: 1999,
      };

      await request(app)
        .post('/api/products')
        .set(getAuthHeader(userToken))
        .send(productData)
        .expect(403);
    });

    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/products')
        .set(getAuthHeader(adminToken))
        .send({
          name: 'Incomplete Product',
          // missing required fields
        })
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });
  });

  describe('PUT /api/products/:id (Admin)', () => {
    let adminToken;
    let product;

    beforeEach(async () => {
      const admin = await createTestAdmin();
      adminToken = generateToken(admin._id);
      product = await createTestProduct();
    });

    it('should update product as admin', async () => {
      const updateData = {
        name: 'Updated Product Name',
        price: 2999,
      };

      const response = await request(app)
        .put(`/api/products/${product._id}`)
        .set(getAuthHeader(adminToken))
        .send(updateData)
        .expect(200);

      expect(response.body.name).toBe(updateData.name);
      expect(response.body.price).toBe(updateData.price);
    });

    it('should not update product without authentication', async () => {
      await request(app)
        .put(`/api/products/${product._id}`)
        .send({ name: 'Updated' })
        .expect(401);
    });

    it('should not update product as regular user', async () => {
      const user = await createTestUser({ email: 'updateuser@example.com' });
      const userToken = generateToken(user._id);

      await request(app)
        .put(`/api/products/${product._id}`)
        .set(getAuthHeader(userToken))
        .send({ name: 'Updated' })
        .expect(403);
    });
  });

  describe('DELETE /api/products/:id (Admin)', () => {
    let adminToken;
    let product;

    beforeEach(async () => {
      const admin = await createTestAdmin();
      adminToken = generateToken(admin._id);
      product = await createTestProduct();
    });

    it('should delete product as admin', async () => {
      await request(app)
        .delete(`/api/products/${product._id}`)
        .set(getAuthHeader(adminToken))
        .expect(200);

      const deletedProduct = await Product.findById(product._id);
      expect(deletedProduct).toBeNull();
    });

    it('should not delete product without authentication', async () => {
      await request(app)
        .delete(`/api/products/${product._id}`)
        .expect(401);
    });

    it('should not delete product as regular user', async () => {
      const user = await createTestUser({ email: 'deleteuser@example.com' });
      const userToken = generateToken(user._id);

      await request(app)
        .delete(`/api/products/${product._id}`)
        .set(getAuthHeader(userToken))
        .expect(403);
    });

    it('should return 404 when deleting non-existent product', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .delete(`/api/products/${fakeId}`)
        .set(getAuthHeader(adminToken))
        .expect(404);

      expect(response.body.message).toBe('Product not found');
    });
  });
});

// Made with Bob
