// Static files, and middleware in order.
// Run: node --watch 07-middleware.js   then open http://localhost:3000 and watch THIS terminal
// Try: move the 404 handler to the top, save, reload → everything is 404.
// Try: delete next() in the logger, save, reload → the page never loads.
import express from "express";

const app = express();

// 1. A logger. It runs for every request, then passes the request on.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// 2. Files in public: / → public/index.html, /style.css → public/style.css
app.use(express.static("public"));

// 3. Routes
app.get("/api/shop", (req, res) => {
  res.json({ name: "Kad Café", opens: "08:00" });
});

// 4. Nothing above answered → 404
app.use((req, res) => {
  res.status(404).json({ error: `No route ${req.method} ${req.url}` });
});

app.listen(3000, (err) => {
  if (err) throw err;
  for (const path of ["/", "/style.css", "/api/shop", "/pizza"]) console.log(`http://localhost:3000${path}`);
});
