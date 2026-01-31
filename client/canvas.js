 


const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Resize canvas to screen
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

ctx.lineCap = "round";

let drawing = false;
let prev = null;

// Get mouse or touch position
function getPos(e) {
  if (e.touches) {
    return {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  }
  return {
    x: e.clientX,
    y: e.clientY
  };
}

// Start drawing
function startDraw(e) {
  drawing = true;
  prev = getPos(e);
}

// Draw line
function drawMove(e) {
  if (!drawing) return;

  const curr = getPos(e);

  const stroke = {
    start: prev,
    end: curr,
    style: {
      color: tool === "eraser" ? "#ffffff" : color,
      width
    }
  };

  draw(stroke);
  emitDraw(stroke);

  prev = curr;
}

// Stop drawing
function endDraw() {
  drawing = false;
  prev = null;
}

// Mouse
canvas.onmousedown = startDraw;
canvas.onmousemove = drawMove;
canvas.onmouseup = endDraw;
canvas.onmouseleave = endDraw;

// Touch
canvas.ontouchstart = e => { e.preventDefault(); startDraw(e); };
canvas.ontouchmove = e => { e.preventDefault(); drawMove(e); };
canvas.ontouchend = endDraw;

// Draw function (used by socket too)
function draw(stroke) {
  ctx.strokeStyle = stroke.style.color;
  ctx.lineWidth = stroke.style.width;
  ctx.beginPath();
  ctx.moveTo(stroke.start.x, stroke.start.y);
  ctx.lineTo(stroke.end.x, stroke.end.y);
  ctx.stroke();
}
