import type { LocalizedText } from './localizedText';

export interface User {
  id: number;
  email: string;
  name: LocalizedText;
}

export interface UserRecord extends User {
  passwordHash: string;
}

export interface LoginInput {
  email: string;
  password: string;
}
