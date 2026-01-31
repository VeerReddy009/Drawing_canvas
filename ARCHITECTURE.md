### Data Flow
Client sends stroke segments → server stores them → broadcasts to all clients.

### WebSocket Events
drawing_step, cursor_move, undo, redo, rebuild

### Undo/Redo
Server keeps global stroke history.
Undo removes last stroke of the requesting user.
Redo reapplies last undone stroke.

### Conflict Resolution
Server is the single source of truth.
Stroke order determines final appearance.

### Performance
Stroke segments instead of pixels.
Canvas rebuild only happens on undo/redo.
