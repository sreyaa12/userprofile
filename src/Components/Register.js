import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/register/", form, {
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 201) {
        alert("Registration successful");
        navigate("/");
      }
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5 shadow p-4" style={{ width: "30%" }}>
      <h3 className="text-center">Register</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" className="form-control mb-3" onChange={handleInput} />
        <input type="email" name="email" placeholder="Email" className="form-control mb-3" onChange={handleInput} />
        <input type="text" name="username" placeholder="Username" className="form-control mb-3" onChange={handleInput} />
        <input type="password" name="password" placeholder="Password" className="form-control mb-3" onChange={handleInput} />
        <button type="submit" className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
}

export default Register;
