"use client";

import Editor, { loader, type OnMount } from "@monaco-editor/react";
import * as Y from "yjs";

loader.config({
  paths: {
    vs: "/monaco/vs",
  },
});

export default function CodeEditor() {
   const handleMount: OnMount = async (editor, monaco) => {
    const model = editor.getModel();
    if (!model) return;
    model.setEOL(monaco.editor.EndOfLineSequence.LF);

    const { MonacoBinding } = await import("y-monaco");
    if (model.isDisposed()) return;

    const doc = new Y.Doc();
    const code = doc.getText("main.py");
    new MonacoBinding(code, model, new Set([editor]));

    const socket = new WebSocket("ws://127.0.0.1:8080");
    socket.binaryType = "arraybuffer";

    socket.onmessage = (event) => {
      if (!(event.data instanceof ArrayBuffer)) return;

      Y.applyUpdate(doc, new Uint8Array(event.data), socket);
      editor.updateOptions({ readOnly: false });
    };

    doc.on("update", (update, origin) => {
      if (origin !== socket && socket.readyState === WebSocket.OPEN) {
        const buffer = new ArrayBuffer(update.byteLength);
        new Uint8Array(buffer).set(update);
        socket.send(buffer);
      }
    });

    socket.onclose = () => {
      if (!model.isDisposed()) {
        editor.updateOptions({ readOnly: true });
      }
    };

    model.onWillDispose(() => {
      socket.close();
      doc.destroy();
    });
  };

  return (
    <Editor
      height="80vh"
      defaultLanguage="python"
      theme="vs-dark"
      onMount={handleMount}
      options={{
        readOnly: true,
        fontSize: 16,
        minimap: { enabled: false },
        automaticLayout: true,
        tabSize: 4,
        wordWrap: "on",
        lineNumbers: "on",
      }}
    />
  );
}
