
let color = "#000000";
let width = 4;
let tool = "brush";

// Ask username once
let username = prompt("Enter your name:");
if (!username) username = "User-" + Math.floor(Math.random() * 1000);
socket.emit("set_username", username);

// Toolbar actions
document.getElementById("colorPicker").oninput = e => color = e.target.value;
document.getElementById("widthPicker").oninput = e => width = +e.target.value;

document.getElementById("brush").onclick = () => tool = "brush";
document.getElementById("eraser").onclick = () => tool = "eraser";

document.getElementById("eraseAll").onclick =
  () => socket.emit("erase_my_strokes");

document.getElementById("undo").onclick =
  () => socket.emit("undo");

document.getElementById("redo").onclick =
  () => socket.emit("redo");
