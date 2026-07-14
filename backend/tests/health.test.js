const request = require('supertest');
const app = require('../app');

describe('Health Check', () => {
  it('should return OK status', async () => {
    const response = await request(app)
      .get('/api/health')
      .expect(200);

    expect(response.body.status).toBe('OK');
    expect(response.body.message).toBe('Server is running');
  });
});

// Made with Bob
