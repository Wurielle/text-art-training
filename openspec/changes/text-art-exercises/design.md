## Context

This is a greenfield learning project. The repo currently has a `package.json` and `node_modules/` but no application code. The goal is a self-contained exercise series where each exercise is runnable independently via Vite, and the learner progresses from "what is a pixel?" to real-time video ASCII rendering.

## Goals / Non-Goals

**Goals:**
- Each exercise is independently runnable — the learner can `cd` into any exercise and start the dev server
- Exercises build conceptually on each other but don't import from previous exercises (no cross-exercise dependencies in code)
- `solution.md` teaches the reasoning, not just "paste this code" — each explains the concept, walks through the approach, then shows the final code
- Minimal tooling — Vite + vanilla JS, no framework, no build complexity
- A shared `assets/` directory with sample images so exercises have consistent test material

**Non-Goals:**
- Production-quality code or library design — this is learning material
- Mobile/responsive layout — desktop browser is fine
- Server-side processing — everything runs client-side in the browser
- Supporting non-image inputs (SVG, PDF, etc.) — only raster images and video frames

## Decisions

### 1. Vite with vanilla JS (no React)
**Choice**: Vanilla JS with Vite's vanilla template.
**Why**: React adds indirection (JSX, state management, re-rendering) that distracts from the core pixel-manipulation concepts. Canvas API and DOM manipulation are clearer in plain JS for this use case.
**Alternative considered**: React — rejected because component lifecycle adds complexity without teaching value for image processing fundamentals.

### 2. One Vite root per exercise
**Choice**: Each exercise directory (`exercises/01-grayscale/`, etc.) is a standalone mini-project with its own `index.html` and `main.js`. A root-level `vite.config.js` configures multi-page mode so all exercises are served from one dev server.
**Why**: The learner can focus on one exercise at a time. A landing page at the root links to all exercises for easy navigation.
**Alternative considered**: Single-page app with tabs/routing — rejected because it couples exercises and adds routing complexity.

### 3. Canvas as the pixel-reading backend
**Choice**: Use an off-screen `<canvas>` element to load images and read pixel data via `getImageData()`.
**Why**: This is the standard browser API for pixel access. No dependencies needed. It also naturally extends to video frames (exercise 6) since `drawImage()` accepts both `<img>` and `<video>` elements.

### 4. Exercise structure: starter + solution
**Choice**: Each exercise ships with:
- `index.html` — minimal HTML scaffold with a `<pre id="output">` and a canvas
- `main.js` — starter code with TODO comments marking where the learner writes code
- `solution.md` — walkthrough explaining the concept, step-by-step approach, and complete working code
**Why**: The starter file gives structure so the learner isn't starting from blank. The solution.md teaches the "why" so it's not just copy-paste.

### 5. Character ramp approach
**Choice**: Use a density-based character ramp string (e.g., ` .:-=+*#%@`) where index maps to brightness.
**Why**: Simple, intuitive, and the standard approach. Easy to swap out in exercise 4 when exploring custom ramps.

### 6. Shared assets
**Choice**: A top-level `assets/` folder with 1-2 sample images (a high-contrast photo and a simpler graphic). Exercises reference these via relative paths.
**Why**: Consistent test images make it easier to compare results across exercises and in the solution walkthroughs.

## Risks / Trade-offs

- **CORS restrictions on local images** → Mitigated by serving everything through Vite's dev server, which serves assets from the project root without CORS issues.
- **Canvas `getImageData` requires same-origin** → Same mitigation — all images served from the same Vite dev server origin.
- **Webcam exercise (06) requires HTTPS in some browsers** → Vite's `localhost` dev server is exempt from this requirement in most browsers. Document this if issues arise.
- **Large images cause slow ASCII rendering** → Exercise 3 explicitly teaches downsampling/resolution control, which addresses this. Solution code will include sensible defaults (e.g., max 120 columns).
- **Monospace font assumption** → ASCII art requires monospace. The HTML will set `font-family: monospace` on the output `<pre>` element and set `line-height` to match character width for square cells.
