import { useState } from "react";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/Image1.jpeg"; // same as Resume page

function ReferralSystem() {
  const [employees] = useState([
    { id: 1, name: "Ankit", company: "Google", role: "Frontend Developer" },
    { id: 2, name: "Rohit", company: "Google", role: "UI Engineer" },
    { id: 3, name: "Priya", company: "Amazon", role: "Backend Developer" },
    { id: 4, name: "Sneha", company: "Amazon", role: "Cloud Engineer" },
    { id: 5, name: "Aman", company: "Microsoft", role: "Software Engineer" },
  ]);

  const [referrals, setReferrals] = useState([]);
  const [searchCompany, setSearchCompany] = useState("");

  const askReferral = (person) => {
    setReferrals([
      {
        name: person.name,
        company: person.company,
        role: person.role,
        status: "Pending",
      },
      ...referrals,
    ]);
  };

  const filteredEmployees = employees.filter((e) =>
    e.company.toLowerCase().includes(searchCompany.toLowerCase())
  );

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
          <h2 style={styles.title}>🤝 Referral System</h2>

          {/* BIG SEARCH CARD */}
          <div style={styles.searchCard}>
            <h3 style={{ marginBottom: "16px" }}>Search by Company</h3>
            <input
              placeholder="Type company name (e.g. Google)"
              value={searchCompany}
              onChange={(e) => setSearchCompany(e.target.value)}
              style={styles.searchInput}
            />
          </div>

          {/* EMPLOYEE LIST */}
          {searchCompany && (
            <>
              <h3 style={styles.sectionTitle}>
                People working at {searchCompany}
              </h3>

              <div style={styles.grid}>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((person) => (
                    <div key={person.id} style={styles.card}>
                      <p><b>Name:</b> {person.name}</p>
                      <p><b>Company:</b> {person.company}</p>
                      <p><b>Role:</b> {person.role}</p>

                      <button
                        style={styles.button}
                        onClick={() => askReferral(person)}
                      >
                        Ask Referral
                      </button>
                    </div>
                  ))
                ) : (
                  <p>No employees found.</p>
                )}
              </div>
            </>
          )}

          {/* MY REQUESTS */}
          {referrals.length > 0 && (
            <>
              <h3 style={styles.sectionTitle}>My Referral Requests</h3>

              <div style={styles.grid}>
                {referrals.map((r, i) => (
                  <div key={i} style={styles.card}>
                    <p><b>Name:</b> {r.name}</p>
                    <p><b>Company:</b> {r.company}</p>
                    <p><b>Role:</b> {r.role}</p>
                    <p>
                      <b>Status:</b>{" "}
                      <span style={styles.status}>Pending</span>
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "#fff",
    padding: "40px 20px",
    fontFamily: "Segoe UI, sans-serif",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },

  title: {
    textAlign: "center",
    fontSize: "36px",
    marginBottom: "40px",
  },

  searchCard: {
    background: "rgba(0,0,0,0.6)",
    padding: "30px",
    borderRadius: "16px",
    marginBottom: "40px",
    textAlign: "center",
  },

  searchInput: {
    width: "100%",
    maxWidth: "500px",
    padding: "16px 18px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
  },

  sectionTitle: {
    fontSize: "24px",
    marginBottom: "20px",
    marginTop: "30px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "rgba(255,255,255,0.9)",
    color: "#000",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
  },

  button: {
    marginTop: "12px",
    padding: "12px",
    width: "100%",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    background: "#38bdf8",
    cursor: "pointer",
  },

  status: {
    color: "#f59e0b",
    fontWeight: "bold",
  },
};

export default ReferralSystem;
