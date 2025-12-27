import { io } from "socket.io-client";

/**
 * 🔐 Paste JWT obtained from POST /auth/login
 * Example:
 * curl -X POST http://localhost:4000/auth/login \
 *   -H "Content-Type: application/json" \
 *   -d '{"email":"test@test.com","password":"123456"}'
 */
const JWT_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImVtYWlsIjoidXNlcjFAdGVzdC5jb20iLCJpYXQiOjE3NjY4MTM2MDgsImV4cCI6MTc2NjgxNzIwOH0.lu8vWwMs8Vn0hPkn08E7VwhtigRi3vRjEfDHbetw65A";

const socket = io("http://localhost:4000", {
  auth: {
    token: JWT_TOKEN,
  },
});

const roomId = "room-1";
const documentId = "doc-1";

socket.on("connect", () => {
  console.log("✅ Connected to server:", socket.id);

  socket.emit("join-room", {
  roomId: "room-1",
  documentId: "doc-1",
});


  setTimeout(() => {
    socket.emit("sync-update", {
      roomId,
      documentId,
      operation: {
        opId: crypto.randomUUID(),
        baseVersion: 0,
        timestamp: Date.now(),
        change: "Hello ",
      },
    });
  }, 2000);
});

socket.on("user-joined", (id) => {
  console.log("👤 User joined:", id);
});

socket.on("sync-update", (data) => {
  console.log("📡 Sync update received:", data);
});

socket.on("error", (err) => {
  console.error("❌ Socket error:", err);
});

socket.on("disconnect", () => {
  console.log("❌ Disconnected from server");
});
