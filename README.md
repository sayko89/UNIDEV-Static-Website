<p align="center">
  <img src="docs/hero.png" alt="The UNIDEV Software landing page on a desktop screen and on a phone: branches of a commit graph join one line that leads to the heading." width="100%">
</p>

<p align="center">
  <b>UNIDEV Software &nbsp;·&nbsp; Static Website Task &nbsp;·&nbsp; 2025</b><br>
  <sub>My landing page for UNIDEV Software in plain HTML and CSS, later cleaned up and redesigned.</sub>
</p>

<p align="center">
  <a href="#the-page">The page</a> &nbsp;·&nbsp;
  <a href="#screens">Screens</a> &nbsp;·&nbsp;
  <a href="#run-it">Run it</a> &nbsp;·&nbsp;
  <a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
  <a href="#then-and-now">Then and now</a>
</p>

<br>

A single-page site that introduces **UNIDEV Software**, a platform that brings young developers together
under UNILAB Vision. It has no JavaScript, no framework, no build step and no external requests.

<br>

## The page

- **One idea in the drawing.** The text says UNIDEV brings developers together, so the page shows it the
  way developers would recognise: separate branches of a commit graph joining one line.
- **Responsive.** The drawing sits above the text on a phone and leads into the heading on a wide screen.
  Checked at 320, 390 and 1280 px without sideways scrolling.
- **Light and dark**, following the system setting.
- **Accessible basics.** One `h1`, `header` / `main` / `footer` landmarks, `lang="en"`, and the drawing is
  hidden from screen readers because it is decoration.

<br>

## Screens

| Desktop | Dark | Phone |
|:---:|:---:|:---:|
| <img src="docs/desktop.png" width="380" alt="Desktop view in light mode"> | <img src="docs/dark.png" width="380" alt="Desktop view in dark mode"> | <img src="docs/mobile.png" width="130" alt="Phone view with the drawing above the text"> |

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
index.html     the page, with the drawing as inline SVG
style.css      colours, layout, dark mode and the wide-screen layout
favicon.svg    the same branch motif as a tab icon
docs/          images for this README
```

- **Colours are CSS variables.** Dark mode only changes the variables; no rule is written twice.
- **The footer stays at the bottom** because `body` is a grid with the rows `auto 1fr auto`.
- **Sizes scale with `clamp()`**, so the layout needs a single breakpoint, at 52rem.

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
| Page text in Turkish | Page text in English |

<p align="center">
  <img src="docs/before.png" width="560" alt="The original page: a grey card under a navy header, with the footer in the middle of the screen">
  <br><sub>The original page</sub>
</p>

The introduction says the same thing as the original, translated from Turkish. I added a footer line saying that this is not the official site, and a
`noindex` tag so search engines don't list it as one.

<br>

---

<sub>HTML · CSS. This repository is my own work and is not affiliated with the company.</sub>
