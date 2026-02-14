# Exercise 03 — Resolution & Sampling: Solution

## The Concept

In Exercise 02, we mapped **every pixel** to a character. A 320x240 image produced 320 characters per line — far too wide for any screen. We need to **downsample**: skip pixels at regular intervals so the output fits in a reasonable width.

But there's a catch: monospace characters aren't square. They're roughly **twice as tall as they are wide**. If you use the same step size horizontally and vertically, the image looks stretched vertically. The fix is to make the vertical step about 2x the horizontal step, effectively sampling fewer rows so the proportions look right.

## The Approach

1. **Choose output width** — Pick a number of columns (e.g., 120). This controls how many characters per row.
2. **Calculate horizontal step** — `xStep = imageWidth / cols`. If the image is 320px and you want 120 cols, you sample every ~2.67 pixels.
3. **Calculate vertical step** — `yStep = xStep * 2`. This compensates for characters being taller than wide. The exact ratio depends on your font, but 2x is a good default.
4. **Sample with floating-point steps** — Use `Math.floor()` to snap to pixel coordinates, but keep the loop variable as a float for smooth stepping.

## The Code

```javascript
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const output = document.getElementById('output');

const ramp = '@%#*+=-:. ';

const img = new Image();
img.src = '/assets/sample.png';

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  const cols = 120;

  // How many pixels to skip horizontally per character
  const xStep = canvas.width / cols;

  // Vertical step is ~2x horizontal to correct for character aspect ratio
  const yStep = xStep * 2;

  let ascii = '';
  for (let y = 0; y < canvas.height; y += yStep) {
    let row = '';
    for (let x = 0; x < canvas.width; x += xStep) {
      // Snap to integer pixel coordinates
      const px = Math.floor(x);
      const py = Math.floor(y);
      const i = (py * canvas.width + px) * 4;

      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

      const charIndex = Math.floor((brightness / 255) * (ramp.length - 1));
      row += ramp[charIndex];
    }
    ascii += row + '\n';
  }

  output.textContent = ascii;
};
```

## Key Takeaways

- **Downsampling = skipping pixels**: You don't need every pixel — sampling at intervals gives a good approximation at any target width.
- **Aspect ratio correction is essential**: Without the 2x vertical multiplier, everything looks tall and skinny. This is the single most common mistake in ASCII art rendering.
- **The `cols` variable controls detail**: Lower values (40–60) give a blocky, abstract look. Higher values (120–200) show more detail. Try different values to see the trade-off.
- **Float stepping, integer sampling**: The step size is often a fractional number (e.g., 2.67). Keep the loop variables as floats for even spacing, but `Math.floor()` when indexing into pixel data.
