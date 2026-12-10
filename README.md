# Valeh Aghammadov — SITE 1101 personal website

A static personal portfolio for **SITE 1101: Principles of Information Systems** (ADA University, Fall 2026). It is an editorial archive of study, course laboratories, and independent work — not a game HUD.

Live site (GitHub Pages, project URL):

[https://valehaghammadov.github.io/SITE-1101/](https://valehaghammadov.github.io/SITE-1101/)

Repository:

[https://github.com/valehaghammadov/SITE-1101](https://github.com/valehaghammadov/SITE-1101)

This project is hosted as a **project site**. The separate user site repository `valehaghammadov.github.io` is unused here and must stay untouched.

## Features

- Home: name, portrait, introduction, interests, direction, selected course projects and records.
- About: education, milestone timeline, activities (research, olympiads, teaching, organising, sport, writing).
- Projects: SITE 1101 Project 1 (logic gates), Project 2 Hour of Code (AP CSA teaching), Project 3 (robotics), then clearly labelled independent work.
- Explore: interactive skill tree, achievement collection with medal / finalist / participation labels, development timeline, project missions.
- Skills: longer catalogue of topics studied, kept off the home page.
- Responsive layout, keyboard-usable navigation, `prefers-reduced-motion` support.
- Footer link to this repository (assignment requirement) plus GitHub and Codeforces.

## Technologies

HTML5, CSS3 (custom properties, modular stylesheets), vanilla JavaScript. No build step, no backend, no npm dependencies.

Fonts: [Newsreader](https://fonts.google.com/specimen/Newsreader) and [IBM Plex Sans / Mono](https://fonts.google.com/specimen/IBM+Plex+Sans) via Google Fonts.

## Repository structure

```
/
├── index.html
├── about.html
├── projects.html
├── resume.html
├── skills.html
├── README.md
├── assets/images/
├── css/
├── js/
└── data/
```

Asset paths are relative (`css/style.css`, `assets/images/profile.jpg`) so they resolve under `/SITE-1101/` on GitHub Pages and when the folder is opened with a local static server.

## Run locally

From this directory:

```bash
npx --yes serve .
```

Or use the Live Server extension in Cursor / VS Code. Open `index.html` through `http://localhost…`, not as a `file://` URL if you want consistent module-free script loading.

## GitHub Pages

1. Repository **Settings → Pages**.
2. Source: **Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`.
4. Wait for the deployment, then open `https://valehaghammadov.github.io/SITE-1101/`.

Do not enable Pages on `valehaghammadov.github.io` for this assignment.

## Credits and licences

- Profile photograph: provided by Valeh Aghammadov, stored in `assets/images/profile.jpg`.
- Project 1 and Project 3 stills: official YouTube thumbnails for the demonstration videos, stored locally (`project-logic-gates.jpg`, `project-robotics.jpg`). Videos remain on YouTube.
- Hour of Code image: original SVG poster in this repository (`project-hour-of-code.svg`).
- GitHub mark: simple path icon in the footer (GitHub logos are subject to [GitHub’s logo guidelines](https://github.com/logos)).
- Typefaces: SIL Open Font Licence (Google Fonts).
- Colour direction: Sanzo Wada–inspired ink, paper, vermilion, indigo, and moss. No third-party UI kit.

Content is limited to verified personal, academic, and project information. Participation and finalist results are not written as medals.
