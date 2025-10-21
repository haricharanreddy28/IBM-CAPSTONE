import request from 'supertest';
import app from '../src/server.js';

describe('Auth', () => {
  it('rejects invalid login', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'x@example.com', password: 'nope123' });
    expect(res.statusCode).toBe(400);
  });
});

