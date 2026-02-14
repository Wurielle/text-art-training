# Exercise 02 — Basic ASCII Mapping: Solution

## The Concept

A **character density ramp** is a string of characters ordered by how much visual "ink" they use. A `@` fills most of its cell (dark/dense), while a `.` or space fills very little (light/sparse).

By mapping each pixel's brightness to a position in this ramp, we replace the pixel with a character that has roughly the same visual weight. Dark pixels become dense characters, light pixels become sparse ones — and the image emerges as text.

The ramp `@%#*+=-:. ` has 10 characters. A brightness of 0 (pure black) should map to `@` (most dense), and 255 (pure white) to ` ` (space, least dense). Everything in between maps proportionally.

## The Approach

1. **Define your ramp** — Order characters from dense to sparse. The more characters in your ramp, the more "shades" you can represent.
2. **Compute brightness** — Same as Exercise 01: `0.299 * R + 0.587 * G + 0.114 * B`.
3. **Map to index** — Normalize brightness (0–255) to a ramp index (0 to length-1): `Math.floor((brightness / 255) * (ramp.length - 1))`.
4. **Build rows** — Walk through pixels row by row (using image width), concatenating characters into strings.
5. **Render** — Join all row strings with newlines and set as `textContent` of the `<pre>` element.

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

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  // Character ramp: dense (dark) → sparse (light)
  const ramp = '@%#*+=-:. ';

  let ascii = '';
  for (let y = 0; y < canvas.height; y++) {
    let row = '';
    for (let x = 0; x < canvas.width; x++) {
      const i = (y * canvas.width + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      // Compute brightness
      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

      // Map brightness to a character
      const charIndex = Math.floor((brightness / 255) * (ramp.length - 1));
      row += ramp[charIndex];
    }
    ascii += row + '\n';
  }

  output.textContent = ascii;
};
```

## Key Takeaways

- **Ramp order matters**: Dense-to-sparse means dark pixels get heavy characters. You could reverse it for an inverted (negative) look.
- **Ramp length = tonal range**: A 3-character ramp (e.g., `@ .`) gives harsh contrast. A 10+ character ramp gives smoother gradation.
- **This renders every pixel**: The output will be as wide as the image (320 characters for a 320px image). That's way too wide for most screens — Exercise 03 solves this with downsampling.
- **Use `textContent`, not `innerHTML`**: Since we're setting plain text (no HTML tags), `textContent` is faster and safer.
