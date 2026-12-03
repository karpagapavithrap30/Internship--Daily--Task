
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

function StudentList({ refreshKey, onStudentUpdated }) {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [editData, setEditData] = useState({
    name: "",
    email: "",
    age: "",
    role: ""
  });

  const [editImage, setEditImage] = useState(null);

  // GET: Fetch all students
  const fetchStudents = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API_URL);
      const result = response.data;

      const studentData = Array.isArray(result)
        ? result
        : Array.isArray(result.users)
        ? result.users
        : Array.isArray(result.data)
        ? result.data
        : [];

      setStudents(studentData);
    } catch (error) {
      console.error(
        "Fetch Error:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [refreshKey]);

  // Start editing
  const handleEditClick = (student) => {
    setEditingId(student._id);

    setEditData({
      name: student.name || "",
      email: student.email || "",
      age: student.age ?? "",
      role: student.role || ""
    });

    setEditImage(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // PUT: Update student
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editData.role) {
      alert("Please select a role");
      return;
    }

    try {
      const data = new FormData();

      data.append("name", editData.name);
      data.append("email", editData.email);
      data.append("age", editData.age);
      data.append("role", editData.role);

      if (editImage) {
        data.append("image", editImage);
      }

      const response = await axios.put(
        `${API_URL}/${editingId}`,
        data
      );

      console.log("Student Updated:", response.data);
      alert("Student updated successfully!");

      setEditingId(null);
      setEditImage(null);

      await fetchStudents();
      onStudentUpdated?.();
    } catch (error) {
      console.error(
        "Update Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Failed to update student"
      );
    }
  };

  // DELETE: Remove student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.delete(
        `${API_URL}/${id}`,
        {
          data: {
            role: "admin"
          }
        }
      );

      console.log("Student Deleted:", response.data);
      alert("Student deleted successfully!");

      await fetchStudents();
      onStudentUpdated?.();
    } catch (error) {
      console.error(
        "Delete Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Failed to delete student"
      );
    }
  };

  // Search by name or email
  const filteredStudents = students.filter((student) => {
    const name = student.name || "";
    const email = student.email || "";
    const searchText = search.toLowerCase();

    return (
      name.toLowerCase().includes(searchText) ||
      email.toLowerCase().includes(searchText)
    );
  });

  // Read image URL
  const getImageUrl = (student) => {
    return (
      student.imageUrl ||
      student.image ||
      student.profileImage ||
      student.avatar ||
      ""
    );
  };

  return (
    <section className="student-list-container">
      <div className="list-header">
        <div>
          <h2>All Students</h2>
          <p>Total Students: {students.length}</p>
        </div>

        <button
          type="button"
          className="refresh-button"
          onClick={fetchStudents}
        >
          Refresh
        </button>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p className="message">Loading students...</p>
      ) : filteredStudents.length === 0 ? (
        <p className="message">No students found.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student._id}>
                  <td>
                    {getImageUrl(student) ? (
                      <img
                        className="profile-image"
                        src={getImageUrl(student)}
                        alt={student.name || "Student"}
                      />
                    ) : (
                      <div className="image-placeholder">
                        {student.name?.charAt(0)?.toUpperCase() || "?"}
                      </div>
                    )}
                  </td>

                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>

                  <td>
                    <span className="role-badge">
                      {student.role}
                    </span>
                  </td>

                  <td className="action-buttons">
                    <button
                      type="button"
                      className="edit-button"
                      onClick={() => handleEditClick(student)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => handleDelete(student._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editingId && (
        <div className="edit-form-container">
          <h2>Edit Student</h2>

          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={editData.email}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                name="age"
                min="1"
                value={editData.age}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>
                Role <span className="required">*</span>
              </label>

              <select
                name="role"
                value={editData.role}
                onChange={handleEditChange}
                required
              >
                <option value="">Select Role</option>
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-group">
              <label>Change Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setEditImage(e.target.files?.[0] || null)
                }
              />
            </div>

            <div className="edit-actions">
              <button type="submit" className="update-button">
                Update Student
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={() => {
                  setEditingId(null);
                  setEditImage(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default StudentList;
