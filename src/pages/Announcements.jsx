import Navbar from "../components/Navbar";
import backgroundImage from "../assets/Image1.jpeg";

function Announcements() {
  const announcements = [
    "Campus recruitment drive on Feb 20",
    "Alumni meetup this Sunday",
    "New jobs posted in Jobs Board",
  ];

  return (
    <>
      <Navbar />
      <div
        style={{
          minHeight: "100vh",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "40px 20px",
          color: "#fff",
          fontFamily: "Segoe UI, sans-serif",
        }}
      >
        <h2 style={{ textAlign: "center", fontSize: "32px", marginBottom: "30px" }}>
          📢 Announcements
        </h2>

        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          {announcements.map((a, i) => (
            <div
              key={i}
              style={{
                borderRadius: "12px",
                padding: "18px 20px",
                backgroundColor: "rgba(0,0,0,0.5)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                fontSize: "18px",
              }}
            >
              {a}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Announcements;
