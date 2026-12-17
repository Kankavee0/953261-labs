// Check yourself. Run ONLY after students have guessed.
// Run: node 08-check-yourself.js   (it asks its own server and prints the answers)
import express from "express";

const app = express();

// 1. GET /menu/9 → what is sent?
app.get("/menu/:id", (req, res) => {
  res.send(typeof req.params.id);
});

// 2. POST /orders with { "qty": 2 } → which status? (express.json() is missing)
app.post("/orders", (req, res) => {
  res.status(201).json({ qty: req.body.qty });
});

// 3. GET /about → what is sent?
app.use((req, res) => {
  res.status(404).send("Not found");
});
app.get("/about", (req, res) => {
  res.send("About Kad Café");
});

app.set("env", "test"); // only to keep the error of question 2 out of this terminal
const server = app.listen(0, async () => {
  const base = `http://localhost:${server.address().port}`;
  const json = { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"qty":2}' };
  console.log("1.", await (await fetch(`${base}/menu/9`)).text());
  console.log("2.", (await fetch(`${base}/orders`, json)).status);
  const about = await fetch(`${base}/about`);
  console.log("3.", about.status, await about.text());
  server.closeAllConnections();
  server.close();
});
