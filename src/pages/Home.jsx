import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/backgroundImage.jpeg"; // same as landing page

function BatchAlumni() {
  // Mock batch alumni data
  const [alumni, setAlumni] = useState([
    {
      name: "Rahul Sharma",
      email: "rahul@email.com",
      college: "ABC University",
      batch: "2022",
      company: "Google",
      photo: "https://randomuser.me/api/portraits/men/11.jpg",
    },
    {
      name: "Anita Singh",
      email: "anita@email.com",
      college: "ABC University",
      batch: "2022",
      company: "Amazon",
      photo: "https://randomuser.me/api/portraits/women/21.jpg",
    },
    {
      name: "Rohit Verma",
      email: "rohit@email.com",
      college: "ABC University",
      batch: "2022",
      company: "Microsoft",
      photo: "https://randomuser.me/api/portraits/men/31.jpg",
    },
    {
      name: "Sneha Rao",
      email: "sneha@email.com",
      college: "ABC University",
      batch: "2022",
      company: "Facebook",
      photo: "https://randomuser.me/api/portraits/women/41.jpg",
    },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2); // Number of cards visible

  // Responsive number of cards
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev + visibleCount >= alumni.length ? 0 : prev + visibleCount
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [visibleCount, alumni.length]);

  // Get visible alumni for carousel
  const visibleAlumni = alumni.slice(
    currentIndex,
    currentIndex + visibleCount
  );

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + visibleCount >= alumni.length ? 0 : prev + visibleCount
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - visibleCount < 0 ? alumni.length - visibleCount : prev - visibleCount
    );
  };

  return (
    <>
      <Navbar />
      <div
        style={{
          ...styles.page,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${backgroundImage})`,
        }}
      >
        <div style={styles.container}>
          <h2 style={styles.title}>👥 Alumni of Your Batch</h2>

          <div style={styles.carouselContainer}>
            <button onClick={prevSlide} style={styles.arrowBtn}>⬅</button>

            <div style={styles.carouselRow}>
              {visibleAlumni.map((a, i) => (
                <div key={i} style={styles.card}>
                  <img
                    src={a.photo}
                    alt={a.name}
                    style={styles.photo}
                  />
                  <h3>{a.name}</h3>
                  <p><b>Email:</b> {a.email}</p>
                  <p><b>College:</b> {a.college}</p>
                  <p><b>Batch:</b> {a.batch}</p>
                  <p><b>Company:</b> {a.company}</p>
                </div>
              ))}
            </div>

            <button onClick={nextSlide} style={styles.arrowBtn}>➡</button>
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
    color: "#fff",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    fontFamily: "Segoe UI, sans-serif",
    padding: "40px 20px",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center",
  },

  title: {
    fontSize: "36px",
    marginBottom: "30px",
  },

  carouselContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px",
  },

  carouselRow: {
    display: "flex",
    gap: "20px",
    overflow: "hidden",
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "12px",
    padding: "20px",
    minWidth: "220px",
    maxWidth: "260px",
    textAlign: "center",
    transition: "transform 0.3s ease",
  },

  photo: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
    border: "2px solid #fff",
  },

  arrowBtn: {
    background: "#111827",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 14px",
    cursor: "pointer",
    fontSize: "18px",
    alignSelf: "center",
  },
};

export default BatchAlumni;
