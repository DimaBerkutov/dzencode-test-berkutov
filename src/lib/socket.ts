export const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? 'http://localhost:4000';

export interface ServerToClientEvents {
  sessions: (count: number) => void;
}
