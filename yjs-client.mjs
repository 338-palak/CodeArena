import { createInterface } from "node:readline";
import * as Y from "yjs";
import WebSocket from "ws";

const doc = new Y.Doc();
const code = doc.getText("main.py");

const socket = new WebSocket("ws://127.0.0.1:8080");

socket.binaryType = "arraybuffer";

socket.onopen = () => {
  console.log("Connected to server");

  const input = createInterface({
    input: process.stdin
  });

  input.on("line", (line) => {
    code.insert(code.length, line + "\n");
  });

  socket.onclose = () => input.close();
};
doc.on("update", (update, origin) => {
  if (origin !== socket && socket.readyState === WebSocket.OPEN) {
    socket.send(update);
  }
});
socket.onmessage = (event) => {
  if (event.data instanceof ArrayBuffer) {
    const update = new Uint8Array(event.data);

    Y.applyUpdate(doc, update, socket);

    console.log("Updated code:", code.toString());
  }
};
