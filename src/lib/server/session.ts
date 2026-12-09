import { cookies } from 'next/headers';

import { SESSION_COOKIE, verifyToken } from '@/lib/server/jwt';
import { findUserById } from '@/lib/server/users';
import type { User } from '@/types/user';

export async function getCurrentUser(): Promise<User | null> {
  const userId = await verifyToken((await cookies()).get(SESSION_COOKIE)?.value);
  return (userId && findUserById(userId)) || null;
}
