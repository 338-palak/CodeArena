import WebSocket, { WebSocketServer } from "ws";
import * as Y from "yjs";

const server = new WebSocketServer({
  host: "127.0.0.1",
  port: 8080,
});

const rooms = new Map();

function getRoom(roomId) {
  let room = rooms.get(roomId);

  if (!room) {
    const doc = new Y.Doc();
    doc.getText("main.py").insert(0, '# Welcome to CodeArena\n\nprint("Hello, World!")');

    room = { doc, clients: new Set() };
    rooms.set(roomId, room);
  }

  return room;
}

server.on("listening", () => {
  console.log("WebSocket server ready");
});

server.on("connection", (socket, request) => {
  const url = new URL(request.url, "http://localhost");
  const roomId = url.searchParams.get("room") || "lobby";
  const room = getRoom(roomId);

  room.clients.add(socket);
  socket.on("close", () => room.clients.delete(socket));

  console.log("Joined room:", roomId);
  socket.send(Y.encodeStateAsUpdate(room.doc));

  socket.on("message", (data, isBinary) => {
    if (!isBinary) return;

    try {
      Y.applyUpdate(room.doc, new Uint8Array(data));
    } catch {
      socket.close(1007, "Invalid Yjs update");
      return;
    }

    for (const peer of room.clients) {
      if (peer !== socket && peer.readyState === WebSocket.OPEN) {
        peer.send(data, { binary: true });
      }
    }
  });
});