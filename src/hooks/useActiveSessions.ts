import { useEffect, useState } from 'react';
import { io, type Socket } from 'socket.io-client';

import { SOCKET_URL, type ServerToClientEvents } from '@/lib/socket';

export function useActiveSessions(): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const socket: Socket<ServerToClientEvents> = io(SOCKET_URL);

    socket.on('sessions', setCount);
    socket.on('disconnect', () => setCount(null));

    return () => {
      socket.disconnect();
    };
  }, []);

  return count;
}
