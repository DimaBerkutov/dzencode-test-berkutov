/**
 * @jest-environment node
 */
import { SESSION_COOKIE } from '@/lib/server/jwt';

import { POST } from './route';

describe('/api/auth/logout', () => {
  it('removes the session cookie', () => {
    const response = POST();

    expect(response.status).toBe(204);
    expect(response.cookies.get(SESSION_COOKIE)?.value).toBe('');
  });
});
