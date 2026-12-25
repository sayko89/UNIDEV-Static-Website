<p align="center">
  <img src="docs/hero.png" alt="The UNIDEV Software landing page on a desktop screen and on a phone: branches of a commit graph join one line that leads to the heading." width="100%">
</p>

<p align="center">
  <b>UNIDEV Software &nbsp;·&nbsp; Static Website Task &nbsp;·&nbsp; 2025</b><br>
  <sub>My landing page for UNIDEV Software in plain HTML and CSS, later cleaned up and redesigned.</sub>
</p>

<p align="center">
  <a href="https://github.com/sayko89/UNIDEV-Static-Website/actions/workflows/check.yml"><img src="https://github.com/sayko89/UNIDEV-Static-Website/actions/workflows/check.yml/badge.svg" alt="check"></a>
</p>

<p align="center">
  <a href="#the-page">The page</a> &nbsp;·&nbsp;
  <a href="#screens">Screens</a> &nbsp;·&nbsp;
  <a href="#run-it">Run it</a> &nbsp;·&nbsp;
  <a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
  <a href="#checks">Checks</a> &nbsp;·&nbsp;
  <a href="#then-and-now">Then and now</a>
</p>

<br>

A small site that introduces **UNIDEV Software**, a platform that brings young developers together
under UNILAB Vision. It has no JavaScript, no framework, no build step and no external requests.
It comes in English and Turkish.

<br>

## The page

- **One idea in the drawing.** The text says UNIDEV brings developers together, so the page shows it the
  way developers would recognise: separate branches of a commit graph joining one line.
- **The drawing builds itself** once when the page opens: the branches grow in, then join the trunk. It is a
  CSS animation, and it is skipped for people who ask their system for reduced motion.
- **English and Turkish**, as two pages with a link in the header.
- **A second project.** Below the introduction is
  [UNIDEV Notlar](https://github.com/sayko89/UNIDEV---Mobile-Notes-App), the notes app I made for UNIDEV's
  mobile developer task, with a link to its live demo.
- **Link preview.** Sharing the page shows a title, a short text and an image (Open Graph tags).
- **Responsive.** The drawing sits above the text on a phone and leads into the heading on a wide screen.
  Checked at 320, 390 and 1280 px without sideways scrolling.
- **Light and dark**, following the system setting.
- **Accessible basics.** One `h1`, `header` / `main` / `footer` landmarks, the right `lang` on each page,
  visible keyboard focus, and the drawing is hidden from screen readers because it is decoration.

<br>

## Screens

| Desktop | Dark | Phone |
|:---:|:---:|:---:|
| <img src="docs/desktop.png" width="380" alt="Desktop view in light mode"> | <img src="docs/dark.png" width="380" alt="Desktop view in dark mode"> | <img src="docs/mobile.png" width="130" alt="Phone view with the drawing above the text and the notes app below"> |

<br>

## Run it

```bash
git clone https://github.com/sayko89/UNIDEV-Static-Website.git
cd UNIDEV-Static-Website
```

Then open `index.html` in a browser. There is nothing to install.

<br>

## How it works

```text
index.html             the English page, with the drawing as inline SVG
tr.html                the Turkish page, same structure
assets/
  style.css            colours, layout, animation, dark mode and the wide-screen layout
  favicon.svg          the same branch motif as a tab icon
  notes-app.webp       screenshot of the notes app
docs/                  images for this README
tools/check.py         checks local links and that both pages match
.github/workflows/     runs the checks on every push
```

- **Colours are CSS variables.** Dark mode only changes the variables; no rule is written twice.
- **The footer stays at the bottom** because `body` is a grid with the rows `auto 1fr auto`.
- **One dash value draws every line.** Each path has `pathLength="1"`, so the same `stroke-dasharray` works
  for all of them whatever their real length.
- **Sizes scale with `clamp()`**, so the layout needs a single breakpoint, at 52rem.

<br>

## Checks

```bash
npx html-validate@9 index.html tr.html     # needs Node.js
python tools/check.py                      # needs Python 3
```

The first validates the HTML. The second makes sure every local link points to a real file, and that the
English and Turkish pages have the same structure, so a change made in one is not forgotten in the other.
[GitHub Actions](.github/workflows/check.yml) runs both on every push.

<br>

## Then and now

The version I uploaded in June 2025 is kept on the
[`original-submission`](https://github.com/sayko89/UNIDEV-Static-Website/tree/original-submission) branch.
In December 2026 I reworked it:

| Original | Now |
|---|---|
| Code only inside a zip, although the README listed `index.html` and `style.css` | Files are in the repository |
| README stopped in the middle of the instructions | Complete |
| Footer floated in the middle of tall screens | Footer sits at the bottom |
| Fixed 80% width and padding on every screen, narrow text on phones | Layout for phones and for wide screens |
| The card moved on hover as if it were clickable | No false cues |
| No description, icon or dark mode | All three added |
| Turkish only | English and Turkish |
| One card of text | Animated drawing, and a section for the notes app |

<p align="center">
  <img src="docs/before.png" width="560" alt="The original page: a grey card under a navy header, with the footer in the middle of the screen">
  <br><sub>The original page</sub>
</p>

The Turkish introduction is the original text, and the English one is its translation. I added a footer line
saying that this is not the official site, and a `noindex` tag so search engines don't list it as one.

<br>

---

<sub>HTML · CSS. This repository is my own work and is not affiliated with the company.</sub>
