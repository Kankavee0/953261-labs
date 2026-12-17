// The old way: only Node's http module. You check every URL yourself.
// Run: node 02-plain-http.js      then open http://localhost:3000/shop
import { createServer } from "node:http";

const server = createServer((req, res) => {
  if (req.method === "GET" && req.url === "/shop") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ name: "Kad Café" }));
  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(3000, () => console.log("node:http → http://localhost:3000/shop"));
