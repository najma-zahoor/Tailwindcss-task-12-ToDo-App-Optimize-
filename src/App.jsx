import { useState, useCallback } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = useCallback(() => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTask("");
  }, [task]);

  const deleteTask = useCallback((id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  }, []);

  const toggleComplete = useCallback((id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }, []);

  return (
    <div className="container">
      <div className="todo-card">
        <h1>Todo App Optimized</h1>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul className="task-list">
          {tasks.length > 0 ? (
            tasks.map((item) => (
              <li key={item.id} className="task-item">
                <span
                  className={
                    item.completed ? "completed task-text" : "task-text"
                  }
                >
                  {item.text}
                </span>

                <div className="actions">
                  <button
                    className="complete-btn"
                    onClick={() => toggleComplete(item.id)}
                  >
                    {item.completed ? "Undo" : "Complete"}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          ) : (
            <p className="empty">No tasks available.</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
