import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoServices";

function App() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(function () {
    loadTodos();
  }, []);

  async function loadTodos() {
    setLoading(true);
    setError("");

    try {
      const response = await getAllTodos();
      setTasks(response.data);
    } catch (error) {
      console.error("Error loading todos:", error);
      setError("Unable to load tasks. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  function handleInputChange(event) {
    setTaskInput(event.target.value);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedTask = taskInput.trim();

    if (trimmedTask === "") {
      setError("Task title cannot be empty.");
      return;
    }

    const newTodo = {
      title: trimmedTask,
      completed: false,
    };

    setSubmitting(true);
    setError("");

    try {
      const response = await createTodo(newTodo);

      setTasks(function (currentTasks) {
        return [...currentTasks, response.data];
      });

      setTaskInput("");
    } catch (error) {
      console.error("Error creating todo:", error);
      setError("Unable to add the task.");
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleTask(task) {
    const updatedTodo = {
      title: task.title,
      completed: !task.completed,
    };

    setError("");

    try {
      const response = await updateTodo(
        task.id,
        updatedTodo
      );

      setTasks(function (currentTasks) {
        return currentTasks.map(function (currentTask) {
          if (currentTask.id === task.id) {
            return response.data;
          }

          return currentTask;
        });
      });
    } catch (error) {
      console.error("Error updating todo:", error);
      setError("Unable to update the task.");
    }
  }

  async function removeTask(taskId) {
    setError("");

    try {
      await deleteTodo(taskId);

      setTasks(function (currentTasks) {
        return currentTasks.filter(function (task) {
          return task.id !== taskId;
        });
      });
    } catch (error) {
      console.error("Error deleting todo:", error);
      setError("Unable to delete the task.");
    }
  }

  return (
    <main className="app">
      <Header />

      <TodoForm
        taskInput={taskInput}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        submitting={submitting}
      />

      {error !== "" && (
        <p className="error-message">
          {error}
        </p>
      )}

      <TodoList
        tasks={tasks}
        loading={loading}
        onToggle={toggleTask}
        onDelete={removeTask}
      />
    </main>
  );
}

export default App;