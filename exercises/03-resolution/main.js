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

  // The number of characters per row in the output.
  // Try changing this: 40, 80, 120, 160
  const cols = 120;

  // TODO: Calculate the horizontal step size.
  // If the image is 320px wide and we want 120 columns,
  // we sample every (320 / 120) ≈ 2.67 pixels horizontally.
  // const xStep = ???

  // TODO: Calculate the vertical step size.
  // Monospace characters are roughly twice as tall as they are wide.
  // To keep the aspect ratio correct, the vertical step should be
  // about 2x the horizontal step.
  // const yStep = ???

  // TODO: Build the ASCII string by stepping through the image
  // at (xStep, yStep) intervals instead of every single pixel.
  // for (let y = 0; y < canvas.height; y += yStep) {
  //   let row = '';
  //   for (let x = 0; x < canvas.width; x += xStep) {
  //     // sample pixel at (Math.floor(x), Math.floor(y))
  //     // compute brightness, map to ramp character
  //   }
  //   ascii += row + '\n';
  // }

  // TODO: Display the result
  // output.textContent = ascii

  output.textContent = 'Image loaded! Complete the TODOs in main.js to control resolution.';
};

img.onerror = () => {
  output.textContent = 'Failed to load image. Make sure /assets/sample.png exists.';
};
