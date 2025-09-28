import React, { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import axios from "axios";
import "../styles/App.css";

const HomePage = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <header className="app-header">Student Task Manager</header>
      <div className="app-container">
        <TaskForm
          fetchTasks={fetchTasks}
          editingTask={editingTask}
          setEditingTask={setEditingTask}
        />
        <TaskList
          tasks={tasks}
          fetchTasks={fetchTasks}
          setEditingTask={setEditingTask}
        />
      </div>
    </div>
  );
};

export default HomePage;
