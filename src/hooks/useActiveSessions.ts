import { useEffect, useState } from 'react';
import type { Socket } from 'socket.io-client';

import { SOCKET_URL, type ServerToClientEvents } from '@/lib/socket';

export function useActiveSessions(): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let socket: Socket<ServerToClientEvents> | null = null;
    let isActive = true;

    import('socket.io-client').then(({ io }) => {
      if (!isActive) return;

      socket = io(SOCKET_URL, { transports: ['websocket'], closeOnBeforeunload: true });
      socket.on('sessions', setCount);
      socket.on('disconnect', () => setCount(null));
    });

    return () => {
      isActive = false;
      socket?.disconnect();
    };
  }, []);

  return count;
}
