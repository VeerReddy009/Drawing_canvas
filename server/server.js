 

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const {
  addStroke,
  getStrokes,
  undoLast,
  redoLast,
  eraseUserStrokes
} = require("./state-manager");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("client"));

io.on("connection", socket => {
  socket.username = "Anonymous";
  socket.userColor =
    "#" + Math.floor(Math.random() * 16777215).toString(16);

  socket.emit("init_canvas", getStrokes());
  io.emit("user_list", getUsers());

  socket.on("set_username", name => {
    socket.username = name;
    io.emit("user_list", getUsers());
  });

  socket.on("drawing_step", data => {
    const stroke = { ...data, userId: socket.id };
    addStroke(stroke);
    socket.broadcast.emit("drawing_step", stroke);
  });

  socket.on("cursor_move", pos => {
    socket.broadcast.emit("cursor_move", {
      id: socket.id,
      name: socket.username,
      color: socket.userColor,
      x: pos.x,
      y: pos.y
    });
  });

  socket.on("undo", () => {
    undoLast(socket.id);
    io.emit("rebuild", getStrokes());
  });

  socket.on("redo", () => {
    redoLast();
    io.emit("rebuild", getStrokes());
  });

  socket.on("erase_my_strokes", () => {
    eraseUserStrokes(socket.id);
    io.emit("rebuild", getStrokes());
  });

  socket.on("disconnect", () => {
    socket.broadcast.emit("user_left", socket.id);
    io.emit("user_list", getUsers());
  });

  function getUsers() {
    return [...io.sockets.sockets.values()].map(s => ({
      name: s.username,
      color: s.userColor
    }));
  }
});

server.listen(3000, () =>
  console.log("Server running at http://localhost:3000")
);
