import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isAuth");
    navigate("/login");
  };

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#60a5fa" : "#e5e7eb",
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    // OUTER WRAPPER — full width, centers inner content
    <div style={styles.navWrap}>
      {/* INNER CONTAINER — same max width as pages */}
      <div style={styles.navInner}>
        <h3 style={styles.logo} onClick={() => navigate("/home")}>
          🎓 Alumni
        </h3>

        <div style={styles.links}>
          <NavLink to="/home" style={linkStyle}>Home</NavLink>
          <NavLink to="/profile" style={linkStyle}>Profile</NavLink>
          <NavLink to="/posts" style={linkStyle}>Posts</NavLink>
          <NavLink to="/jobs" style={linkStyle}>Jobs</NavLink>

          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  navWrap: {
    width: "100%",
    background: "#111827",
    display: "flex",
    justifyContent: "center",   // ⭐ centers navbar content
  },

  navInner: {
    width: "100%",
    maxWidth: "1200px",         // ⭐ keeps it in the middle like your pages
    padding: "12px 18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
  },

  logo: {
    cursor: "pointer",
    margin: 0,
  },

  links: {
    display: "flex",
    gap: "18px",
    alignItems: "center",
  },

  logoutBtn: {
    padding: "6px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#1f2933",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Navbar;
