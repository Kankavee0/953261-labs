# 953261 Week 4 — Lecture demo files (lecturer)

Ready-to-run versions of the code on the Week 4 slides, so nothing has to be typed during the 1-hour lecture.

## Before class (3 min)

```bash
cd week04-demo
npm install               # once: downloads Express (needs internet)
node 01-node.js           # quick check
```

Make the terminal and browser fonts large. All servers use **port 3000**: press `Ctrl + C` before you start the next one.
Demos 04, 06 and 07 run with `node --watch`, so you can edit and save in front of the class.

## Demo script — one file per slide

| Slide | Topic | Run | Point to make |
|---|---|---|---|
| 5 | Node.js | `node 01-node.js` | `document` is undefined, `fetch` is a function, and Node can read a file. |
| 10 | Without Express | `node 02-plain-http.js` → `/shop` | You check method and URL yourself. |
| 10 | With Express | `node 03-hello-express.js` → `/shop` | Same address, same answer, less code. |
| 11 | Port in use | leave 03 running, run it again in a second terminal | `EADDRINUSE`. Express 5 gives the error to the function in `listen`. |
| 14–15 | Params, query, traps | `node --watch 04-routes.js` | Open the four links. Move `/menu/today` below `/menu/:id`, save, reload. `/tables/2`: `"2" === 2` is false. |
| 16 | One answer | `node 05-one-answer.js` | `/forgot` loads forever. `/twice/X99`: look at the **terminal**. `/once/X99` is correct. |
| 18–21 | POST, 201, 400 | `node --watch 06-post.js` → `/try.html` | POST qty 2 → 201, qty 0 → 400. GET `/orders`. Put `//` before `express.json()`, save, POST → 500. Now GET `/orders` is `[]`: the restart emptied it. |
| 23–24 | Static + middleware | `node --watch 07-middleware.js` | `/style.css` works, `/app.js` is 404. Delete `next()`, save, reload: never loads. Move the 404 handler to the top: everything is 404. |
| 27 | Check yourself | `node 08-check-yourself.js` | Run only **after** students have guessed. Answers: `string` · `500` · `404 Not found`. |

If time is short, skip 02 (the code is on the slide) and the edits in 07.

`06-post.js` uses orders with a **name**, not menu items, so students see the pattern but still write Lab Task 5 themselves.
