import React, { useEffect, useState } from "react";
import './App.css';

function App() {
  const [tasks,setTasks] = useState([]);
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3001/tasks")
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error(err));
  },[]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:3001/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ description })
    });

    const res = await fetch("http://localhost:3001/tasks");
    const data = await res.json();
    setTasks(data);
    setDescription("");
    setCompleted(false);  
  };

  const handleDeleteTask = async (id) => {
    await fetch(`http://localhost:3001/tasks/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }
    });

    const res = await fetch("http://localhost:3001/tasks");
    const data = await res.json();
    setTasks(data); 
  };

  const handleToggleComplete = async (id, currentStatus) => {
    try {
      const res = await fetch(`http://localhost:3001/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ completed: !currentStatus })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Status ${res.status}`);
      }

      const data = await res.json(); // expected: updated tasks array
      setTasks(data);
    } catch (err) {
      console.error("Failed to toggle complete:", err);
      // Optional: show user-friendly message or revert optimistic UI
    }
  };


  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      <form onSubmit={handleAddTask} className="todo-form">
        <input
          type="text"
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Add Task</button>
      </form>

      <ul className="task-list">
        {tasks.map(t => (
          <li key={t.id} className="task-item">
            <span
              className={t.completed ? "task-text completed" : "task-text"}
            >
              {t.task}
            </span>
            <div className="task-buttons">
              <button onClick={() => handleToggleComplete(t.id, t.completed)}>
                {t.completed ? "Mark Incomplete" : "Mark Complete"}
              </button>
              <button onClick={() => handleDeleteTask(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;