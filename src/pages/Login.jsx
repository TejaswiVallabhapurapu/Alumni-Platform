import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import backgroundImage from "../assets/backgroundImage.jpeg"; // same as landing page

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("signupUser"));

    if (!savedUser) {
      alert("No user found. Please sign up first.");
      navigate("/signup");
      return;
    }

    if (email === savedUser.email && password === savedUser.password) {
      localStorage.setItem("isAuth", "true");
      alert("Login successful!");
      navigate("/home");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Login</h2>

        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        {/* Link to Signup */}
        <p style={styles.signupText}>
          Don't have an account?{" "}
          <Link to="/signup" style={styles.signupLink}>
            Sign up here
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

  input: {
    width: "100%",
    padding: "14px 18px",
    margin: "10px 0",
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

  signupText: {
    marginTop: "18px",
    color: "#e5e7eb",
    fontSize: "16px",
  },

  signupLink: {
    color: "#38bdf8",
    textDecoration: "underline",
    cursor: "pointer",
  },
};

export default Login;
