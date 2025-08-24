import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/profile/${id}/`)
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch(() => alert("Failed to fetch user"));
  }, [id]);

  return (
    <div className="container mt-5 p-4 shadow" style={{ width: "40%" }}>
      <h3>User Profile</h3>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Username:</b> {user.username}</p>
      <Link to={`/edit-profile/${id}`} className="btn btn-warning me-2">Edit Profile</Link>
      <button className="btn btn-danger" onClick={() => navigate("/")}>Logout</button>
    </div>
  );
}

export default Profile;
