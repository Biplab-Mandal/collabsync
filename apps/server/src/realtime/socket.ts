import { createServer } from "http";
import { Server } from "socket.io";
import app from "../app";
import { registerSocketEvents } from "./events";
import { verifyToken } from "../auth/jwt.util";

export function initSocketServer(port: number) {
  const httpServer = createServer(app);

  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  /**
   * 🔐 JWT Authentication Middleware (Socket.IO)
   * Runs BEFORE any socket connection is accepted
   */
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;

      if (!token) {
        return next(new Error("Authentication token missing"));
      }

      const payload = verifyToken(token);

      // Attach trusted user identity to socket
      (socket as any).userId = payload.userId;

      next();
    } catch (err) {
      return next(new Error("Invalid or expired authentication token"));
    }
  });

  /**
   * 🔌 Authenticated socket connection
   */
  io.on("connection", (socket) => {
    console.log(
      `🔌 Client connected: ${socket.id} (userId=${(socket as any).userId})`
    );

    registerSocketEvents(io, socket);
  });

  /**
   * 🚀 Start HTTP + WebSocket server
   */
  httpServer.listen(port, () => {
    console.log(`⚡ Realtime server running on port ${port}`);
  });
}
