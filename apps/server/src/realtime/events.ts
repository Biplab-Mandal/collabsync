import { Server, Socket } from "socket.io";
import { joinRoom } from "./rooms";
import { processOperation } from "../collaboration/sync.engine";
import {
  getUserRole,
  grantPermission,
} from "../auth/authorization.store";
import { canEdit } from "../auth/authorization.service";

/**
 * Simple per-socket rate limiter
 */
const socketRateMap = new Map<
  string,
  { count: number; windowStart: number }
>();

function isRateLimited(socketId: string): boolean {
  const now = Date.now();
  const WINDOW_MS = 1000;
  const MAX_EVENTS = 10;

  const record = socketRateMap.get(socketId);

  if (!record) {
    socketRateMap.set(socketId, { count: 1, windowStart: now });
    return false;
  }

  if (now - record.windowStart > WINDOW_MS) {
    socketRateMap.set(socketId, { count: 1, windowStart: now });
    return false;
  }

  record.count++;
  return record.count > MAX_EVENTS;
}

export function registerSocketEvents(io: Server, socket: Socket) {
  /**
   * Join collaboration room
   * 🔑 Ownership is tied to DOCUMENT, not room
   */
  socket.on(
    "join-room",
    ({ roomId, documentId }: { roomId: string; documentId: string }) => {
      const userId = (socket as any).userId;

      if (!userId) {
        socket.emit("error", { message: "Unauthenticated socket" });
        return;
      }

      socket.join(roomId);
      joinRoom(roomId, socket.id);

      // 🔑 Seed ownership using DOCUMENT ID
      const existingRole = getUserRole(documentId, userId);
      if (!existingRole) {
        grantPermission(documentId, userId, "OWNER");
      }

      socket.to(roomId).emit("user-joined", socket.id);
    }
  );

  /**
   * 🔐 Secure, rate-limited, authorization-aware sync
   */
  socket.on("sync-update", ({ roomId, documentId, operation }) => {
    const userId = (socket as any).userId;

    if (!userId) {
      socket.emit("error", { message: "Unauthenticated socket" });
      return;
    }

    if (isRateLimited(socket.id)) {
      socket.emit("error", { message: "Rate limit exceeded" });
      return;
    }

    // 🔐 Authorization against DOCUMENT
    const role = getUserRole(documentId, userId);
    if (!canEdit(role)) {
      socket.emit("error", {
        message: "Permission denied: cannot edit document",
      });
      return;
    }

    const resolvedState = processOperation(documentId, {
      ...operation,
      userId,
    });

    io.to(roomId).emit("sync-update", {
      documentId,
      state: resolvedState,
    });
  });

  socket.on("disconnect", () => {
    console.log(
      `❌ Client disconnected: ${socket.id} (userId=${(socket as any).userId})`
    );
    socketRateMap.delete(socket.id);
  });
}
