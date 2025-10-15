"use client";
import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppContext } from "@/service/helper/AppContext";
import { addTodo, deleteTodo, getTodos, updateTodo } from "@/service/apiEndpoint";
import { uselogin } from "@/service/useLogin";

export default function TodosPage() {
  const { logout } = uselogin();
const {store} = useContext(AppContext);
const {username,id} = store?.login || {};
  const router = useRouter();
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!(username && id)) {
      router.push("/login");
      return;
    }
    fetchTodos();
  }, [username, id]);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await getTodos(100);
      setTodos(res.data.todos || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await addTodo({ todo: title, completed: false, userId: id });
      setTodos((t) => [res.data, ...t]);
      setTitle("");
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComplete = async (t) => {
    try {
      const res = await updateTodo(t.id, { completed: !t.completed });
      setTodos((list) => list.map((i) => (i.id === t.id ? res.data : i)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (t) => {
    try {
      await deleteTodo(t.id);
      setTodos((list) => list.filter((i) => i.id !== t.id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>My Tasks</h1>
        <div>
          <span>{username}</span>
          <button
            style={{ marginLeft: 8 }}
            onClick={() => {
              logout();
              router.push("/login");
            }}
          >
            Logout
          </button>
        </div>
      </header>
      <section style={{ marginTop: 20 }}>
        <form onSubmit={handleAdd}>
          <input
            placeholder="New task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Create</button>
        </form>
      </section>

      <section style={{ marginTop: 20 }}>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {todos.map((t) => (
              <li key={t.id} style={{ display: "flex", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleComplete(t)}
                />
                <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>
                  {t.todo}
                </span>
                <button
                  style={{ marginLeft: "auto" }}
                  onClick={() => handleDelete(t)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
