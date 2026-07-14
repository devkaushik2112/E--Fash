const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const {
  createTestUser,
  createTestProduct,
  generateToken,
  getAuthHeader,
} = require('./utils/testHelpers');

describe('Wishlist API', () => {
  let user;
  let token;
  let product;

  beforeEach(async () => {
    user = await createTestUser();
    token = generateToken(user._id);
    product = await createTestProduct();
  });

  describe('GET /api/wishlist', () => {
    it('should get empty wishlist for new user', async () => {
      const response = await request(app)
        .get('/api/wishlist')
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should get wishlist with items', async () => {
      await User.findByIdAndUpdate(user._id, {
        wishlist: [product._id],
      });

      const response = await request(app)
        .get('/api/wishlist')
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0]).toHaveProperty('name');
      expect(response.body[0]._id).toBe(product._id.toString());
    });

    it('should require authentication', async () => {
      await request(app)
        .get('/api/wishlist')
        .expect(401);
    });
  });

  describe('POST /api/wishlist', () => {
    it('should add product to wishlist', async () => {
      const response = await request(app)
        .post('/api/wishlist')
        .set(getAuthHeader(token))
        .send({ productId: product._id.toString() })
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0]._id).toBe(product._id.toString());
    });

    it('should not add duplicate product to wishlist', async () => {
      // Add product first time
      await request(app)
        .post('/api/wishlist')
        .set(getAuthHeader(token))
        .send({ productId: product._id.toString() });

      // Try to add same product again
      const response = await request(app)
        .post('/api/wishlist')
        .set(getAuthHeader(token))
        .send({ productId: product._id.toString() })
        .expect(400);

      expect(response.body.message).toBe('Product already in wishlist');
    });

    it('should not add non-existent product', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .post('/api/wishlist')
        .set(getAuthHeader(token))
        .send({ productId: fakeId })
        .expect(404);

      expect(response.body.message).toBe('Product not found');
    });

    it('should require productId', async () => {
      const response = await request(app)
        .post('/api/wishlist')
        .set(getAuthHeader(token))
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    it('should require authentication', async () => {
      await request(app)
        .post('/api/wishlist')
        .send({ productId: product._id.toString() })
        .expect(401);
    });
  });

  describe('DELETE /api/wishlist/:productId', () => {
    beforeEach(async () => {
      await User.findByIdAndUpdate(user._id, {
        wishlist: [product._id],
      });
    });

    it('should remove product from wishlist', async () => {
      const response = await request(app)
        .delete(`/api/wishlist/${product._id}`)
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body).toHaveLength(0);
    });

    it('should return 404 if product not in wishlist', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .delete(`/api/wishlist/${fakeId}`)
        .set(getAuthHeader(token))
        .expect(404);

      expect(response.body.message).toBe('Product not found in wishlist');
    });

    it('should require authentication', async () => {
      await request(app)
        .delete(`/api/wishlist/${product._id}`)
        .expect(401);
    });
  });

  describe('DELETE /api/wishlist', () => {
    beforeEach(async () => {
      const product2 = await createTestProduct({ name: 'Product 2' });
      await User.findByIdAndUpdate(user._id, {
        wishlist: [product._id, product2._id],
      });
    });

    it('should clear entire wishlist', async () => {
      const response = await request(app)
        .delete('/api/wishlist')
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body.message).toBe('Wishlist cleared successfully');

      const updatedUser = await User.findById(user._id);
      expect(updatedUser.wishlist).toHaveLength(0);
    });

    it('should require authentication', async () => {
      await request(app)
        .delete('/api/wishlist')
        .expect(401);
    });
  });
});

// Made with Bob
