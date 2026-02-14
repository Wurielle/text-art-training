# Exercise 04 — Custom Character Ramps: Solution

## The Concept

The character ramp is the heart of ASCII art rendering. It determines the "palette" — how many shades you can represent and how the output looks.

**Ramp length affects tonal resolution:**
- A **short ramp** like `@# .` (4 characters) gives you only 4 brightness levels — harsh, posterized contrast.
- A **long ramp** like the 70-character "detailed" ramp gives smooth, photographic gradation.

**Character density matters:**
Each character in your ramp should feel like it fills a different amount of its cell. `@` looks dense, `.` looks sparse. If two characters look equally dense, one of them is wasted — your ramp has a "dead zone" where brightness changes don't produce visible differences.

The block characters (`█▓▒░`) are interesting because they were literally designed for this — each fills a specific fraction of the cell (full, 3/4, half, 1/4).

## The Approach

1. **Extract the render function** — The ASCII conversion logic from Exercise 03 is already in a `render(ramp)` function that takes the ramp string as a parameter.
2. **Wire the input** — Listen for `input` events on the text field. On each keystroke, re-render with the current value.
3. **Wire the presets** — Query all buttons with `data-ramp` attributes. On click, update the input and re-render.

## The Code

The key additions to `main.js` — the TODOs that need completing:

```javascript
// Listen for input changes — re-render whenever the user types
rampInput.addEventListener('input', () => {
  render(rampInput.value);
});

// Wire up preset buttons
document.querySelectorAll('button[data-ramp]').forEach(button => {
  button.addEventListener('click', () => {
    const ramp = button.getAttribute('data-ramp');
    rampInput.value = ramp;
    render(ramp);
  });
});
```

### Complete main.js

```javascript
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const output = document.getElementById('output');
const rampInput = document.getElementById('rampInput');

let imageData = null;

const img = new Image();
img.src = '/assets/sample.png';

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);

  imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

  render(rampInput.value);

  // Re-render on every keystroke
  rampInput.addEventListener('input', () => {
    render(rampInput.value);
  });

  // Preset buttons
  document.querySelectorAll('button[data-ramp]').forEach(button => {
    button.addEventListener('click', () => {
      const ramp = button.getAttribute('data-ramp');
      rampInput.value = ramp;
      render(ramp);
    });
  });
};

function render(ramp) {
  if (!imageData || ramp.length === 0) return;

  const data = imageData.data;
  const cols = 120;
  const xStep = canvas.width / cols;
  const yStep = xStep * 2;

  let ascii = '';
  for (let y = 0; y < canvas.height; y += yStep) {
    let row = '';
    for (let x = 0; x < canvas.width; x += xStep) {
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
}
```

## Key Takeaways

- **Experimentation is the point**: There's no "correct" ramp — try typing random characters, symbols, even emoji (though emoji aren't monospace, so they'll break alignment).
- **The `input` event fires on every change**: Unlike `change` (which fires on blur), `input` fires as you type, giving instant visual feedback.
- **`data-*` attributes**: A clean way to store data on HTML elements without extra JavaScript. `button.getAttribute('data-ramp')` reads it back.
- **Re-rendering is fast**: Since we cached `imageData`, re-rendering just loops through the array — no canvas operations needed after the initial load.
