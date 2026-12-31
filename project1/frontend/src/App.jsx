
import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      email: "rahul@gmail.com",
      course: "Computer Science"
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@gmail.com",
      course: "Information Technology"
    },
    {
      id: 3,
      name: "Arjun Reddy",
      email: "arjun@gmail.com",
      course: "Electronics"
    }
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editingId) {
      setStudents(students.map(student =>
        student.id === editingId
          ? { ...student, ...form }
          : student
      ));
      setEditingId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        ...form
      };

      setStudents([...students, newStudent]);
    }

    setForm({ name: "", email: "", course: "" });
  }

  function handleEdit(student) {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course
    });

    setEditingId(student.id);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter(student => student.id !== id));
    }
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>StudentHub</h2>

        <nav>
          <a className="active">Dashboard</a>
          <a>Students</a>
          <a>Courses</a>
          <a>Settings</a>
        </nav>
      </aside>

      <main className="main">

        <header className="topbar">
          <div>
            <h1>Student Management</h1>
            <p>Manage your student records efficiently.</p>
          </div>

          <span className="admin">Admin</span>
        </header>

        <section className="stats">

          <div className="stat-card">
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>

          <div className="stat-card">
            <p>Available Courses</p>
            <h2>3</h2>
          </div>

          <div className="stat-card">
            <p>System Status</p>
            <h2 className="online">Active</h2>
          </div>

        </section>

        <section className="content">

          <div className="form-card">
            <h2>{editingId ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>

              <input
                name="name"
                placeholder="Student Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                name="course"
                placeholder="Course"
                value={form.course}
                onChange={handleChange}
                required
              />

              <button type="submit">
                {editingId ? "Update Student" : "Add Student"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel"
                  onClick={() => {
                    setEditingId(null);
                    setForm({ name: "", email: "", course: "" });
                  }}
                >
                  Cancel
                </button>
              )}

            </form>
          </div>

          <div className="table-card">

            <div className="table-header">
              <h2>Student Records</h2>

              <input
                className="search"
                placeholder="Search students..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Course</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.course}</td>
                      <td>
                        <button
                          className="edit"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="5">No students found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

        </section>

      </main>
    </div>
  );
}

export default App;
