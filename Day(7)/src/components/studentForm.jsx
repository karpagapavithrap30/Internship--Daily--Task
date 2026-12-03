
import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

function StudentForm({ onStudentAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    role: ""
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.role) {
      alert("Please select a role");
      return;
    }

    const data = new FormData();

    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("age", formData.age);
    data.append("role", formData.role);

    if (image) {
      data.append("image", image);
    }

    try {
      setLoading(true);

      const response = await axios.post(API_URL, data);

      console.log("Student Added:", response.data);
      alert("Student added successfully!");

      setFormData({
        name: "",
        email: "",
        age: "",
        role: ""
      });

      setImage(null);

      const fileInput = document.getElementById("student-image");
      if (fileInput) {
        fileInput.value = "";
      }

      onStudentAdded?.();
    } catch (error) {
      console.error(
        "Add Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Failed to add student"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-container">
      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter student name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            name="age"
            placeholder="Enter age"
            min="1"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>
            Role <span className="required">*</span>
          </label>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="">Select Role</option>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="form-group">
          <label>Profile Image</label>
          <input
            id="student-image"
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImage(e.target.files?.[0] || null)
            }
          />
        </div>

        {image && (
          <p className="selected-image">
            Selected image: {image.name}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Student"}
        </button>
      </form>
    </section>
  );
}

export default StudentForm;
