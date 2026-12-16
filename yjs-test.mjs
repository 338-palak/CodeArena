import * as Y from "yjs";

const docA = new Y.Doc();
const docB = new Y.Doc();
const codeA = docA.getText("main.py");
const codeB = docB.getText("main.py");

codeA.insert(0, "print()");

console.log("User A:", codeA.toString());
console.log("User B:", codeB.toString());
const update = Y.encodeStateAsUpdate(docA);

Y.applyUpdate(docB, update);

console.log("After synchronization:");
console.log("User A:", codeA.toString());
console.log("User B:", codeB.toString());
codeA.insert(6, "1");
codeB.insert(0, "# Hello\n");

console.log("Before merging:");
console.log("User A:", codeA.toString());
console.log("User B:", codeB.toString());
const updateA = Y.encodeStateAsUpdate(docA);
const updateB = Y.encodeStateAsUpdate(docB);

Y.applyUpdate(docA, updateB);
Y.applyUpdate(docB, updateA);

console.log("After merging:");
console.log("User A:", codeA.toString());
console.log("User B:", codeB.toString());
docA.on("update", (change) => {
  Y.applyUpdate(docB, change);
});

codeA.insert(codeA.length, "\nprint(2)");

console.log("User B now sees:");
console.log(codeB.toString());
docB.on("update", (change) => {
  Y.applyUpdate(docA, change);
});

codeB.insert(codeB.length, "\nprint(3)");

console.log("Final User A:");
console.log(codeA.toString());

console.log("Final User B:");
console.log(codeB.toString());