import React, { useState, useEffect } from "react";
import "./TaskForm.css";

function TaskForm({ addTask, updateTask, editTask, setEditTask, cancelEdit }) {
  const [formData, setFormData] = useState({
    name: "",
    startDate: "",
    description: "",
    type: "",
    project: "",
  });

  // Load task details 
  useEffect(() => {
    if (editTask) {
      setFormData(editTask);
    }
  }, [editTask]);

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Submit new / updated task
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editTask) {
      updateTask(formData);
    } else {
      addTask(formData);
    }
    setFormData({ name: "", startDate: "", description: "", type: "", project: "" });
  };

  // Clear form
  const handleClear = () => {
    setFormData({ name: "", startDate: "", description: "", type: "", project: "" });
    setEditTask(null);
  };

  return (
    <div className="task-form">
      <form onSubmit={handleSubmit}>
        <label>Task Name</label>
        <input type="text" name="name" Placeholder="Enter task name" value={formData.name} onChange={handleChange} required />

        <label>Task Start Date</label>
        <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />

        <label>Task Description</label>
        <textarea name="description" Placeholder="Enter task description" value={formData.description} onChange={handleChange} />

        <label>Task Type</label>
        <div className="radio-group">
          <label>
            <input type="radio" name="type" value="Developer"
              checked={formData.type === "Developer"} onChange={handleChange} />
            Developer
          </label>
          <label>
            <input type="radio" name="type" value="Tester"
              checked={formData.type === "Tester"} onChange={handleChange} />
            Tester
          </label>
        </div>

        <label>Select Project</label>
        <select name="project" value={formData.project} onChange={handleChange}>
          <option value="">Select Project</option>
          <option value="Project 1">Project 1</option>
          <option value="Project 2">Project 2</option>
          <option value="Project 3">Project 3</option>
        </select>

        <div className="btn-group">
          {editTask ? (
            <>
              <button type="submit" className="update-btn">Update Task</button>
              <button type="button" className="clear-btn" onClick={handleClear}>Clear</button>
              <button type="button" className="cancel-btn" onClick={cancelEdit}>Cancel Edit</button>
            </>
          ) : (
            <>
              <button type="submit" className="add-btn">Add Task</button>
              <button type="button" className="clear-btn" onClick={handleClear}>Clear</button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
