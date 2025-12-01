import React, { useState, useEffect } from "react";
import "./App.css";

// The base URL for your Flask API
// Note: This matches the default Flask server address
const API_URL = "http://127.0.0.1:5000/api/todos";

function App() {
  // State to hold the list of tasks
  const [todos, setTodos] = useState([]);
  // State to hold the new task input text
  const [newTask, setNewTask] = useState("");

  // 1. Fetch Todos (runs once when the component mounts)
  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json()) // Parse the JSON response
      .then((data) => setTodos(data)) // Set the state with the received list
      .catch((error) => console.error("Error fetching data:", error));
  }, []); // Empty dependency array means this runs only once

  // 2. Handle Adding a New Todo
  const handleAddTask = async (e) => {
    e.preventDefault(); // Prevent default form submission and page refresh

    if (!newTask.trim()) return; // Don't submit empty tasks

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Send the new task as a JSON string to Flask
        body: JSON.stringify({ task: newTask }),
      });

      const newTodo = await response.json();

      // Update the state by appending the new task to the existing list
      setTodos([...todos, newTodo]);
      // Clear the input field
      setNewTask("");
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <div className="App">
      <h1>Flask + React To-Do List</h1>

      {/* Input Form for adding tasks */}
      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter new task..."
          required
        />
        <button type="submit">Add Task</button>
      </form>

      <hr />

      {/* Display the To-Do List */}
      <h2>Tasks</h2>
      <ul>
        {todos.map((todo) => (
          // Use the task ID as the unique key for the list item
          <li key={todo.id}>{todo.task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
