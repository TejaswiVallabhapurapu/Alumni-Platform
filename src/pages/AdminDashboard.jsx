import Navbar from "../components/Navbar";

function AdminDashboard() {
  const users = [
    { name: "Rahul", role: "Alumni", status: "Active" },
    { name: "Anita", role: "Student", status: "Active" },
    { name: "Rohit", role: "Alumni", status: "Blocked" },
  ];

  const announcements = [
    "New job postings added",
    "Alumni meetup on Sunday",
    "Referral system is live",
  ];

  return (
    <>
      <Navbar />
      <div style={container}>
        <h2>🛠️ Admin Dashboard</h2>

        {/* Stats */}
        <div style={statsGrid}>
          <div style={statCard}><h3>👥 Users</h3><p>120</p></div>
          <div style={statCard}><h3>💼 Jobs</h3><p>35</p></div>
          <div style={statCard}><h3>🤝 Referrals</h3><p>18</p></div>
          <div style={statCard}><h3>📢 Announcements</h3><p>6</p></div>
        </div>

        {/* Users Table */}
        <div style={section}>
          <h4>Manage Users</h4>
          <table style={table}>
            <thead>
              <tr>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Role</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i}>
                  <td style={tdStyle}>{u.name}</td>
                  <td style={tdStyle}>{u.role}</td>
                  <td style={tdStyle}>{u.status}</td>
                  <td style={tdStyle}>
                    {u.status === "Active" ? <button>Block</button> : <button>Unblock</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Announcements */}
        <div style={section}>
          <h4>Recent Announcements</h4>
          <div style={annGrid}>
            {announcements.map((a, i) => (
              <div key={i} style={annCard}>{a}</div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

const container = {
  width: "90%",
  margin: "30px auto",
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "16px",
  marginBottom: "30px",
};

const statCard = {
  background: "#051d1e",
  padding: "20px",
  borderRadius: "14px",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
};

const section = {
  background: "#201b1b",
  padding: "20px",
  borderRadius: "14px",
  marginBottom: "25px",
  boxShadow: "0 4px 10px rgba(237, 172, 172, 0.05)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const thStyle = {
  borderBottom: "2px solid #26c0ce",
  padding: "12px",
  textAlign: "left",
};

const tdStyle = {
  borderBottom: "1px solid #e09292",
  padding: "12px",
};

const annGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "12px",
};

const annCard = {
  border: "1px solid #21ded8",
  padding: "12px",
  borderRadius: "10px",
  background: "#23b6c3",
};

export default AdminDashboard;
