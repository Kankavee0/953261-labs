# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | _your full name_ |
| **Nickname** | _your nickname_ |
| **Student ID** | _6xxxxxxxx_ |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](screenshot.png)

## What I learned today

_Write 2–3 sentences in your own words: why does `fetch` need `await` twice? What does your page show while it waits, and when it fails?_
because first await for fetch to get object from server scond await for wait the content and change it to JSON
show loading  menu that we write in status
it gonna catch err that you write and show Weather is not available right now.

## AI-use statement

_Did you use an AI tool in this lab? If yes, which one and for what. If no, write "No AI tools used."_
Yes use it for explian what is await and use for what and some structure.