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

  // TODO: Build an HTML string instead of a plain text string.
  // For each sampled pixel:
  //   1. Compute brightness to pick the ASCII character (same as before)
  //   2. Extract the original R, G, B values
  //   3. Wrap the character in a <span> with an inline color style:
  //      `<span style="color: rgb(${r},${g},${b})">${char}</span>`
  //
  // Join rows with '\n' as before.

  // TODO: Use innerHTML instead of textContent to render the HTML spans.
  // output.innerHTML = colorAscii

  // Hint: Building one big HTML string and setting innerHTML once is MUCH
  // faster than creating individual DOM elements. For ~5000+ characters,
  // the string approach wins by orders of magnitude.

  output.textContent = 'Image loaded! Complete the TODOs in main.js to add color.';
};

img.onerror = () => {
  output.textContent = 'Failed to load image. Make sure /assets/sample.png exists.';
};
