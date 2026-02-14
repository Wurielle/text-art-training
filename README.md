# Text Art Training

A progressive exercise series for learning image-to-ASCII conversion in JavaScript, from reading pixels to real-time webcam rendering.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` — the landing page links to all 6 exercises.

## Exercises

Each exercise has a starter `main.js` with TODO comments and a `solution.md` walkthrough explaining the concepts.

| # | Exercise | What you learn |
|---|----------|----------------|
| 01 | Grayscale Basics | Load an image onto a canvas, read RGBA pixels, compute brightness with the luminance formula |
| 02 | Basic ASCII Mapping | Map brightness values to a character density ramp, render text to a `<pre>` element |
| 03 | Resolution & Sampling | Downsample the image, control output width, correct aspect ratio for monospace characters |
| 04 | Custom Character Ramps | Swap character sets via UI controls, see how ramp length affects tonal detail |
| 05 | Color ASCII | Preserve original pixel colors by wrapping characters in styled `<span>` elements |
| 06 | Live Webcam Video | Capture webcam with `getUserMedia`, render ASCII in a `requestAnimationFrame` loop |

## How this project was generated

This project was built using [OpenSpec](https://github.com/fission-ai/openspec) with Claude Code. Here's how to reproduce it or create something similar.

### Prerequisites

```bash
npm init -y
npm install @fission-ai/openspec
npx openspec init
```

### Step 1 — Start a new change

```
/opsx:new
```

When asked what you want to build, describe it:

> I'm trying to learn to code text to art, I want to understand how it's done. Can you provide exercises for me to learn with a vite server? For each exercise I want a solution.md with a walkthrough on how to get to the result. The code must be written in javascript, installing react is okay if you deem it's necessary.

When asked about scope, give direction on what to focus on first and what comes later:

> For now I just want to learn how to convert an image to ascii so the bare minimum and later I want to be able learn how to modify different settings like characters, shading, etc and be able to do that on a video or something dynamic.

This creates the change directory and drafts a **proposal** — a short document outlining the exercises, their progression, and the tech stack. Review it and adjust if needed.

### Step 2 — Build the artifacts

Run `/opsx:continue` repeatedly (3 times) to create each artifact in sequence:

1. **Proposal** → what and why (created in step 1)
2. **Design** → technical decisions (Vite multi-page, vanilla JS, canvas-based pixel reading, exercise structure)
3. **Specs** → detailed requirements with testable scenarios for each exercise
4. **Tasks** → implementation checklist (25 tasks across 8 groups)

At each step you can review and adjust before moving on.

### Step 3 — Implement

```
/opsx:apply
```

This reads all the artifacts and implements every task: scaffolds the Vite project, creates all exercise files, writes solution walkthroughs, and verifies everything runs.

### Step 4 — Customize

After the initial generation, you can ask for modifications:

- Add more exercises (e.g., edge detection, dithering, matrix rain effect)
- Change the tech stack (e.g., add React, use WebGL)
- Adjust difficulty or walkthrough depth

Start a new change with `/opsx:new` for each addition.

## Project Structure

```
├── index.html              # Landing page
├── vite.config.js           # Multi-page Vite config
├── assets/
│   └── sample.png           # Shared test image
├── exercises/
│   ├── 01-grayscale/        # Exercise 1
│   │   ├── index.html
│   │   ├── main.js          # Starter code (has TODOs)
│   │   └── solution.md      # Walkthrough + complete code
│   ├── 02-basic-ascii/
│   ├── 03-resolution/
│   ├── 04-custom-ramps/
│   ├── 05-color-ascii/
│   └── 06-live-video/
└── openspec/                # OpenSpec artifacts (proposal, design, specs, tasks)
```
