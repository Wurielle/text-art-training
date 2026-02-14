const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const output = document.getElementById('output');

// Load the sample image
const img = new Image();
img.src = '/assets/sample.png';

img.onload = () => {
  // Set canvas to match image size
  canvas.width = img.width;
  canvas.height = img.height;

  // Draw the image onto the hidden canvas
  ctx.drawImage(img, 0, 0);

  // TODO: Get pixel data from the canvas using ctx.getImageData()
  // The result has a .data property — a flat array of [R, G, B, A, R, G, B, A, ...]
  // const imageData = ???

  // TODO: Loop through the pixel data (step by 4 — one pixel = 4 values: R, G, B, A)
  // For each pixel, compute its brightness using the luminance formula:
  //   brightness = 0.299 * R + 0.587 * G + 0.114 * B
  //
  // Store the brightness values in an array.
  // const brightnessValues = []

  // TODO: Display the first 20 brightness values in the output element
  // so you can verify your calculation works.
  // output.textContent = brightnessValues.slice(0, 20).join(', ')

  output.textContent = 'Image loaded! Complete the TODOs in main.js to read pixel brightness.';
};

img.onerror = () => {
  output.textContent = 'Failed to load image. Make sure /assets/sample.png exists.';
};
