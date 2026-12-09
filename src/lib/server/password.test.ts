import users from '@/data/users.json';

import { verifyPassword } from './password';

const passwordHash = users[0]?.passwordHash ?? '';

describe('verifyPassword', () => {
  it('accepts the right password', () => {
    expect(verifyPassword('Inventory2026', passwordHash)).toBe(true);
  });

  it('rejects a wrong password', () => {
    expect(verifyPassword('inventory2026', passwordHash)).toBe(false);
  });

  it('rejects a broken hash', () => {
    expect(verifyPassword('Inventory2026', 'no-separator')).toBe(false);
  });
});
