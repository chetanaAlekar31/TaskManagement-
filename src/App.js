import React, { useState } from "react";
import TaskForm from "./Components/TaskForm";
import TaskBoard from "./Components/TaskBoard";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);   // All tasks
  const [editTask, setEditTask] = useState(null);  // Task being edited

  // Add new task
  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), status: "Pending" }]);
  };

  // Update existing task
  const updateTask = (updatedTask) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
    setEditTask(null);
  };

  // Move task to next status
  const moveTask = (id, newStatus) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, status: newStatus } : task)));
  };
  // Cancel editing
  const cancelEdit = () => {
    setEditTask(null);
  };

  return (
    <div className="app-container">
      <h1>Task Management Application</h1>
      <div className="main-layout">
        <TaskForm
          addTask={addTask}
          updateTask={updateTask}
          editTask={editTask}
          setEditTask={setEditTask}
          cancelEdit={cancelEdit}
        />
        <TaskBoard tasks={tasks} moveTask={moveTask} setEditTask={setEditTask} />
      </div>
    </div>
  );
}

export default App;
