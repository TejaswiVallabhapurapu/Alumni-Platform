import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import backgroundImage from "../assets/backgroundImage.jpeg";

function LandingPage() {
  const heroTexts = [
    "Connect with your Alumni",
    "Build Your Professional Network",
    "Discover Jobs & Opportunities",
  ];

  const [heroIndex, setHeroIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [hoverCTA, setHoverCTA] = useState(false);

  const [stats, setStats] = useState({
    alumni: 0,
    colleges: 0,
    jobs: 0,
    events: 0,
  });

  const [showStats, setShowStats] = useState(false);
  const statsRef = useRef(null);

  /* Hero text animation */
  useEffect(() => {
    const heroInterval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setHeroIndex((prev) => (prev + 1) % heroTexts.length);
        setFade(true);
      }, 500);
    }, 3000);

    return () => clearInterval(heroInterval);
  }, []);

  /* Stats count animation */
  useEffect(() => {
    if (!showStats) return;

    const target = { alumni: 500, colleges: 12, jobs: 80, events: 25 };
    const interval = setInterval(() => {
      setStats((prev) => ({
        alumni: prev.alumni < target.alumni ? prev.alumni + 10 : target.alumni,
        colleges:
          prev.colleges < target.colleges ? prev.colleges + 1 : target.colleges,
        jobs: prev.jobs < target.jobs ? prev.jobs + 2 : target.jobs,
        events:
          prev.events < target.events ? prev.events + 1 : target.events,
      }));
    }, 40);

    return () => clearInterval(interval);
  }, [showStats]);

  /* Fade-in on scroll */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>🎓 Alumni Connect</div>
        <div style={styles.navBtns}>
          <Link to="/login">
            <button style={styles.loginBtn}>Login</button>
          </Link>
          <Link to="/signup">
            <button style={styles.signupBtn}>Sign Up</button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.title}>Alumni Social Media Platform</h1>

        <h2
          style={{
            ...styles.animatedText,
            opacity: fade ? 1 : 0,
          }}
        >
          {heroTexts[heroIndex]}
        </h2>

        <p style={styles.subtitle}>
          Connect with alumni, explore opportunities, attend events, and grow
          your professional network.
        </p>

        <Link to="/login">
          <button
            style={{
              ...styles.ctaBtn,
              transform: hoverCTA ? "translateY(-4px)" : "translateY(0)",
              boxShadow: hoverCTA
                ? "0 10px 25px rgba(56,189,248,0.5)"
                : "none",
              backgroundColor: hoverCTA ? "#0ea5e9" : "#38bdf8",
            }}
            onMouseEnter={() => setHoverCTA(true)}
            onMouseLeave={() => setHoverCTA(false)}
          >
            Get Started
          </button>
        </Link>
      </section>

      {/* Stats */}
      <section
        ref={statsRef}
        style={{
          ...styles.stats,
          opacity: showStats ? 1 : 0,
          transform: showStats ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease",
        }}
      >
        <div style={styles.statBox}>
          <h3>{stats.alumni}+</h3>
          <span>Alumni</span>
        </div>
        <div style={styles.statBox}>
          <h3>{stats.colleges}+</h3>
          <span>Colleges</span>
        </div>
        <div style={styles.statBox}>
          <h3>{stats.jobs}+</h3>
          <span>Jobs</span>
        </div>
        <div style={styles.statBox}>
          <h3>{stats.events}+</h3>
          <span>Events</span>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div>
            <h3>Alumni Connect</h3>
            <p style={styles.footerText}>
              Bridging students and alumni through one platform.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <p style={styles.footerText}>About • Alumni • Events • Jobs</p>
          </div>
          <div>
            <h4>Support</h4>
            <p style={styles.footerText}>Contact • Privacy • Terms</p>
          </div>
        </div>

        <div style={styles.footerBottom}>
          © {new Date().getFullYear()} Alumni Connect. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "#ffffff",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Segoe UI, sans-serif",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 60px",
  },

  logo: { fontSize: "22px", fontWeight: "bold" },

  navBtns: { display: "flex", gap: "12px" },

  loginBtn: {
    background: "transparent",
    color: "#fff",
    border: "1px solid #fff",
    padding: "8px 18px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  signupBtn: {
    background: "#38bdf8",
    color: "#000",
    border: "none",
    padding: "8px 18px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  hero: {
    flex: 1.3,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "30px",
  },

  title: { fontSize: "44px", marginBottom: "12px" },

  animatedText: {
    fontSize: "22px",
    color: "#38bdf8",
    transition: "opacity 0.5s ease-in-out",
    marginBottom: "15px",
  },

  subtitle: {
    maxWidth: "650px",
    fontSize: "17px",
    color: "#e5e7eb",
    marginBottom: "30px",
    lineHeight: "1.6",
  },

  ctaBtn: {
    background: "#38bdf8",
    color: "#000",
    border: "none",
    padding: "14px 36px",
    fontSize: "17px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: "15px",
    background: "rgba(17,24,39,0.95)",
    padding: "30px 60px",
    textAlign: "center",
  },

  statBox: {
    background: "#1f2937",
    padding: "16px",
    borderRadius: "8px",
  },

  footer: {
    background: "#020617",
    padding: "30px 60px 20px",
  },

  footerContent: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
    marginBottom: "18px",
  },

  footerText: {
    fontSize: "14px",
    color: "#d1d5db",
    marginTop: "8px",
  },

  footerBottom: {
    textAlign: "center",
    fontSize: "13px",
    color: "#9ca3af",
    borderTop: "1px solid #374151",
    paddingTop: "12px",
  },
};

export default LandingPage;
