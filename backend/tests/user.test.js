const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const {
  createTestUser,
  generateToken,
  getAuthHeader,
} = require('./utils/testHelpers');

describe('User API', () => {
  let user;
  let token;

  beforeEach(async () => {
    user = await createTestUser();
    token = generateToken(user._id);
  });

  describe('GET /api/users/profile', () => {
    it('should get user profile', async () => {
      const response = await request(app)
        .get('/api/users/profile')
        .set(getAuthHeader(token))
        .expect(200);

      expect(response.body._id).toBe(user._id.toString());
      expect(response.body.email).toBe(user.email);
      expect(response.body.name).toBe(user.name);
      expect(response.body).not.toHaveProperty('password');
    });

    it('should require authentication', async () => {
      await request(app)
        .get('/api/users/profile')
        .expect(401);
    });
  });

  describe('PUT /api/users/profile', () => {
    it('should update user profile', async () => {
      const updateData = {
        name: 'Updated Name',
        email: 'updated@example.com',
        phone: '9876543210',
      };

      const response = await request(app)
        .put('/api/users/profile')
        .set(getAuthHeader(token))
        .send(updateData)
        .expect(200);

      expect(response.body.name).toBe(updateData.name);
      expect(response.body.email).toBe(updateData.email);
      expect(response.body.phone).toBe(updateData.phone);
    });

    it('should update preferred language', async () => {
      const response = await request(app)
        .put('/api/users/profile')
        .set(getAuthHeader(token))
        .send({
          name: user.name,
          email: user.email,
          preferredLanguage: 'ja',
        })
        .expect(200);

      expect(response.body.preferredLanguage).toBe('ja');
    });

    it('should require authentication', async () => {
      await request(app)
        .put('/api/users/profile')
        .send({ name: 'Updated Name' })
        .expect(401);
    });
  });

  describe('PUT /api/users/password', () => {
    it('should update password with correct current password', async () => {
      const response = await request(app)
        .put('/api/users/password')
        .set(getAuthHeader(token))
        .send({
          currentPassword: 'password123',
          newPassword: 'newpassword123',
        })
        .expect(200);

      expect(response.body.message).toBe('Password updated successfully');

      // Verify new password works
      const loginResponse = await request(app)
        .post('/api/auth/login')
        .send({
          email: user.email,
          password: 'newpassword123',
        })
        .expect(200);

      expect(loginResponse.body).toHaveProperty('token');
    });

    it('should not update password with incorrect current password', async () => {
      const response = await request(app)
        .put('/api/users/password')
        .set(getAuthHeader(token))
        .send({
          currentPassword: 'wrongpassword',
          newPassword: 'newpassword123',
        })
        .expect(400);

      expect(response.body.message).toBe('Current password is incorrect');
    });

    it('should require authentication', async () => {
      await request(app)
        .put('/api/users/password')
        .send({
          currentPassword: 'password123',
          newPassword: 'newpassword123',
        })
        .expect(401);
    });
  });

  describe('PUT /api/users/language', () => {
    it('should update user language preference', async () => {
      const response = await request(app)
        .put('/api/users/language')
        .set(getAuthHeader(token))
        .send({ language: 'hi' })
        .expect(200);

      expect(response.body.preferredLanguage).toBe('hi');

      const updatedUser = await User.findById(user._id);
      expect(updatedUser.preferredLanguage).toBe('hi');
    });

    it('should validate language code', async () => {
      const response = await request(app)
        .put('/api/users/language')
        .set(getAuthHeader(token))
        .send({ language: 'invalid' })
        .expect(400);

      expect(response.body.message).toBe('Invalid language');
    });

    it('should accept valid language codes', async () => {
      const languages = ['en', 'hi', 'ja'];

      for (const lang of languages) {
        const response = await request(app)
          .put('/api/users/language')
          .set(getAuthHeader(token))
          .send({ language: lang })
          .expect(200);

        expect(response.body.preferredLanguage).toBe(lang);
      }
    });

    it('should require authentication', async () => {
      await request(app)
        .put('/api/users/language')
        .send({ language: 'hi' })
        .expect(401);
    });
  });
});

// Made with Bob
