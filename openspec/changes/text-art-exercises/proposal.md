## Why

Learning image-to-ASCII conversion is a great entry point into computational art — it touches on image processing fundamentals (pixels, brightness, sampling) while producing visible, satisfying results quickly. A progressive exercise series with a Vite dev server lets the learner iterate fast and build intuition before moving to advanced topics like custom character ramps, shading, and real-time video processing.

## What Changes

- Scaffold a Vite project with vanilla JavaScript (no framework needed for this scope)
- Create a series of progressive exercises, each in its own directory with a starter file and a `solution.md` walkthrough
- **Exercise 1 — Grayscale basics**: Load an image onto a hidden canvas, read pixel data, compute brightness per pixel
- **Exercise 2 — Basic ASCII mapping**: Map brightness values to a simple character ramp (e.g., ` .:-=+*#%@`), render to a `<pre>` element
- **Exercise 3 — Resolution & sampling**: Downsample the image by stepping through pixels in a grid, control output width/height
- **Exercise 4 — Custom character ramps**: Let the user swap character sets, explore how ramp length and character density affect output
- **Exercise 5 — Color ASCII**: Preserve original pixel color by wrapping each character in a styled `<span>`
- **Exercise 6 — Live video**: Capture webcam via `getUserMedia`, process frames in a `requestAnimationFrame` loop, render ASCII in real time
- Each exercise builds on the previous one; solution.md explains the "why" behind each step, not just the code

## Capabilities

### New Capabilities
- `ascii-exercises`: Progressive exercise series covering image-to-ASCII fundamentals through to real-time video, with solution walkthroughs

### Modified Capabilities
<!-- None — this is a greenfield project -->

## Impact

- **Dependencies**: `vite` (dev server), no other runtime deps needed
- **Structure**: `exercises/01-grayscale/`, `exercises/02-basic-ascii/`, etc. each with `index.html`, `main.js`, `solution.md`
- **Assets**: A sample image or two bundled in a shared `assets/` folder for exercises to reference
