
import { useEffect, useState } from "react";

import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "./services/taskService";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks when the application loads
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError("");
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
      setError("Unable to load tasks. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Create a new task
  const handleAddTask = async (task) => {
    try {
      const newTask = await createTask(task);

      setTasks((previousTasks) => [
        newTask,
        ...previousTasks
      ]);
    } catch (err) {
      console.error("Failed to create task:", err);
      alert("Could not create task");
    }
  };

  // Update an existing task
  const handleUpdateTask = async (id, updatedTask) => {
    try {
      const savedTask = await updateTask(id, updatedTask);

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id ? savedTask : task
        )
      );
    } catch (err) {
      console.error("Failed to update task:", err);
      alert("Could not update task");
    }
  };

  // Delete a task
  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      );
    } catch (err) {
      console.error("Failed to delete task:", err);
      alert("Could not delete task");
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <Dashboard tasks={tasks} />

        <TaskForm onAddTask={handleAddTask} />

        {loading ? (
          <p className="message">Loading tasks...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : (
          <TaskList
            tasks={tasks}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
          />
        )}
      </main>
    </div>
  );
}

export default App;
