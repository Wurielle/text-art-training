## ADDED Requirements

### Requirement: Project scaffolding with Vite multi-page setup
The system SHALL provide a Vite-based project where each exercise is served as a separate page from a single dev server. A root `index.html` SHALL link to all exercises. Running `npm run dev` SHALL start the dev server and serve all exercises.

#### Scenario: Dev server starts and shows landing page
- **WHEN** the user runs `npm run dev` and opens the root URL
- **THEN** a landing page is displayed listing all 6 exercises as clickable links

#### Scenario: Individual exercise is accessible
- **WHEN** the user navigates to an exercise path (e.g., `/exercises/01-grayscale/`)
- **THEN** that exercise's `index.html` loads with its own `main.js`

### Requirement: Shared sample images in assets directory
The system SHALL include a shared `assets/` directory at the project root containing at least one sample image suitable for ASCII conversion (high contrast, recognizable at low resolution).

#### Scenario: Exercises can load shared assets
- **WHEN** an exercise references an image via a path like `/assets/sample.jpg`
- **THEN** the image loads successfully through the Vite dev server

### Requirement: Exercise file structure
Each exercise directory SHALL contain three files: `index.html` (HTML scaffold), `main.js` (starter code with TODO comments), and `solution.md` (walkthrough). The `index.html` SHALL include a `<pre id="output">` element for ASCII rendering and a hidden `<canvas>` for pixel operations.

#### Scenario: Exercise directory contains required files
- **WHEN** the learner opens any exercise directory (e.g., `exercises/01-grayscale/`)
- **THEN** it contains `index.html`, `main.js`, and `solution.md`

#### Scenario: Starter code has TODO markers
- **WHEN** the learner opens `main.js` in any exercise
- **THEN** the file contains `// TODO:` comments indicating where to write code

### Requirement: Exercise 01 — Grayscale pixel reading
Exercise 01 SHALL teach the learner to load an image onto a hidden canvas, extract pixel data using `getImageData()`, and compute per-pixel brightness using the luminance formula `(0.299 * R + 0.587 * G + 0.114 * B)`.

#### Scenario: Image loads onto canvas
- **WHEN** the exercise page loads
- **THEN** the sample image is drawn onto the hidden canvas using `drawImage()`

#### Scenario: Pixel data is extracted
- **WHEN** the learner completes the TODO to call `getImageData()`
- **THEN** the RGBA pixel array is accessible and the brightness of each pixel can be computed

#### Scenario: Solution walkthrough covers the concept
- **WHEN** the learner reads `solution.md`
- **THEN** it explains what RGBA channels are, why luminance weighting matters (human eye sensitivity), and shows the complete working code

### Requirement: Exercise 02 — Basic ASCII character mapping
Exercise 02 SHALL teach the learner to map brightness values (0–255) to characters from a density ramp string (e.g., `` .:-=+*#%@``). The result SHALL be rendered as text inside the `<pre id="output">` element.

#### Scenario: Brightness maps to characters
- **WHEN** the learner implements the mapping function
- **THEN** a brightness of 0 (black) maps to the densest character (e.g., `@`) and 255 (white) maps to a space

#### Scenario: ASCII output is visible
- **WHEN** the mapping runs over all pixels and joins them into rows
- **THEN** the `<pre>` element displays a recognizable ASCII representation of the image

#### Scenario: Solution walkthrough covers the concept
- **WHEN** the learner reads `solution.md`
- **THEN** it explains what a character density ramp is, how to normalize brightness to an index, and shows the complete working code

### Requirement: Exercise 03 — Resolution control and sampling
Exercise 03 SHALL teach the learner to downsample the image by stepping through pixels at configurable intervals. The output width SHALL be controllable (default: 120 columns). The aspect ratio SHALL be corrected for monospace character dimensions (characters are taller than wide).

#### Scenario: Output width is configurable
- **WHEN** the learner sets a `cols` variable (e.g., 80, 120, 160)
- **THEN** the ASCII output has exactly that many characters per row

#### Scenario: Aspect ratio is corrected
- **WHEN** the ASCII output renders
- **THEN** the image proportions appear correct despite characters being roughly 2x taller than wide (vertical step is ~2x horizontal step)

#### Scenario: Solution walkthrough covers the concept
- **WHEN** the learner reads `solution.md`
- **THEN** it explains why sampling is needed, how to calculate step sizes, why aspect correction matters for monospace fonts, and shows the complete working code

### Requirement: Exercise 04 — Custom character ramps
Exercise 04 SHALL let the learner experiment with different character ramp strings. The exercise SHALL provide UI controls (e.g., a text input or preset buttons) to swap between ramps and see the effect in real time.

#### Scenario: Ramp is swappable via UI
- **WHEN** the learner types a new character ramp string into an input field
- **THEN** the ASCII output re-renders immediately using the new ramp

#### Scenario: Different ramp lengths produce different results
- **WHEN** the learner switches between a short ramp (e.g., ` .#`) and a long ramp (e.g., `` .:-=+*#%@``)
- **THEN** the output shows visibly different levels of detail/shading

#### Scenario: Solution walkthrough covers the concept
- **WHEN** the learner reads `solution.md`
- **THEN** it explains how ramp length affects tonal resolution, how character visual density matters, and shows the complete working code

### Requirement: Exercise 05 — Color ASCII rendering
Exercise 05 SHALL teach the learner to preserve the original pixel color by wrapping each ASCII character in a `<span>` with an inline `color` style set to the pixel's RGB value. The background SHALL be dark (black or near-black) so colored characters are visible.

#### Scenario: Each character has its original color
- **WHEN** the colored ASCII output renders
- **THEN** each character's CSS `color` matches the RGB value of the corresponding source pixel

#### Scenario: Output is visually recognizable as a colored image
- **WHEN** the learner views the output
- **THEN** the ASCII art shows the image in color, not just monochrome shading

#### Scenario: Solution walkthrough covers the concept
- **WHEN** the learner reads `solution.md`
- **THEN** it explains how to extract RGB per pixel, how to set inline styles, performance considerations of many DOM elements, and shows the complete working code

### Requirement: Exercise 06 — Live webcam ASCII video
Exercise 06 SHALL capture the webcam feed via `navigator.mediaDevices.getUserMedia()`, draw each frame onto a canvas, convert it to ASCII, and render the result in a `requestAnimationFrame` loop. The output SHALL update in real time.

#### Scenario: Webcam permission is requested
- **WHEN** the exercise page loads
- **THEN** the browser prompts the user for camera access

#### Scenario: Live ASCII output updates continuously
- **WHEN** the webcam is active
- **THEN** the ASCII output refreshes every animation frame, showing a live text representation of the camera feed

#### Scenario: Frame processing reuses previous exercise concepts
- **WHEN** a video frame is processed
- **THEN** it uses the same canvas → getImageData → brightness → character mapping pipeline from exercises 01–03

#### Scenario: Solution walkthrough covers the concept
- **WHEN** the learner reads `solution.md`
- **THEN** it explains `getUserMedia` API basics, how `requestAnimationFrame` works, performance tips (e.g., using `textContent` or `innerHTML` over individual DOM updates), and shows the complete working code

### Requirement: Solution walkthrough quality
Every `solution.md` SHALL follow a consistent structure: concept explanation (what and why), step-by-step approach (how to think about it), and complete working code. The walkthrough SHALL explain the reasoning behind each step, not just list the code.

#### Scenario: Solution follows consistent structure
- **WHEN** the learner opens any `solution.md`
- **THEN** it has sections for the concept, the approach, and the final code

#### Scenario: Solution explains reasoning
- **WHEN** the learner reads the walkthrough
- **THEN** each step includes an explanation of WHY that approach works, not just WHAT the code does
