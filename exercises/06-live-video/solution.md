# Exercise 06 — Live Webcam Video: Solution

## The Concept

A video is just a stream of images (frames) displayed rapidly. We already know how to convert one image to ASCII — now we do it ~30–60 times per second.

The browser provides two APIs that make this possible:

1. **`navigator.mediaDevices.getUserMedia()`** — Requests access to the user's webcam. Returns a `MediaStream` object you can attach to a `<video>` element.
2. **`requestAnimationFrame(callback)`** — Calls your function before the next screen repaint (~60fps). By calling it recursively inside your callback, you create a continuous render loop.

The pipeline per frame:
1. Draw the video frame onto a hidden canvas (`ctx.drawImage(video, ...)`)
2. Read pixel data with `getImageData()`
3. Convert to ASCII (same as exercises 01–03)
4. Set `output.textContent` with the result
5. Request the next frame

## The Approach

1. **Request camera** — Call `getUserMedia({ video: true })`. This triggers the browser's permission prompt.
2. **Attach stream to video** — Set `video.srcObject = stream`. The `<video>` element starts playing the camera feed.
3. **Wait for video data** — Listen for the `loadeddata` event so you know the video dimensions.
4. **Start the loop** — In your `renderFrame` function, draw → convert → display → recurse with `requestAnimationFrame`.

### Performance tips

- **Use `textContent`, not `innerHTML`**: For monochrome ASCII, `textContent` is much faster because the browser doesn't need to parse HTML.
- **Keep cols reasonable**: 80–120 columns is plenty for real-time video. Higher values mean more pixels to process per frame.
- **`getImageData` is the bottleneck**: It copies pixel data from the GPU to the CPU. There's no way around this for pixel-level access, but keeping the canvas size moderate helps.

## The Code

```javascript
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const output = document.getElementById('output');
const video = document.getElementById('video');

const ramp = '@%#*+=-:. ';
const cols = 120;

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

async function start() {
  try {
    // Request camera access
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });

    // Connect the stream to the <video> element
    video.srcObject = stream;

    // Wait for video data to be available
    video.addEventListener('loadeddata', () => {
      // Match canvas size to video dimensions
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      function renderFrame() {
        // Draw the current video frame onto the canvas
        ctx.drawImage(video, 0, 0);

        // Convert to ASCII
        const ascii = toAscii(ctx, canvas.width, canvas.height);

        // Display the result
        output.textContent = ascii;

        // Request the next frame
        requestAnimationFrame(renderFrame);
      }

      // Kick off the loop
      renderFrame();
    });
  } catch (err) {
    output.textContent = 'Camera access denied or unavailable.\n' + err.message;
  }
}

start();
```

## Key Takeaways

- **`getUserMedia` is async**: It returns a Promise. Use `async/await` or `.then()` to handle it.
- **Permission is required**: The browser will show a permission dialog. If the user denies it, you get an error — always wrap in try/catch.
- **`requestAnimationFrame` > `setInterval`**: `requestAnimationFrame` syncs with the display's refresh rate and pauses when the tab is hidden (saving CPU). `setInterval` doesn't.
- **`drawImage` accepts `<video>` elements**: The same Canvas API method that draws images can draw the current frame of a video. This is what makes the whole pipeline possible — you reuse everything from the image exercises.
- **`textContent` for speed**: In the render loop, every millisecond counts. `textContent` is the fastest way to update text content because it skips HTML parsing entirely.
