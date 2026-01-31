

let strokes = [];
let redoStack = [];

function addStroke(stroke) {
  strokes.push(stroke);
  redoStack = [];
}

function getStrokes() {
  return strokes;
}

function undoLast(userId) {
  for (let i = strokes.length - 1; i >= 0; i--) {
    if (strokes[i].userId === userId) {
      redoStack.push(strokes[i]);
      strokes.splice(i, 1);
      break;
    }
  }
}

function redoLast() {
  if (redoStack.length) {
    strokes.push(redoStack.pop());
  }
}

function eraseUserStrokes(userId) {
  strokes = strokes.filter(s => s.userId !== userId);
  redoStack = [];
}

module.exports = {
  addStroke,
  getStrokes,
  undoLast,
  redoLast,
  eraseUserStrokes
};
