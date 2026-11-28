# Maryam's Digital Portfolio 🐜✨

> A little corner of the internet you **read like a program**.
> Models, apps, research, and a handmade gifting brand — built like code, wrapped like a gift.

Hi! I'm **Maryam** — a data scientist & ML engineer from Lahore who likes turning
messy spreadsheets into things people can actually use. This is my portfolio, and
it's less of a résumé and more of a tiny world you get to click around in.

🔗 **Live site:**  [Digital Portfolio](https://maryams-digital-portfolio-website.vercel.app/)

---

## 🎮 What makes it fun

- **A flowchart you can run.** The home page is a little program — press `step()` and
  it traces a path through my work, printing console lines as it goes.
- **Projects live in folders.** Hover a project folder and its papers peek out; open one
  and a retro window pops up with the whole story (problem → what I built → results → screenshots).
- **A gift gallery.** Photos from my brand, *Gifts by Muskurahatt*, pinned up like polaroids.
- **Three cats.** Hazel, Simba and Tim Tim sit on the keyboard and review every commit. Click one. 🐈
- **Pixel art everywhere**, hand-drawn in code — sunflowers, sparkles, coins and a sleepy cat.
- Neo-brutalist **bento-grid** layout: thick black lines, hard shadows, lime / hot-pink / violet blocks.

It's fully responsive, works with the keyboard, and respects `prefers-reduced-motion`
(so it calms right down if your device asks it to).

---

## 🗺️ The pages

| Page | What's inside |
|---|---|
| **Home** | The hero, the skills, the runnable flowchart, featured projects + certifications |
| **Projects** | Every project as a folder — ML, full-stack, automation, hardware, research |
| **Research** | My studies on AI vs. handmade gift design, and the coursework behind them |
| **Handmade** | Gifts by Muskurahatt, with a gallery of boxes, bouquets, hampers and cakes |
| **About** | Experience, certifications, hobbies, and the cat QA team |

---

## 🧰 Built with

- **Plain HTML, CSS and vanilla JavaScript modules** — no framework, no build step, no dependencies.
- All the content lives in one place: [`src/data/`](src/data/) (edit a project without touching markup).
- A few **Python scripts** in [`tools/`](tools/) drew the original pixel scenes and stickers.
- Tests run on Node's built-in test runner — no extra installs.

```
.
├── index.html · projects.html · research.html · shop.html · about.html
├── src/
│   ├── data/        ← all the content (projects, research, flow, shop)
│   └── render/      ← tiny renderers that turn data into pages
├── styles/          ← tokens + bento design system
├── assets/          ← pixel sprites, scenes, screenshots & gift photos
├── tests/           ← content + colour-contrast checks
└── tools/           ← the scripts that painted the pixel art
```

---

## 🚀 Run it yourself

You just need Python (for the little local server) and Node (for the tests).

```bash
npm start
```
Then open **http://127.0.0.1:5173** 🎉

Run the checks (content links + colour contrast):

```bash
npm test
```

**Deploying?** It's a static site, so any host works. On **Vercel**: import the repo,
pick *Framework: Other*, leave the build command empty, and hit Deploy. Done.

---

## 💌 A note

The pixel ant mascot, the three cats and the gift photos are mine 💛 — please don't
reuse them without asking. Everything else you're welcome to peek at and learn from.

Built like a program · wrapped like a gift.
