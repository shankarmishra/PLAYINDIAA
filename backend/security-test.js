const request = require('supertest');
const app = require('./src/app');
const mongoose = require('mongoose');

// Security test suite for backend
describe('Backend Security Tests', () => {
  // Close DB connection after tests
  afterAll(async () => {
    await mongoose.connection.close();
  });

  // Test 1: SQL/NoSQL Injection Prevention
  test('should reject NoSQL injection attempts', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ 
        email: { '$ne': null }, 
        password: { '$ne': null } 
      });
    
    expect(res.status).not.toBe(200); // Should not authenticate with injection
  });

  // Test 2: Input Validation
  test('should validate input properly', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ 
        name: '',
        email: 'invalid-email',
        password: '123', // Too short
        mobile: 'invalid-mobile'
      });
    
    expect(res.status).toBe(400); // Should return validation error
  });

  // Test 3: Rate Limiting
  test('should enforce rate limiting', async () => {
    // This would require mocking the rate limiter to test properly
    const promises = [];
    for (let i = 0; i < 101; i++) {
      promises.push(request(app).get('/health'));
    }
    
    const responses = await Promise.all(promises);
    const rateLimitedResponses = responses.filter(r => r.status === 429);
    
    expect(rateLimitedResponses.length).toBeGreaterThan(0);
  });

  // Test 4: Authentication Required Endpoints
  test('should require authentication for protected routes', async () => {
    const res = await request(app)
      .get('/api/auth/me');
    
    expect(res.status).toBe(401); // Should require auth
  });

  // Test 5: Large Payload Protection
  test('should reject oversized payloads', async () => {
    const largePayload = 'x'.repeat(11 * 1024 * 1024); // 11 MB, exceeds limit
    
    const res = await request(app)
      .post('/api/users/profile')
      .send({ data: largePayload });
    
    expect(res.status).toBe(413); // Payload too large
  });

  // Test 6: Directory Traversal Prevention
  test('should prevent directory traversal', async () => {
    // This would be tested on file upload endpoints if they exist
    // For now, we'll test for common patterns in URL parameters
    const res = await request(app)
      .get('/api/users/../../../etc/passwd');
    
    expect(res.status).not.toBe(200); // Should not return system files
  });

  // Test 7: Sensitive Data Exposure
  test('should not expose sensitive data in error messages', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'nonexistent@example.com', password: 'wrong' });
    
    const responseText = JSON.stringify(res.body);
    expect(responseText.toLowerCase()).not.toContain('password');
    expect(responseText.toLowerCase()).not.toContain('stack');
    expect(responseText.toLowerCase()).not.toContain('sql');
  });
});

console.log('Backend security tests configured. Run with: npm test');