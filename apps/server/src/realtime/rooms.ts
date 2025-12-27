const rooms = new Map<string, Set<string>>();

export function joinRoom(roomId: string, socketId: string) {
  if (!rooms.has(roomId)) {
    rooms.set(roomId, new Set());
  }
  rooms.get(roomId)!.add(socketId);
}

export function leaveRoom(roomId: string, socketId: string) {
  rooms.get(roomId)?.delete(socketId);
}

export function getRoomMembers(roomId: string) {
  return rooms.get(roomId) || new Set();
}
