import { createServer } from 'node:http';

import { Server } from 'socket.io';

import type { ServerToClientEvents } from '../src/lib/socket';

const PORT = Number(process.env.SOCKET_PORT ?? 4000);
const CLIENT_URL = process.env.CLIENT_URL ?? 'http://localhost:3000';

const httpServer = createServer();
const io = new Server<Record<string, never>, ServerToClientEvents>(httpServer, {
  cors: { origin: CLIENT_URL },
  pingInterval: 10_000,
  pingTimeout: 5_000,
});

function emitSessions() {
  io.emit('sessions', io.of('/').sockets.size);
}

io.on('connection', (socket) => {
  emitSessions();
  socket.on('disconnect', emitSessions);
});

httpServer.listen(PORT);
