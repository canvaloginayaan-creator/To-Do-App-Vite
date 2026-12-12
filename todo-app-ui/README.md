# Todo App UI

A responsive Todo App **interface** built with **React (Vite)** and **CSS Modules**.
This is a frontend design assignment, so there is no state, no hooks, no API and no backend.
Everything on screen comes from static dummy data in `src/data/todos.js`.

## Screenshots

| Desktop | Mobile |
| ------- | ------ |
| ![Desktop](screenshots/desktop.png) | ![Mobile](screenshots/mobile.png) |

> Add your own screenshots to the `screenshots/` folder as `desktop.png` and `mobile.png`.

## What's in the UI

- Header with the app title
- Stats row (total, still to do, completed, progress)
- Add Todo form: title input, description textarea, priority dropdown, Add button
- Search bar
- Filter buttons: All, Active, Completed
- Todo cards with Complete, Edit and Delete buttons (completed cards get a different look)
- Hover states on buttons and cards, visible keyboard focus
- Responsive layouts for mobile, tablet and desktop

## Tech

- React 18 + Vite
- CSS Modules only (no UI library, no Tailwind)
- No `useState`, `useEffect` or any other hook

## Getting started

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open the local URL that Vite prints (usually http://localhost:5173).

Other commands:

```bash
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Project structure

```
src/
├── components/
│   ├── Header/
│   ├── TodoForm/
│   ├── SearchBar/
│   ├── FilterButtons/
│   ├── TodoCard/
│   ├── Stats/
│   └── Icons/            # small inline SVG icons
├── data/
│   └── todos.js          # static dummy data
├── pages/
│   └── Home/
├── styles/
│   └── base.module.css  # colour tokens, reset, focus styles
├── App.jsx
└── main.jsx
```

Each component folder holds a `.jsx` file and its own `.module.css` file.

## Design notes

- **Colour:** deep teal as the brand colour on a cool grey-green background. Priorities use three colours (red, amber, green) on the card's left edge and in a badge, and the badge always says the priority in words.
- **Type:** Bricolage Grotesque for headings and numbers, Figtree for body text (loaded from Google Fonts in `index.html`, with system fonts as a fallback).
- **Breakpoints:**
  - Under 640px: single column, stats in a 2x2 grid
  - 640px to 1023px: two-column card grid, form fields arranged in a row
  - 1024px and up: sticky form on the left, search, filters and cards on the right

## Submission checklist

- [ ] Push this project to a GitHub repository
- [ ] Add `screenshots/desktop.png` and `screenshots/mobile.png`
- [ ] Share the repository link
