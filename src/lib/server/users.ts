import usersData from '@/data/users.json';
import type { User, UserRecord } from '@/types/user';

const users: UserRecord[] = usersData;

export function toUser({ passwordHash: _passwordHash, ...user }: UserRecord): User {
  return user;
}

export function findUserRecordByEmail(email: string): UserRecord | undefined {
  return users.find((user) => user.email === email.toLowerCase());
}

export function findUserById(id: number): User | undefined {
  const user = users.find((user) => user.id === id);
  return user && toUser(user);
}
