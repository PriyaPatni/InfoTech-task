"use client";
import React, { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { uselogin } from "@/service/useLogin";
import { AppContext } from "@/service/helper/AppContext";

export default function LoginPage() {
  const { login } = uselogin();
  const router = useRouter();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const { store } = useContext(AppContext);
  const err = store?.login?.error;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(formData);
  };

  return (
    <div style={{ maxWidth: 420, margin: "auto", paddingTop: 60 }}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            style={{ display: "block", width: "100%", padding: 6 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ display: "block", width: "100%", padding: 6 }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            background: "#007bff",
            color: "#fff",
            padding: "10px 0",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Login
        </button>

        {err && (
          <p style={{ color: "red", textAlign: "center", marginTop: 10 }}>
            {err?.message}
          </p>
        )}

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <p>Don’t have an account?</p>
          <button
            type="button"
            onClick={() => router.push("/signup")}
            style={{
              background: "transparent",
              border: "1px solid #007bff",
              color: "#007bff",
              padding: "8px 16px",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
}
