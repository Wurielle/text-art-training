## 1. Project Setup

- [x] 1.1 Configure Vite for multi-page mode: create `vite.config.js` with `build.rollupOptions.input` pointing to each exercise's `index.html`, and add `dev` script to `package.json`
- [x] 1.2 Create root `index.html` landing page that links to all 6 exercises
- [x] 1.3 Create `assets/` directory with a sample image (high-contrast photo, e.g. a portrait or landmark — something recognizable at low resolution)
- [x] 1.4 Create the 6 exercise directories: `exercises/01-grayscale/` through `exercises/06-live-video/`

## 2. Exercise 01 — Grayscale Basics

- [x] 2.1 Create `exercises/01-grayscale/index.html` with hidden canvas, `<pre id="output">`, and script tag loading `main.js`
- [x] 2.2 Create `exercises/01-grayscale/main.js` with starter code: load image into `<img>`, draw to canvas on load, TODO comments for `getImageData()` and brightness calculation
- [x] 2.3 Create `exercises/01-grayscale/solution.md` explaining RGBA channels, the luminance formula (0.299R + 0.587G + 0.114B), human eye sensitivity, and complete working code

## 3. Exercise 02 — Basic ASCII Mapping

- [x] 3.1 Create `exercises/02-basic-ascii/index.html` with hidden canvas and `<pre id="output">`
- [x] 3.2 Create `exercises/02-basic-ascii/main.js` with starter code: image loading and canvas drawing provided, TODO comments for character ramp definition, brightness-to-character mapping, and rendering to `<pre>`
- [x] 3.3 Create `exercises/02-basic-ascii/solution.md` explaining character density ramps, normalizing brightness (0–255) to a ramp index, building row strings, and complete working code

## 4. Exercise 03 — Resolution & Sampling

- [x] 4.1 Create `exercises/03-resolution/index.html` with hidden canvas and `<pre id="output">`
- [x] 4.2 Create `exercises/03-resolution/main.js` with starter code: image loading and ramp provided, TODO comments for calculating step sizes from a `cols` variable, aspect ratio correction (vertical step ~2x horizontal), and sampling loop
- [x] 4.3 Create `exercises/03-resolution/solution.md` explaining why full-pixel output is impractical, how to calculate horizontal/vertical step sizes, why monospace characters need aspect correction, and complete working code

## 5. Exercise 04 — Custom Character Ramps

- [x] 5.1 Create `exercises/04-custom-ramps/index.html` with hidden canvas, `<pre id="output">`, and a text input field for the ramp string plus preset buttons
- [x] 5.2 Create `exercises/04-custom-ramps/main.js` with starter code: full image-to-ASCII pipeline provided, TODO comments for wiring the input field to re-render on change and implementing preset button handlers
- [x] 5.3 Create `exercises/04-custom-ramps/solution.md` explaining how ramp length affects tonal resolution, how character visual density matters, how to listen for input events and re-render, and complete working code

## 6. Exercise 05 — Color ASCII

- [x] 6.1 Create `exercises/05-color-ascii/index.html` with hidden canvas, `<pre id="output">`, dark background (`background: #000`), and appropriate styles
- [x] 6.2 Create `exercises/05-color-ascii/main.js` with starter code: sampling and ramp logic provided, TODO comments for extracting per-pixel RGB, wrapping each character in a `<span style="color: rgb(r,g,b)">`, and building the HTML string
- [x] 6.3 Create `exercises/05-color-ascii/solution.md` explaining how to preserve color info alongside brightness, building HTML strings with inline styles vs individual DOM nodes, performance implications, and complete working code

## 7. Exercise 06 — Live Webcam Video

- [x] 7.1 Create `exercises/06-live-video/index.html` with hidden canvas, `<pre id="output">`, and a `<video>` element (hidden, for webcam stream)
- [x] 7.2 Create `exercises/06-live-video/main.js` with starter code: ASCII conversion function provided from previous exercises, TODO comments for `getUserMedia()` setup, connecting stream to `<video>`, and the `requestAnimationFrame` render loop
- [x] 7.3 Create `exercises/06-live-video/solution.md` explaining `getUserMedia` API, connecting a MediaStream to a video element, the animation frame loop pattern, performance tips (innerHTML vs DOM manipulation, throttling frame rate), and complete working code

## 8. Verification

- [x] 8.1 Run `npm run dev` and verify landing page loads with links to all 6 exercises
- [x] 8.2 Verify each exercise loads independently without console errors (starter code should run without crashing, just missing the TODO implementations)
- [x] 8.3 Verify sample image loads from `/assets/` in at least one exercise
