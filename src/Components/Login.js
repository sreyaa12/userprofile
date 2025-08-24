import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        const data = await response.json();
        alert("Login Success!");
        navigate(`/profile/${data.id}`);
      } else {
        alert("Invalid Credentials");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="container mt-5 shadow p-4" style={{ width: "30%" }}>
      <h3 className="text-center">Login</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" className="form-control mb-3" onChange={handleInput} />
        <input type="password" name="password" placeholder="Password" className="form-control mb-3" onChange={handleInput} />
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
      <p className="mt-3 text-center">
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;
