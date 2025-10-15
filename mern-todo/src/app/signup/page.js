"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User registered:", formData);
    router.push("/");
  };

  return (
    <div style={{ maxWidth: 420, margin: "auto", paddingTop: 60 }}>
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>First Name</label>
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            style={{ display: "block", width: "100%", padding: 6 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Last Name</label>
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            style={{ display: "block", width: "100%", padding: 6 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            style={{ display: "block", width: "100%", padding: 6 }}
          >
            <option value="">Select</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ display: "block", width: "100%", padding: 6 }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            background: "#28a745",
            color: "#fff",
            padding: "10px 0",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Register
        </button>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <p>Already have an account?</p>
          <button
            type="button"
            onClick={() => router.push("/")}
            style={{
              background: "transparent",
              border: "1px solid #28a745",
              color: "#28a745",
              padding: "8px 16px",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Back to Login
          </button>
        </div>
      </form>
    </div>
  );
}
