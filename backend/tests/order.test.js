const request = require('supertest');
const app = require('../app');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const {
  createTestUser,
  createTestAdmin,
  createTestProduct,
  generateToken,
  getAuthHeader,
} = require('./utils/testHelpers');

describe('Order API', () => {
  let user;
  let token;
  let product;

  beforeEach(async () => {
    user = await createTestUser();
    token = generateToken(user._id);
    product = await createTestProduct({ stock: 100 });
  });

  describe('POST /api/orders', () => {
    it('should create order successfully', async () => {
      const orderData = {
        items: [
          {
            product: product._id,
            quantity: 2,
            size: 'M',
            color: 'Black',
            price: product.price,
          },
        ],
        totalAmount: product.price * 2,
        shippingAddress: {
          fullName: 'John Doe',
          phone: '1234567890',
          addressLine1: '123 Main St',
          city: 'New York',
          state: 'NY',
          pincode: '10001',
        },
        paymentMethod: 'cod',
        clearCart: false,
      };

      const response = await request(app)
        .post('/api/orders')
        .set(getAuthHeader(token))
        .send(orderData)
        .expect(201);

      expect(response.body).toHaveProperty('_id');
      expect(response.body.items).toHaveLength(1);
      expect(response.body.totalAmount).toBe(orderData.totalAmount);
      expect(response.body.orderStatus).toBe('processing');
      expect(response.body.paymentStatus).toBe('pending');
    });

    it('should reduce product stock after order', async () => {
      const initialStock = product.stock;
      const orderQuantity = 5;

      const orderData = {
        items: [
          {
            product: product._id,
            quantity: orderQuantity,
            size: 'M',
            color: 'Black',
            price: product.price,
          },
        ],
        totalAmount: product.price * orderQuantity,
        shippingAddress: {
          fullName: 'John Doe',
          phone: '1234567890',
          addressLine1: '123 Main St',
          city: 'New York',
          state: 'NY',
          pincode: '10001',
        },
        paymentMethod: 'cod',
        clearCart: false,
      };

      await request(app)
        .post('/api/orders')
        .set(getAuthHeader(token))
        .send(orderData)
        .expect(201);

      const updatedProduct = await Product.findById(product._id);
      expect(updatedProduct.stock).toBe(initialStock - orderQuantity);
    });

    it('should clear cart when clearCart is true', async () => {
      // Add items to cart
      await User.findByIdAndUpdate(user._id, {
        cart: [
          {
            product: product._id,
            quantity: 1,
            size: 'M',
            color: 'Black',
          },
        ],
      });

      const orderData = {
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
        clearCart: true,
      };

      await request(app)
        .post('/api/orders')
        .set(getAuthHeader(token))
        .send(orderData)
        .expect(201);

      const updatedUser = await User.findById(user._id);
      expect(updatedUser.cart).toHaveLength(0);
    });

    it('should not create order with insufficient stock', async () => {
      const orderData = {
        items: [
          {
            product: product._id,
            quantity: 200, // More than available stock
            size: 'M',
            color: 'Black',
            price: product.price,
          },
        ],
        totalAmount: product.price * 200,
        shippingAddress: {
          fullName: 'John Doe',
          phone: '1234567890',
          addressLine1: '123 Main St',
          city: 'New York',
          state: 'NY',
          pincode: '10001',
        },
        paymentMethod: 'cod',
        clearCart: false,
      };

      const response = await request(app)
        .post('/api/orders')
        .set(getAuthHeader(token))
        .send(orderData)
        .expect(400);

      expect(response.body.message).toContain('Insufficient stock');
    });

    it('should not create order with empty cart', async () => {
      const orderData = {
        items: [],
        totalAmount: 0,
        shippingAddress: {
          fullName: 'John Doe',
          phone: '1234567890',
          addressLine1: '123 Main St',
          city: 'New York',
          state: 'NY',
          pincode: '10001',
        },
        paymentMethod: 'cod',
        clearCart: false,
      };

      const response = await request(app)
        .post('/api/orders')
        .set(getAuthHeader(token))
        .send(orderData)
        .expect(400);

      expect(response.body.message).toBe('Cart is empty');
    });

    it('should not create order without shipping address', async () => {
      const orderData = {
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
        paymentMethod: 'cod',
        clearCart: false,
      };

      const response = await request(app)
        .post('/api/orders')
        .set(getAuthHeader(token))
        .send(orderData)
        .expect(400);

      expect(response.body.message).toBe('Shipping address is required');
    });

    it('should mark product as inactive when stock reaches 0', async () => {
      const lowStockProduct = await createTestProduct({ stock: 5 });

      const orderData = {
        items: [
          {
            product: lowStockProduct._id,
            quantity: 5,
            size: 'M',
            color: 'Black',
            price: lowStockProduct.price,
          },
        ],
        totalAmount: lowStockProduct.price * 5,
        shippingAddress: {
          fullName: 'John Doe',
          phone: '1234567890',
          addressLine1: '123 Main St',
          city: 'New York',
          state: 'NY',
          pincode: '10001',
        },
        paymentMethod: 'cod',
        clearCart: false,
      };

      await request(app)
        .post('/api/orders')
        .set(getAuthHeader(token))
        .send(orderData)
        .expect(201);

      const updatedProduct = await Product.findById(lowStockProduct._id);
      expect(updatedProduct.stock).toBe(0);
      expect(updatedProduct.status).toBe('inactive');
    });

    it('should require authentication', async () => {
      const orderData = {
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
        clearCart: false,
      };

      await request(app)
        .post('/api/orders')
        .send(orderData)
        .expect(401);
    });
  });

  describe('GET /api/orders', () => {
    beforeEach(async () => {
      // Create test orders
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
      });
    });

    it('should get user orders', async () => {
      const response = await request(app)
        .get('/api/orders')
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].user).toBe(user._id.toString());
    });

    it('should require authentication', async () => {
      await request(app)
        .get('/api/orders')
        .expect(401);
    });
  });

  describe('GET /api/orders/:id', () => {
    let order;

    beforeEach(async () => {
      order = await Order.create({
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
      });
    });

    it('should get order by id', async () => {
      const response = await request(app)
        .get(`/api/orders/${order._id}`)
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body._id).toBe(order._id.toString());
      expect(response.body.totalAmount).toBe(order.totalAmount);
    });

    it('should not allow user to view other user orders', async () => {
      const otherUser = await createTestUser({ email: 'other@example.com' });
      const otherToken = generateToken(otherUser._id);

      const response = await request(app)
        .get(`/api/orders/${order._id}`)
        .set(getAuthHeader(otherToken))
        .expect(403);

      expect(response.body.message).toBe('Not authorized to view this order');
    });

    it('should allow admin to view any order', async () => {
      const admin = await createTestAdmin({ email: 'orderadmin@example.com' });
      const adminToken = generateToken(admin._id);

      const response = await request(app)
        .get(`/api/orders/${order._id}`)
        .set(getAuthHeader(adminToken))
        .expect(200);

      expect(response.body._id).toBe(order._id.toString());
    });

    it('should return 404 for non-existent order', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .get(`/api/orders/${fakeId}`)
        .set(getAuthHeader(token))
        .expect(404);

      expect(response.body.message).toBe('Order not found');
    });

    it('should require authentication', async () => {
      await request(app)
        .get(`/api/orders/${order._id}`)
        .expect(401);
    });
  });

  describe('PUT /api/orders/:id (Admin)', () => {
    let adminToken;
    let order;

    beforeEach(async () => {
      const admin = await createTestAdmin({ email: 'updateadmin@example.com' });
      adminToken = generateToken(admin._id);

      order = await Order.create({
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
      });
    });

    it('should update order status as admin', async () => {
      const response = await request(app)
        .put(`/api/orders/${order._id}`)
        .set(getAuthHeader(adminToken))
        .send({
          orderStatus: 'shipped',
          paymentStatus: 'completed',
        })
        .expect(200);

      expect(response.body.orderStatus).toBe('shipped');
      expect(response.body.paymentStatus).toBe('completed');
    });

    it('should not update order as regular user', async () => {
      await request(app)
        .put(`/api/orders/${order._id}`)
        .set(getAuthHeader(token))
        .send({
          orderStatus: 'shipped',
        })
        .expect(403);
    });

    it('should return 404 for non-existent order', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .put(`/api/orders/${fakeId}`)
        .set(getAuthHeader(adminToken))
        .send({
          orderStatus: 'shipped',
        })
        .expect(404);

      expect(response.body.message).toBe('Order not found');
    });

    it('should require authentication', async () => {
      await request(app)
        .put(`/api/orders/${order._id}`)
        .send({
          orderStatus: 'shipped',
        })
        .expect(401);
    });
  });
});

// Made with Bob
