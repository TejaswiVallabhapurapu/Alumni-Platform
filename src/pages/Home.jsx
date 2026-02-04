import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/backgroundImage.jpeg";

function Home() {
  const navigate = useNavigate();

  const features = [
    { title: "Resume Upload", path: "/resume", icon: "📄" },
    { title: "Chats", path: "/chats", icon: "💬" },
    { title: "Referral System", path: "/referrals", icon: "🤝" },
    { title: "Events", path: "/events", icon: "🎉" },
    { title: "Announcements", path: "/announcements", icon: "📢" },
    { title: "Posts", path: "/posts", icon: "📝" },
    { title: "Jobs Board", path: "/jobs", icon: "💼" },
    { title: "Batch Alumni", path: "/batch-alumni", icon: "👥" },
  ];

  const [columns, setColumns] = useState(3);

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
          {/* CARDS GRID – FIRST VIEW */}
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
                style={styles.card}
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
    minHeight: "100vh",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
  },

  container: {
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
  },

  card: {
    background: "#97bcf1",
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
  },
};

export default Home;
