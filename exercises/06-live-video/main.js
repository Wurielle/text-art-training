const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const output = document.getElementById('output');
const video = document.getElementById('video');

const ramp = '@%#*+=-:. ';
const cols = 120;

/**
 * Convert canvas pixel data to an ASCII string.
 * This is the same pipeline from exercises 01–03, packaged as a function.
 */
function toAscii(ctx, width, height) {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  const xStep = width / cols;
  const yStep = xStep * 2;

  let ascii = '';
  for (let y = 0; y < height; y += yStep) {
    let row = '';
    for (let x = 0; x < width; x += xStep) {
      const px = Math.floor(x);
      const py = Math.floor(y);
      const i = (py * width + px) * 4;

      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

      const charIndex = Math.floor((brightness / 255) * (ramp.length - 1));
      row += ramp[charIndex];
    }
    ascii += row + '\n';
  }

  return ascii;
}

// TODO: Request camera access using navigator.mediaDevices.getUserMedia()
// Pass { video: true } as the constraints.
// This returns a Promise that resolves with a MediaStream.
//
// const stream = await navigator.mediaDevices.getUserMedia({ video: true });

// TODO: Connect the stream to the <video> element:
// video.srcObject = stream;

// TODO: Wait for the video to start playing, then set up the render loop.
// video.addEventListener('loadeddata', () => {
//   canvas.width = video.videoWidth;
//   canvas.height = video.videoHeight;
//   renderFrame();
// });

// TODO: Create the render loop function.
// function renderFrame() {
//   // 1. Draw the current video frame onto the canvas
//   //    ctx.drawImage(video, 0, 0);
//
//   // 2. Convert to ASCII using the toAscii() function above
//   //    const ascii = toAscii(ctx, canvas.width, canvas.height);
//
//   // 3. Display the result
//   //    output.textContent = ascii;
//
//   // 4. Request the next frame
//   //    requestAnimationFrame(renderFrame);
// }

output.textContent = 'Complete the TODOs in main.js to start the webcam ASCII feed.';
