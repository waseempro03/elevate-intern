# Focusly — Responsive Landing Page

Submission for **Task 1: Create a Simple Responsive Landing Page Using HTML & CSS** (Web Development Internship, Elevate Labs).

## What this is

A single-page, single-purpose landing page for a fictional focus-timer product called **Focusly**. Built to demonstrate semantic HTML structure, CSS Flexbox/Grid layout, and responsive design with media queries.

## Files

- `index.html` — page markup (header, hero, "how it works", pricing, FAQ, final CTA, footer)
- `style.css` — all styling, layout, and responsive rules

## Concepts demonstrated

- Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`, `details/summary`)
- Flexbox for the header/nav and button groups
- CSS Grid for the hero, steps, pricing, and footer layouts
- Media queries that collapse the nav into a hamburger menu and stack grids on small screens
- CSS custom properties (design tokens) for color and type
- A CSS-only animated SVG "breathing" ring as the hero's visual centerpiece
- `prefers-reduced-motion` support

## How to run it

1. Open the folder in VS Code.
2. Install the **Live Server** extension (if not already installed).
3. Right-click `index.html` → **Open with Live Server**.
4. Resize the browser window to test responsiveness (nav collapses under ~800px).

No build step, no dependencies beyond Google Fonts (loaded via CDN link in `index.html`).
