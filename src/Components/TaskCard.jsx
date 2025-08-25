import React from "react";
import "./TaskCard.css";

function TaskCard({ task, moveTask, setEditTask }) {
  const getNextStatus = () => {
    if (task.status === "Pending") return "Working";
    if (task.status === "Working") return "Completed";
    return null;
  };

  return (
    <div className="task-card">
      <h3 style={{color:"white" }}><b>{task.name}</b></h3>
      <p><strong>Start:</strong> {task.startDate}</p>
      <p><strong>Type:</strong> {task.type}</p>
      <p><strong>Project:</strong> {task.project}</p>
      <p className="task-desc">{task.description}</p>

      {task.status === "Pending" && (
        <button className="edit-btn" onClick={() => setEditTask(task)}>✎</button>
        
      )}

      {getNextStatus() && (
        <button className="status-btn" onClick={() => moveTask(task.id, getNextStatus())}>
          {task.status === "Pending" ? "Start Working" : "Mark Completed"}
        </button>
      )}
    </div>
  );
}

export default TaskCard;
