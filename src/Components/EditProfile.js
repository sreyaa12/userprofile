import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditProfile() {
  const { id } = useParams();
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/profile/${id}/`)
      .then((res) => res.json())
      .then((data) => setForm(data));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://127.0.0.1:8000/profile/${id}/`, form, {
        headers: { "Content-Type": "application/json" },
      });
      alert("Profile updated!");
      navigate(`/profile/${id}`);
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="container mt-5 shadow p-4" style={{ width: "30%" }}>
      <h3>Edit Profile</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={form.name || ""} className="form-control mb-3" onChange={handleChange} />
        <input type="email" name="email" value={form.email || ""} className="form-control mb-3" onChange={handleChange} />
        <input type="text" name="username" value={form.username || ""} className="form-control mb-3" onChange={handleChange} />
        <button type="submit" className="btn btn-primary w-100">Save</button>
      </form>
    </div>
  );
}

export default EditProfile;
