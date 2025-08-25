import React from "react";
import TaskCard from "./TaskCard";
import "./TaskBoard.css";

function TaskBoard({ tasks, moveTask, setEditTask }) {
  const statuses = ["Pending", "Working", "Completed"];//Statuses for card 

  return (
    <div className="task-board">
      {statuses.map((status) => (
        <div key={status} className="task-column">
          <h3>{status}</h3>
          <hr /> 
          {tasks
            .filter((task) => task.status === status)
           .slice(0, 1) //only one card shown 
            .map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                moveTask={moveTask}
                setEditTask={setEditTask}
              />
            ))}
        </div>
      ))}
    </div>
  );
}

export default TaskBoard;
