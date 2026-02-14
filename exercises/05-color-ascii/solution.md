# Exercise 05 — Color ASCII: Solution

## The Concept

So far, our ASCII art has been monochrome — white characters on a black background. But we already have the original RGB values for every pixel we sample. By wrapping each character in a `<span>` with an inline `color` style, we can make each character display in the color of the pixel it represents.

The result: ASCII art that looks like a full-color image made of text.

The character still gets picked by **brightness** (luminance), so the structural detail comes from the character shapes. The **color** comes from the original pixel values applied as CSS. You get both shading AND color simultaneously.

## The Approach

1. **Same sampling loop** — Step through pixels at `(xStep, yStep)` intervals, same as Exercise 03.
2. **Pick character by brightness** — Same luminance formula and ramp mapping.
3. **Capture RGB** — For each sampled pixel, also grab the raw `r`, `g`, `b` values.
4. **Wrap in `<span>`** — Create a string like `<span style="color: rgb(128, 64, 200)">@</span>` for each character.
5. **Use `innerHTML`** — Since we're writing HTML (not plain text), we use `innerHTML` instead of `textContent`.

### Performance note

You might think "a `<span>` per character sounds slow" — and it can be, if done wrong. The key is to build **one big HTML string** and set `innerHTML` **once**. This is dramatically faster than creating thousands of DOM elements individually. The browser's HTML parser is highly optimized for parsing a string in one go.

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
  const xStep = canvas.width / cols;
  const yStep = xStep * 2;

  let html = '';
  for (let y = 0; y < canvas.height; y += yStep) {
    for (let x = 0; x < canvas.width; x += xStep) {
      const px = Math.floor(x);
      const py = Math.floor(y);
      const i = (py * canvas.width + px) * 4;

      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

      const charIndex = Math.floor((brightness / 255) * (ramp.length - 1));
      const char = ramp[charIndex];

      // Wrap each character in a colored span
      html += `<span style="color: rgb(${r},${g},${b})">${char}</span>`;
    }
    html += '\n';
  }

  // Use innerHTML to render the HTML spans
  output.innerHTML = html;
};
```

## Key Takeaways

- **`innerHTML` vs `textContent`**: `textContent` treats everything as plain text (escapes HTML). `innerHTML` parses HTML tags. We need `innerHTML` here because we're writing `<span>` elements.
- **String concatenation is fine**: For this scale (~5000–15000 characters), string concatenation with `+=` is fast enough. For massive strings, you could use an array and `.join('')`, but the difference is negligible here.
- **Dark background is essential**: Colored characters on a white background are hard to see (especially yellows and light colors). The `background: #000` on the `<pre>` makes every color pop.
- **Color + density = rich output**: The brightness-based character still provides structural detail (edges, shading). The color overlay adds the rest. Together they create a surprisingly faithful representation.
