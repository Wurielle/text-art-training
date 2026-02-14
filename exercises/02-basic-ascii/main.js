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

  // TODO: Define a character ramp — a string of characters ordered from
  // darkest (most "ink") to lightest (least "ink").
  // Example: '@%#*+=-:. ' (dense → sparse)
  // const ramp = ???

  // TODO: For each pixel, compute brightness using the luminance formula
  // from Exercise 01, then map it to a character from the ramp.
  //
  // To map brightness (0–255) to a ramp index (0 to ramp.length - 1):
  //   index = Math.floor((brightness / 255) * (ramp.length - 1))
  //
  // Build a string for each row of pixels, then join rows with newlines.

  // TODO: Set the output element's textContent to the ASCII string.
  // output.textContent = asciiArt

  output.textContent = 'Image loaded! Complete the TODOs in main.js to render ASCII art.';
};

img.onerror = () => {
  output.textContent = 'Failed to load image. Make sure /assets/sample.png exists.';
};
