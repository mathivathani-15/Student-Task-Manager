import React, { useState, useEffect } from "react";
import axios from "axios";

const TaskForm = ({ fetchTasks, editingTask, setEditingTask }) => {
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setCompleted(editingTask.completed);
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title cannot be empty");
      return;
    }
    setError("");

    // Debug log to confirm checkbox state
    console.log("Submitting task:", { title, completed });

    try {
      if (editingTask) {
        const res = await axios.put(
          `http://localhost:5000/api/tasks/${editingTask._id}`,
          { title, completed }
        );
        console.log("Updated task (API response):", res.data);
        setEditingTask(null);
      } else {
        const res = await axios.post("http://localhost:5000/api/tasks", {
          title,
          completed,
        });
        console.log("Created task (API response):", res.data);
      }

      // Reset form
      setTitle("");
      setCompleted(false);

      // Refresh task list
      fetchTasks();
    } catch (err) {
      console.error("Error saving task:", err.response?.data || err.message);
    }
  };

  return (
    <div className="task-form-container">
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          className="input-field"
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Mark as Completed
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="submit-button">
          {editingTask ? "Update Task" : "Add Task"}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
