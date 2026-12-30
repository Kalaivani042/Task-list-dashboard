
import React, { useState } from "react";
import "./TaskDashboard.css";

function TaskDashboard() {

  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([]);

  const addTask = (e) => {
    e.preventDefault();

    if (task.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: task.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const completedCount = tasks.filter(
    (item) => item.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div className="task-container">

      <div className="task-header">
        <h1>Task Management Dashboard</h1>
        <p>Organize your daily activities efficiently</p>
      </div>

      <div className="task-summary">

        <div className="task-card total">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>

        <div className="task-card completed">
          <h3>Completed</h3>
          <h2>{completedCount}</h2>
        </div>

        <div className="task-card pending">
          <h3>Pending</h3>
          <h2>{pendingCount}</h2>
        </div>

      </div>

      <div className="task-box">

        <h2>Add New Task</h2>

        <form onSubmit={addTask}>

          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button type="submit" className="add-btn">
            Add Task
          </button>

        </form>

      </div>

      <div className="task-list">

        <h2>My Tasks</h2>

        {tasks.length === 0 ? (
          <p className="empty-task">
            No tasks available. Add your first task!
          </p>
        ) : (

          tasks.map((item) => (

            <div className="task-item" key={item.id}>

              <div className="task-details">

                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTask(item.id)}
                />

                <span
                  className={
                    item.completed
                      ? "task-done"
                      : "task-name"
                  }
                >
                  {item.name}
                </span>

              </div>

              <button
                className="delete-btn"
                onClick={() => deleteTask(item.id)}
              >
                Delete
              </button>

            </div>

          ))

        )}

      </div>

      <div className="task-footer">
        Keep working towards your goals!
      </div>

    </div>
  );
}

export default TaskDashboard;
