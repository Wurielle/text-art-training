# Exercise 01 — Grayscale Basics: Solution

## The Concept

Every digital image is a grid of **pixels**. Each pixel stores color as four channels: **R** (red), **G** (green), **B** (blue), and **A** (alpha/transparency), each ranging from 0 to 255.

To convert an image to ASCII art, we first need to reduce each pixel down to a single number: its **brightness**. But we can't just average R, G, and B equally — the human eye is much more sensitive to green light than red, and more to red than blue. The standard **luminance formula** accounts for this:

```
brightness = 0.299 * R + 0.587 * G + 0.114 * B
```

Notice green gets the highest weight (0.587) because our eyes have the most green-sensitive cone cells. This gives us a perceptually accurate grayscale value.

## The Approach

1. **Load the image** — Create an `<img>` element and set its `src`. Wait for it to load.
2. **Draw to canvas** — Use `ctx.drawImage()` to paint the image onto a hidden `<canvas>`. This is the only way browsers let us access raw pixel data.
3. **Extract pixels** — Call `ctx.getImageData()` to get an `ImageData` object. Its `.data` property is a flat `Uint8ClampedArray` where every 4 consecutive values are one pixel's R, G, B, A.
4. **Compute brightness** — Loop through the array in steps of 4, apply the luminance formula, and collect the results.

## The Code

```javascript
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const output = document.getElementById('output');

const img = new Image();
img.src = '/assets/sample.png';

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);

  // Get the raw pixel data from the entire canvas
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data; // Flat array: [R, G, B, A, R, G, B, A, ...]

  // Compute brightness for every pixel
  const brightnessValues = [];
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    // Alpha (data[i + 3]) is ignored — we only care about color

    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
    brightnessValues.push(Math.round(brightness));
  }

  // Show the first 20 values to verify
  output.textContent =
    `Image: ${canvas.width}x${canvas.height} (${brightnessValues.length} pixels)\n\n` +
    `First 20 brightness values:\n` +
    brightnessValues.slice(0, 20).join(', ');
};
```

## Key Takeaways

- **Canvas is the pixel gateway**: Browsers don't let you read pixels from an `<img>` directly. You must draw it to a `<canvas>` first, then use `getImageData()`.
- **Pixel data is flat**: The array isn't 2D — it's a single long array. Pixel at row `y`, column `x` starts at index `(y * width + x) * 4`.
- **Luminance ≠ average**: Simple averaging `(R + G + B) / 3` looks wrong because it doesn't match how human eyes perceive brightness. The weighted formula gives perceptually correct results.
