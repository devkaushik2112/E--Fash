const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const {
  createTestUser,
  createTestProduct,
  generateToken,
  getAuthHeader,
} = require('./utils/testHelpers');

describe('Cart API', () => {
  let user;
  let token;
  let product;

  beforeEach(async () => {
    user = await createTestUser();
    token = generateToken(user._id);
    product = await createTestProduct();
  });

  describe('GET /api/cart', () => {
    it('should get empty cart for new user', async () => {
      const response = await request(app)
        .get('/api/cart')
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should get cart with items', async () => {
      await User.findByIdAndUpdate(user._id, {
        cart: [{
          product: product._id,
          quantity: 2,
          size: 'M',
          color: 'Black',
        }],
      });

      const response = await request(app)
        .get('/api/cart')
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].quantity).toBe(2);
      expect(response.body[0].size).toBe('M');
      expect(response.body[0].product).toHaveProperty('name');
    });

    it('should require authentication', async () => {
      await request(app)
        .get('/api/cart')
        .expect(401);
    });
  });

  describe('POST /api/cart', () => {
    it('should add item to cart', async () => {
      const cartItem = {
        productId: product._id.toString(),
        quantity: 2,
        size: 'L',
        color: 'Blue',
      };

      const response = await request(app)
        .post('/api/cart')
        .set(getAuthHeader(token))
        .send(cartItem)
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].quantity).toBe(2);
      expect(response.body[0].size).toBe('L');
      expect(response.body[0].color).toBe('Blue');
    });

    it('should update quantity if item already exists', async () => {
      // Add item first time
      await request(app)
        .post('/api/cart')
        .set(getAuthHeader(token))
        .send({
          productId: product._id.toString(),
          quantity: 1,
          size: 'M',
          color: 'Black',
        });

      // Add same item again
      const response = await request(app)
        .post('/api/cart')
        .set(getAuthHeader(token))
        .send({
          productId: product._id.toString(),
          quantity: 2,
          size: 'M',
          color: 'Black',
        })
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].quantity).toBe(3);
    });

    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/cart')
        .set(getAuthHeader(token))
        .send({
          productId: product._id.toString(),
          // missing quantity, size, color
        })
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    it('should not add item with invalid product id', async () => {
      const response = await request(app)
        .post('/api/cart')
        .set(getAuthHeader(token))
        .send({
          productId: '507f1f77bcf86cd799439011',
          quantity: 1,
          size: 'M',
          color: 'Black',
        })
        .expect(404);

      expect(response.body.message).toBe('Product not found');
    });

    it('should require authentication', async () => {
      await request(app)
        .post('/api/cart')
        .send({
          productId: product._id.toString(),
          quantity: 1,
          size: 'M',
          color: 'Black',
        })
        .expect(401);
    });
  });

  describe('PUT /api/cart/:itemId', () => {
    let cartItemId;

    beforeEach(async () => {
      const updatedUser = await User.findByIdAndUpdate(
        user._id,
        {
          cart: [{
            product: product._id,
            quantity: 1,
            size: 'M',
            color: 'Black',
          }],
        },
        { new: true }
      );
      cartItemId = updatedUser.cart[0]._id.toString();
    });

    it('should update cart item quantity', async () => {
      const response = await request(app)
        .put(`/api/cart/${cartItemId}`)
        .set(getAuthHeader(token))
        .send({ quantity: 5 })
        .expect(200);

      expect(response.body[0].quantity).toBe(5);
    });

    it('should update cart item size and color', async () => {
      const response = await request(app)
        .put(`/api/cart/${cartItemId}`)
        .set(getAuthHeader(token))
        .send({
          quantity: 2,
          size: 'XL',
          color: 'Red',
        })
        .expect(200);

      expect(response.body[0].quantity).toBe(2);
      expect(response.body[0].size).toBe('XL');
      expect(response.body[0].color).toBe('Red');
    });

    it('should return 404 for non-existent cart item', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .put(`/api/cart/${fakeId}`)
        .set(getAuthHeader(token))
        .send({ quantity: 2 })
        .expect(404);

      expect(response.body.message).toBe('Cart item not found');
    });

    it('should require authentication', async () => {
      await request(app)
        .put(`/api/cart/${cartItemId}`)
        .send({ quantity: 2 })
        .expect(401);
    });
  });

  describe('DELETE /api/cart/:itemId', () => {
    let cartItemId;

    beforeEach(async () => {
      const updatedUser = await User.findByIdAndUpdate(
        user._id,
        {
          cart: [{
            product: product._id,
            quantity: 1,
            size: 'M',
            color: 'Black',
          }],
        },
        { new: true }
      );
      cartItemId = updatedUser.cart[0]._id.toString();
    });

    it('should remove item from cart', async () => {
      const response = await request(app)
        .delete(`/api/cart/${cartItemId}`)
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body).toHaveLength(0);
    });

    it('should return 404 for non-existent cart item', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .delete(`/api/cart/${fakeId}`)
        .set(getAuthHeader(token))
        .expect(404);

      expect(response.body.message).toBe('Cart item not found');
    });

    it('should require authentication', async () => {
      await request(app)
        .delete(`/api/cart/${cartItemId}`)
        .expect(401);
    });
  });

  describe('DELETE /api/cart', () => {
    beforeEach(async () => {
      await User.findByIdAndUpdate(user._id, {
        cart: [
          {
            product: product._id,
            quantity: 1,
            size: 'M',
            color: 'Black',
          },
          {
            product: product._id,
            quantity: 2,
            size: 'L',
            color: 'White',
          },
        ],
      });
    });

    it('should clear entire cart', async () => {
      const response = await request(app)
        .delete('/api/cart')
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body.message).toBe('Cart cleared successfully');

      const updatedUser = await User.findById(user._id);
      expect(updatedUser.cart).toHaveLength(0);
    });

    it('should require authentication', async () => {
      await request(app)
        .delete('/api/cart')
        .expect(401);
    });
  });
});

// Made with Bob
