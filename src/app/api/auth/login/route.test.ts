/**
 * @jest-environment node
 */
import { SESSION_COOKIE, verifyToken } from '@/lib/server/jwt';
import { createJsonRequest } from '@/test/createJsonRequest';

import { POST } from './route';

describe('/api/auth/login', () => {
  beforeAll(() => {
    process.env.JWT_SECRET = 'test-secret';
  });

  it('logs in the demo user and sets a valid session cookie', async () => {
    const response = await POST(
      createJsonRequest('/api/auth/login', { email: 'manager@inventory.test', password: 'Inventory2026' }),
    );
    const sessionCookie = response.cookies.get(SESSION_COOKIE);

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ email: 'manager@inventory.test' });
    expect(sessionCookie?.httpOnly).toBe(true);
    expect(await verifyToken(sessionCookie?.value)).toBe(1);
  });

  it('rejects a wrong password without a cookie', async () => {
    const response = await POST(
      createJsonRequest('/api/auth/login', { email: 'manager@inventory.test', password: 'wrong' }),
    );

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ errors: { password: 'invalidCredentials' } });
    expect(response.cookies.get(SESSION_COOKIE)).toBeUndefined();
  });

  it('returns validation errors for empty fields', async () => {
    const response = await POST(createJsonRequest('/api/auth/login', { email: '', password: '' }));

    expect(response.status).toBe(400);
  });
});
