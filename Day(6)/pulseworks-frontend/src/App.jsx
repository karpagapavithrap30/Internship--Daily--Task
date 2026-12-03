
import { useState, useEffect } from "react";
import "./App.css";

// connect frontend to backend
const API_URL = "http://localhost:5000/api/users";

function App() {

  // Store form data
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    age: "",
    role: "student"
  });

  // Store all users
  const [users, setUsers] = useState([]);

  // Loading status
  const [loading, setLoading] = useState(false);

  // Error message
  const [error, setError] = useState("");

  // Fetch all users from backend(get)
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }
    // convert json to javascript object
      const data = await response.json();

      setUsers(Array.isArray(data) ? data : data.users || []);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load users when page opens
  useEffect(() => {
    fetchUsers();
  }, []);

  // Manage form data
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Create a new user
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age)
        })
      });

      if (!response.ok) {
        throw new Error("Failed to create user");
      }

      alert("User created successfully!");

      setFormData({
        fullName: "",
        email: "",
        age: "",
        role: "student"
      });

      fetchUsers();

    } catch (err) {
      alert(err.message);
    }
  };

  // Delete a user
  const handleDelete = async (id) => {

    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete user");
      }

      alert("User deleted successfully!");

      fetchUsers();

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="app-container">

      <h1>User Management System</h1>

      {/* Add New User Form */}
      <div className="form-container">

        <h2>Add New User</h2>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Age</label>
          <input
            type="number"
            name="age"
            placeholder="Enter age"
            value={formData.age}
            onChange={handleChange}
            required
            min="1"
          />

          <label>Role</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            readOnly
          />

          <button type="submit">Create User</button>

        </form>
      </div>

      {/* Display All Users */}
      <div className="users-container">

        <h2>All Users</h2>

        {loading && <p>Loading users...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && users.length === 0 && (
          <p>No users found.</p>
        )}

        {users.map((user) => (
          <div className="user-card" key={user._id || user.id}>

            <div>
              <h3>{user.fullName}</h3>
              <p>Email: {user.email}</p>
              <p>Age: {user.age}</p>
              <p>Role: {user.role}</p>
            </div>

            <button
              className="delete-btn"
              onClick={() => handleDelete(user._id || user.id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;
