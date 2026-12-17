// POST: read the body, check it, answer 201 or 400.
// Run: node --watch 06-post.js   then open http://localhost:3000/try.html
//   POST /orders   { "name": "Mint", "qty": 2 }    → 201
//   POST /orders   { "name": "Mint", "qty": 0 }    → 400
//   GET  /orders                                   → the list
// Then put // in front of express.json(), save, and POST again → 500, req.body is undefined.
// After the restart GET /orders is [] again: the orders were only in memory.
import express from "express";

const app = express();
app.use(express.static("public"));
app.use(express.json()); // JSON text in the request → req.body

const orders = [];

app.post("/orders", (req, res) => {
  const { name, qty } = req.body;
  if (!name || !Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({ error: "Send a name, and a qty of 1 or more" });
  }
  const order = { id: orders.length + 1, name, qty };
  orders.push(order);
  res.status(201).json(order);
});

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.listen(3000, (err) => {
  if (err) throw err;
  console.log("http://localhost:3000/try.html");
});
