// The same server in Express 5.
// Run: node 03-hello-express.js   then open http://localhost:3000/shop
// Port in use: leave this one running and start it again in a second terminal → EADDRINUSE
import express from "express";

const app = express();

app.get("/shop", (req, res) => {
  res.json({ name: "Kad Café" });
});

app.listen(3000, (err) => {
  if (err) throw err; // Express 5: for example, the port is in use
  console.log("Express → http://localhost:3000/shop");
});
