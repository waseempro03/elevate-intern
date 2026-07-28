# Mobile-Friendly Website Using CSS Media Queries

**Task 4 — Web Development Internship (Elevate Labs)**

This project takes a desktop-only landing page (fixed-width layout, horizontal nav, fixed-width images) and converts it into a fully responsive, mobile-friendly page using CSS media queries — no framework, no JS layout logic.

## 📁 Files
- `index.html` — a sample business landing page (header/nav, hero, services, gallery, pricing, footer)
- `style.css` — base desktop styles **plus** the media queries that make it responsive
- `README.md` — this file

## 🔧 Tools Used
- VS Code
- Chrome DevTools (device toolbar for testing)

## 🩹 The Problem (Desktop-Only Version)
The original layout had several things that break on mobile:
1. `.container` had a **fixed `width: 960px`** → caused horizontal scrolling on any screen narrower than that.
2. The nav (`.main-nav ul`) was a **horizontal flex row** with no way to collapse → links would overflow or wrap awkwardly on small screens.
3. `.service-grid`, `.price-table`, and `.footer-inner` were **fixed `flex-direction: row`** layouts → columns got squeezed instead of stacking.
4. Gallery thumbnails (`.gallery img`) had a **fixed `width: 280px`** → four of them side by side don't fit a phone screen.
5. Font sizes (`h1` at 40px, etc.) were tuned for a desktop viewing distance and looked oversized on a phone.

## 🔨 The Fix (Media Queries)
Two breakpoints were added at the bottom of `style.css`:

```css
@media (max-width: 768px) { /* tablets & small laptops */ }
@media (max-width: 480px) { /* phones */ }
```

**At `768px` and below:**
- `.container` switches to `width: 100%` with side padding, instead of a fixed pixel width.
- The nav collapses behind a **hamburger icon** using a pure-CSS checkbox toggle (`.nav-toggle:checked ~ .main-nav`) — no JavaScript needed.
- `.hero-inner`, `.service-grid`, `.price-table`, and `.footer-inner` switch from `row` to `column`, so everything stacks vertically.
- Gallery images go from a fixed `280px` to `width: calc(50% - 10px)` with `height: auto`, so they flex into a 2-column grid instead.
- Heading and paragraph font sizes are scaled down for readability at arm's length.

**At `480px` and below (small phones):**
- The nav logo and hero heading shrink further.
- The "Start a Project" button becomes full-width for easier tapping.
- Gallery images drop to a single column (`width: 100%`).

## ✅ How It Was Tested
- Chrome DevTools → device toolbar (Ctrl/Cmd+Shift+M), toggled through iPhone SE, iPhone 12 Pro, and iPad Air presets.
- Manually resized the browser window from full desktop width down to ~320px to catch any awkward in-between breakpoints.
- Checked for horizontal scrollbars (a sign of a fixed-width element still leaking through) and fixed any that appeared.
- Confirmed all images scale within their containers (`max-width: 100%` behavior via flexible widths) instead of overflowing.

## 📝 Interview Questions — Answers

1. **What are media queries?**
   CSS rules that apply styles conditionally based on characteristics of the device/viewport — most commonly screen width — using `@media (condition) { ... }`.

2. **Explain mobile-first vs desktop-first CSS design.**
   Mobile-first writes base styles for small screens and uses `min-width` media queries to add complexity for larger screens. Desktop-first (used in this project, since we started from an existing desktop page) writes base styles for large screens and uses `max-width` media queries to simplify the layout for smaller ones.

3. **How do you test responsiveness?**
   Chrome DevTools' device toolbar (simulates various phone/tablet sizes), manually resizing the browser window, and testing on real devices where possible.

4. **What units are best for responsive layouts?**
   Relative units — `%`, `rem`, `em`, `vw`/`vh` — since they scale with the viewport or parent element/root font size, unlike fixed `px` values.

5. **What is the viewport meta tag?**
   `<meta name="viewport" content="width=device-width, initial-scale=1.0">` — tells the browser to set the page width to the device's actual width and not to zoom out to simulate a desktop layout, which is essential for media queries to work correctly on mobile.

6. **How does flexbox help in responsive design?**
   Flexbox lets elements grow, shrink, and reflow along a row or column automatically. Combined with `flex-direction: column` inside a media query, it's an easy way to turn a horizontal row of items into a stacked mobile layout.

7. **Difference between absolute and relative units?**
   Absolute units (like `px`, `pt`) stay a fixed physical size regardless of context. Relative units (`%`, `em`, `rem`, `vw`) scale based on something else — the parent element, the root font size, or the viewport — making them better for responsive layouts.

8. **How to handle images in responsive design?**
   Set `max-width: 100%` (or a flexible `width` like `%`/`calc()`) and `height: auto` so images scale down within their container instead of overflowing it or forcing a horizontal scrollbar.

9. **What is adaptive vs responsive design?**
   Responsive design uses fluid grids and media queries so the layout continuously adapts to any screen size. Adaptive design instead serves a small number of fixed layouts targeted at specific breakpoints (e.g., a distinct "mobile layout" and "desktop layout") without the fluid in-between scaling.

10. **Explain CSS grid responsiveness.**
    CSS Grid can create responsive layouts without media queries using functions like `repeat(auto-fit, minmax(200px, 1fr))` — the grid automatically adds or removes columns as the container width changes, since each column is at least `minmax` wide but flexes (`1fr`) to fill remaining space.

## 🔑 Key Concepts Covered
Media Queries, Responsive Web Design, Viewport, CSS Units (%, rem, vw)
