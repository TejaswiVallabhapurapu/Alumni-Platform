import Navbar from "../components/Navbar";

function Events() {
  const events = [
    { title: "Alumni Meetup", date: "2026-02-10" },
    { title: "Web Dev Workshop", date: "2026-02-18" },
  ];

  return (
    <>
      <Navbar />
      <div style={{ width: "60%", margin: "40px auto" }}>
        <h2>📅 Events</h2>

        {events.map((e, i) => (
          <div key={i} style={{ border: "1px solid #ddd", padding: "12px", marginBottom: "10px" }}>
            <h4>{e.title}</h4>
            <p>{e.date}</p>
            <button>Register</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Events;
