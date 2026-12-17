// Params, query strings, and two traps.
// Run: node --watch 04-routes.js   then open the links it prints
import express from "express";
import { readFile } from "node:fs/promises";

const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8"));
const tables = [{ id: 1, seats: 2 }, { id: 2, seats: 4 }];
const app = express();

// 1. :id is a param. /menu/F01 → req.params.id is "F01"
// Trap 1: move this route BELOW "/menu/:id", save, and open /menu/today again
app.get("/menu/today", (req, res) => {
  res.send("Today: Khao Soi");
});

app.get("/menu/:id", (req, res) => {
  const item = menu.find((i) => i.id === req.params.id);
  res.json({ params: req.params, item });
});

// 2. ?category=drink is a query. /menu?category=drink → req.query.category is "drink"
app.get("/menu", (req, res) => {
  const { category } = req.query;
  const items = category ? menu.filter((i) => i.category === category) : menu;
  res.json({ query: req.query, count: items.length, names: items.map((i) => i.name) });
});

// Trap 2: params are always strings. "2" === 2 is false
app.get("/tables/:id", (req, res) => {
  const { id } = req.params;
  res.json({
    id,
    type: typeof id,
    without_Number: tables.find((t) => t.id === id) ?? "not found",
    with_Number: tables.find((t) => t.id === Number(id)) ?? "not found",
  });
});

app.listen(3000, (err) => {
  if (err) throw err;
  for (const path of ["/menu/F01", "/menu?category=drink", "/menu/today", "/tables/2"]) console.log(`http://localhost:3000${path}`);
});
