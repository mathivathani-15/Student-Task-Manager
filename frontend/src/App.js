import React, { useState } from "react";
import HomePage from "./pages/HomePage";

function App() {
  const [editingTask, setEditingTask] = useState(null);

  return (
    <div>
      <HomePage editingTask={editingTask} setEditingTask={setEditingTask} />
    </div>
  );
}

export default App;
