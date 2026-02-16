// app/page.tsx
"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: string;
  text: string;
  createdAt: number;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  async function loadTodos() {
    const res = await fetch("/api/todos", { cache: "no-store" });
    const data = (await res.json()) as { todos: Todo[] };
    setTodos(data.todos);
  }

  useEffect(() => {
    loadTodos();
  }, []);

  async function addTodo() {
    const trimmed = text.trim();
    if (!trimmed) return;

    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed }),
    });

    setText("");
    loadTodos();
  }

  async function deleteTodo(id: string) {
    await fetch(`/api/todos?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    loadTodos();
  }

  return (
    <main style={{ maxWidth: 760, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 48, fontWeight: 800 }}>Full Stack To-Do</h1>

      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New todo..."
          style={{
            flex: 1,
            padding: 14,
            border: "2px solid #0B57D0",
            borderRadius: 12,
            outline: "none",
            fontSize: 16,
          }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: "12px 16px",
            borderRadius: 12,
            border: "1px solid #ccc",
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ marginTop: 20, paddingLeft: 0, listStyle: "none" }}>
        {todos.map((t) => (
          <li
            key={t.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 16,
              border: "1px solid #eee",
              borderRadius: 14,
              marginBottom: 12,
            }}
          >
            <span style={{ fontSize: 20 }}>{t.text}</span>
            <button
              onClick={() => deleteTodo(t.id)}
              style={{
                padding: "8px 12px",
                borderRadius: 12,
                border: "1px solid #ccc",
                cursor: "pointer",
                fontSize: 16,
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

