import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/backgroundImage.jpeg"; // same as landing page

function Home() {
  const navigate = useNavigate();

  // features array without Admin Dashboard, Alumni Profile, and Guidance
  const features = [
    { title: "Resume Upload", path: "/resume", color: "#97bcf1", icon: "📄" },
    { title: "Chats", path: "/chats", color: "#97bcf1", icon: "💬" },
    { title: "Referral System", path: "/referrals", color: "#97bcf1", icon: "🤝" },
    { title: "Events", path: "/events", color: "#97bcf1", icon: "🎉" },
    { title: "Announcements", path: "/announcements", color: "#97bcf1", icon: "📢" },
    { title: "Posts", path: "/posts", color: "#97bcf1", icon: "📝" },
    { title: "Jobs Board", path: "/jobs", color: "#97bcf1", icon: "💼" },
  ];

  const [columns, setColumns] = useState(3);

  // responsive columns
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setColumns(1);
      else if (window.innerWidth < 1024) setColumns(2);
      else setColumns(3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <Navbar />

      <div
        style={{
          ...styles.page,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${backgroundImage})`,
        }}
      >
        <div style={styles.container}>
          <div style={styles.hero}>
            <h1>🎓 Alumni Platform</h1>
            <p>Explore features</p>
          </div>

          {/* GRID OF CARDS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${columns}, 1fr)`,
              gap: "25px",
              width: "100%",
            }}
          >
            {features.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate(item.path)}
                style={styles.card(item.color)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <div style={{ fontSize: "36px", marginBottom: "10px" }}>
                  {item.icon}
                </div>
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  page: {
    width: "100%",
    color: "#fff",
    minHeight: "100vh",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },

  container: {
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 20px",
  },

  hero: {
    textAlign: "center",
    marginBottom: "40px",
  },

  card: (color) => ({
    background: color,
    color: "#000",
    minHeight: "160px",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "18px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
  }),
};

export default Home;
