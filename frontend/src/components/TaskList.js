import React from "react";
import axios from "axios";

const TaskList = ({ tasks, fetchTasks, setEditingTask }) => {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  return (
    <div className="task-list-container">
      {tasks.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id} className="task-card">
            <div className="task-details">
              <span>{task.title}</span>
              <span className={task.completed ? "completed" : "pending"}>
                {task.completed ? "Completed" : "Pending"}
              </span>
            </div>
            <div className="task-actions">
              <button
                className="edit-button"
                onClick={() => setEditingTask(task)}
              >
                Edit
              </button>
              <button
                className="delete-button"
                onClick={() => handleDelete(task._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;
