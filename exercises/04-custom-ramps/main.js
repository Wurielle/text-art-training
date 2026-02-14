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

  // Render once with the default ramp
  render(rampInput.value);

  // TODO: Listen for "input" events on rampInput.
  // When the user types a new ramp string, call render() with the new value.
  // rampInput.addEventListener(???)

  // TODO: Wire up the preset buttons.
  // Each <button data-ramp="..."> has a ramp string in its data-ramp attribute.
  // When clicked, update rampInput.value and call render() with that ramp.
  // Hint: document.querySelectorAll('button[data-ramp]')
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

img.onerror = () => {
  output.textContent = 'Failed to load image. Make sure /assets/sample.png exists.';
};
