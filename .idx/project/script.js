const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

const frameCount = 216;
const currentFrame = index =>
  `images/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const images = [];
const imageSeq = {
  frame: 1
};

// Preload images
for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

// Draw image
const render = () => {
  const img = images[imageSeq.frame - 1];
  if (!img) return;

  // Maintain aspect ratio
  const scale = Math.max(
    canvas.width / img.width,
    canvas.height / img.height
  );

  const x = canvas.width / 2 - (img.width * scale) / 2;
  const y = canvas.height / 2 - (img.height * scale) / 2;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(
    img,
    x,
    y,
    img.width * scale,
    img.height * scale
  );
};

// Scroll animation
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const maxScrollTop =
    document.documentElement.scrollHeight - window.innerHeight;

  const scrollFraction = scrollTop / maxScrollTop;

  const frameIndex = Math.min(
    frameCount,
    Math.ceil(scrollFraction * frameCount)
  );

  imageSeq.frame = frameIndex;
  requestAnimationFrame(render);
});

// Initial render
images[0].onload = render;

// Resize handling
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
});
