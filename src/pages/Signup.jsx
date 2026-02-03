import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import backgroundImage from "../assets/backgroundImage.jpeg"; // same as landing page

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    batch: "",
    degree: "",
    status: "current", // "current" or "passed"
    company: "",
    role: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save user in localStorage (demo purpose)
    localStorage.setItem("signupUser", JSON.stringify(formData));

    alert("Signup successful! Please login.");

    // Redirect to login page
    navigate("/login");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Alumni Signup</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="text"
            name="degree"
            placeholder="Degree (e.g. B.A. Economics)"
            value={formData.degree}
            onChange={handleChange}
            style={styles.input}
          />

          {/* Radio buttons for status */}
          <div style={styles.radioGroup}>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                name="status"
                value="current"
                checked={formData.status === "current"}
                onChange={handleChange}
              />
              Currently Studying
            </label>

            <label style={styles.radioLabel}>
              <input
                type="radio"
                name="status"
                value="passed"
                checked={formData.status === "passed"}
                onChange={handleChange}
              />
              Passed Out
            </label>
          </div>

          {/* Show batch, company, and role only if "Passed Out" */}
          {formData.status === "passed" && (
            <>
              <input
                type="text"
                name="batch"
                placeholder="Batch (e.g. 2013)"
                value={formData.batch}
                onChange={handleChange}
                style={styles.input}
              />
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                style={styles.input}
              />
              <input
                type="text"
                name="role"
                placeholder="Role in Company"
                value={formData.role}
                onChange={handleChange}
                style={styles.input}
              />
            </>
          )}

          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>

        {/* Link to Login */}
        <p style={styles.loginText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.loginLink}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, sans-serif",
    backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },

  container: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    padding: "50px 40px",
    borderRadius: "14px",
    textAlign: "center",
    maxWidth: "400px",
    width: "90%",
  },

  title: {
    fontSize: "32px",
    color: "#ffffff",
    marginBottom: "30px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  input: {
    width: "100%",
    padding: "14px 18px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "16px 0",
    fontSize: "18px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#38bdf8",
    color: "#000",
    cursor: "pointer",
    marginTop: "10px",
    transition: "all 0.3s ease",
  },

  loginText: {
    marginTop: "18px",
    color: "#e5e7eb",
    fontSize: "16px",
  },

  loginLink: {
    color: "#38bdf8",
    textDecoration: "underline",
    cursor: "pointer",
  },

  radioGroup: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "10px",
    marginBottom: "10px",
  },

  radioLabel: {
    color: "#ffffff",
    fontSize: "16px",
  },
};

export default Signup;
