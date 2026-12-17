// One request, exactly one answer.
// Run: node 05-one-answer.js   then open the links it prints and watch THIS terminal
import express from "express";
import { readFile } from "node:fs/promises";

const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8"));
const app = express();

// No answer: the browser tab keeps loading
app.get("/forgot", (req, res) => {
  const message = "Sawasdee";
});

// Two answers: the 404 is sent, then the code carries on (Q6 again: no return)
app.get("/twice/:id", (req, res) => {
  const item = menu.find((i) => i.id === req.params.id);
  if (!item) {
    res.status(404).json({ error: "Not on the menu" });
  }
  res.json({ ...item, currency: "THB" });
});

// Fixed
app.get("/once/:id", (req, res) => {
  const item = menu.find((i) => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: "Not on the menu" });
  }
  res.json({ ...item, currency: "THB" });
});

app.listen(3000, (err) => {
  if (err) throw err;
  for (const path of ["/forgot", "/twice/X99", "/once/X99", "/once/F01"]) console.log(`http://localhost:3000${path}`);
});
