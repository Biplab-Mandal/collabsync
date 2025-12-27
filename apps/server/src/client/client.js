const socket = io();

const roomId = "room-1";
const documentId = "doc-1";
const editor = document.getElementById("editor");

let currentVersion = 0;

socket.on("connect", () => {
  console.log("Connected:", socket.id);
  socket.emit("join-room", roomId);
});

editor.addEventListener("input", () => {
  const change = editor.value;

  socket.emit("sync-update", {
    roomId,
    documentId,
    operation: {
      opId: crypto.randomUUID(),
      clientId: socket.id,
      baseVersion: currentVersion,
      timestamp: Date.now(),
      change,
    },
  });
});

socket.on("sync-update", ({ state }) => {
  editor.value = state.content;
  currentVersion = state.version;
});
