import { useEffect, useState } from "react";

function Signup() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setFormData({ name: "", email: "", password: "" });
    fetchUsers();
  };

  // Fetch users (GET)
  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5000/api/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Inline CSS style
  const styles = {
    page: {
      fontFamily: "Poppins, sans-serif",
      background: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
      minHeight: "100vh",
      padding: "40px 20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    formCard: {
      background: "white",
      padding: "30px 40px",
      borderRadius: "16px",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
      width: "100%",
      maxWidth: "400px",
      textAlign: "center",
      marginBottom: "40px",
      animation: "fadeIn 0.6s ease-in-out",
    },
    input: {
      width: "100%",
      padding: "12px",
      margin: "10px 0",
      borderRadius: "8px",
      border: "1px solid #ccc",
      outline: "none",
      fontSize: "15px",
    },
    button: {
      width: "100%",
      padding: "12px",
      marginTop: "10px",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      border: "none",
      color: "white",
      borderRadius: "8px",
      fontSize: "16px",
      cursor: "pointer",
      transition: "0.3s",
    },
    tableCard: {
      background: "white",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
      width: "100%",
      maxWidth: "600px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    th: {
      backgroundColor: "#667eea",
      color: "white",
      padding: "10px",
    },
    td: {
      padding: "10px",
      borderBottom: "1px solid #ddd",
      textAlign: "center",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.formCard}>
        <h2>✨ Create Account</h2>
        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button style={styles.button} type="submit">Sign Up 🚀</button>
        </form>
      </div>

      <div style={styles.tableCard}>
        <h3>👥 Registered Users</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i}>
                <td style={styles.td}>{u.name}</td>
                <td style={styles.td}>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Signup;
