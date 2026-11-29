// 953261 Lab 2 — Kad Café daily report
// Run:  npm start
import { menu } from "./data/menu.js";
import { orders } from "./data/orders.js";
import { menuLine, orderTotal, averageOrder, itemsWithTag  } from "./src/cafe.js";

console.log("=== Kad Café menu ===");
menu.forEach((item) => console.log(menuLine(item)));

// TODO (Part D): print one line per order, e.g.  "A001 Mint — 160 THB"
console.log("=== Today's orders ===");
orders.forEach((o) => {
  console.log(`${o.id} ${o.customer} - ${orderTotal(o, menu)} THB`);
});


// TODO (Part D): print the number of orders, the total sales and the average order
const totals = orders.map((o) => orderTotal(o, menu));
const totalSales = totals.reduce((a, b) => a + b, 0);

console.log("\n=== Summary ===");
console.log(`Orders: ${orders.length}`);
console.log(`Total sales: ${totalSales} THB`);
console.log(`Average order: ${(totalSales / orders.length).toFixed(2)} THB`);

// TODO (Part D): print the result of your own function (see the lab sheet).
console.log("\n=== Spicy items ===");
console.log(itemsWithTag(menu, "spicy").join(", "));