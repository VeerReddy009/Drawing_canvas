

const socket = io();
const cursors = {};

socket.on("init_canvas", strokes => rebuild(strokes));
socket.on("drawing_step", stroke => draw(stroke));
socket.on("rebuild", strokes => rebuild(strokes));

// Show cursors
socket.on("cursor_move", d => {
  if (!cursors[d.id]) {
    const c = document.createElement("div");
    c.className = "cursor";
    c.style.color = d.color;
    document.body.appendChild(c);
    cursors[d.id] = c;
  }
  cursors[d.id].innerText = d.name;
  cursors[d.id].style.left = d.x + "px";
  cursors[d.id].style.top = d.y + "px";
});

// Remove cursor
socket.on("user_left", id => {
  cursors[id]?.remove();
  delete cursors[id];
});

// Online users list
socket.on("user_list", users => {
  const box = document.getElementById("users");
  box.innerHTML = "<b>Users</b><br>";
  users.forEach(u => {
    box.innerHTML += `<div style="color:${u.color}">${u.name}</div>`;
  });
});

// Send drawing
function emitDraw(stroke) {
  socket.emit("drawing_step", stroke);
}

// Rebuild canvas
function rebuild(strokes) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  strokes.forEach(draw);
}
