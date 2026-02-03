import Navbar from "../components/Navbar";

function Announcements() {
  const announcements = [
    "Campus recruitment drive on Feb 20",
    "Alumni meetup this Sunday",
    "New jobs posted in Jobs Board",
  ];

  return (
    <>
      <Navbar />
      <div style={{ width: "60%", margin: "40px auto" }}>
        <h2>📢 Announcements</h2>

        {announcements.map((a, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ddd",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            {a}
          </div>
        ))}
      </div>
    </>
  );
}

export default Announcements;
