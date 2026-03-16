import React, { useState, useEffect, useCallback } from "react";
import { getTodos, saveTodos } from "../utils/localStorageDB";
import "./TodoList.css";

export default function TodoList({ selectedDate, onEntryChange }) {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedDate) return;
    setLoading(true);
    getTodos(selectedDate).then((data) => {
      setTodos(data || []);
      setLoading(false);
    });
  }, [selectedDate]);

  const persistTodos = useCallback(
    async (newTodos) => {
      await saveTodos(selectedDate, newTodos);
      onEntryChange();
    },
    [selectedDate, onEntryChange]
  );

  function addTodo(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const newTodo = { id: Date.now(), text: input.trim(), done: false };
    const updated = [...todos, newTodo];
    setTodos(updated);
    setInput("");
    persistTodos(updated);
  }

  function toggleTodo(id) {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    setTodos(updated);
    persistTodos(updated);
  }

  function deleteTodo(id) {
    const updated = todos.filter((t) => t.id !== id);
    setTodos(updated);
    persistTodos(updated);
  }

  const completedCount = todos.filter((t) => t.done).length;

  return (
    <div className="todo-container">
      <div className="todo-progress">
        <div className="todo-progress-text">
          {todos.length === 0
            ? "No tasks yet"
            : `${completedCount} of ${todos.length} done`}
        </div>
        {todos.length > 0 && (
          <div className="todo-progress-bar">
            <div
              className="todo-progress-fill"
              style={{ width: `${(completedCount / todos.length) * 100}%` }}
            />
          </div>
        )}
      </div>

      <form onSubmit={addTodo} className="todo-add-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task…"
          className="todo-input"
          aria-label="New task"
          id="todo-input"
        />
        <button type="submit" className="todo-add-btn" aria-label="Add task">
          +
        </button>
      </form>

      {loading ? (
        <div className="todo-loading">Loading…</div>
      ) : todos.length === 0 ? (
        <div className="todo-empty">
          <span>📋</span>
          <p>No tasks for this day. Add one above!</p>
        </div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.done ? "todo-done" : ""}`}
            >
              <button
                className="todo-check"
                onClick={() => toggleTodo(todo.id)}
                aria-label={todo.done ? "Mark incomplete" : "Mark complete"}
                aria-pressed={todo.done}
              >
                {todo.done ? "✓" : ""}
              </button>
              <span className="todo-text">{todo.text}</span>
              <button
                className="todo-delete"
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete task"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
