// Node.js runs JavaScript outside the browser.
// Run: node 01-node.js
import { readFile } from "node:fs/promises";

console.log("document →", typeof document); // undefined: there is no page here
console.log("fetch    →", typeof fetch); // function: same as in the browser
console.log("Node     →", process.version);

// Node can read files. A browser page cannot.
const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8"));
console.log("menu     →", menu.length, "items");
