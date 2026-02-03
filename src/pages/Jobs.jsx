import { useState } from "react";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/Image1.jpeg";

function Jobs() {
  const currentUser = "Teja (Alumni)"; // auto-fetched user (mock)

  const [view, setView] = useState("home");

  const [jobs, setJobs] = useState([
    {
      title: "Frontend Developer",
      company: "Google",
      deadline: "2026-03-15",
      createdBy: "Ankit (Alumni)",
    },
    {
      title: "Backend Developer",
      company: "Amazon",
      deadline: "2026-03-20",
      createdBy: "Priya (Alumni)",
    },
  ]);

  const [form, setForm] = useState({
    title: "",
    company: "",
    deadline: "",
  });

  const handleCreateJob = () => {
    if (!form.title || !form.company || !form.deadline) {
      alert("Please fill all fields");
      return;
    }

    const newJob = {
      ...form,
      createdBy: currentUser,
    };

    setJobs([newJob, ...jobs]);
    setForm({ title: "", company: "", deadline: "" });
    setView("view");
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          ...styles.page,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${backgroundImage})`,
        }}
      >
        <div style={styles.container}>
          <h2 style={styles.title}>💼 Jobs Board</h2>

          {/* HOME */}
          {view === "home" && (
            <div style={styles.optionGrid}>
              <div style={styles.optionCard} onClick={() => setView("view")}>
                👀 View Jobs
              </div>
              <div style={styles.optionCard} onClick={() => setView("create")}>
                ➕ Create Job
              </div>
            </div>
          )}

          {/* VIEW JOBS */}
          {view === "view" && (
            <>
              <button style={styles.backBtn} onClick={() => setView("home")}>
                ← Back
              </button>

              <div style={styles.grid}>
                {jobs.map((job, i) => (
                  <div key={i} style={styles.jobCard}>
                    <h3>{job.title}</h3>
                    <p><b>Company:</b> {job.company}</p>
                    <p><b>Deadline:</b> {job.deadline}</p>
                    <p><b>Posted by:</b> {job.createdBy}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* CREATE JOB */}
          {view === "create" && (
            <>
              <button style={styles.backBtn} onClick={() => setView("home")}>
                ← Back
              </button>

              <div style={styles.formCard}>
                <h3 style={{ marginBottom: "20px" }}>
                  Posting as: <span style={{ color: "#38bdf8" }}>{currentUser}</span>
                </h3>

                <input
                  placeholder="Job Title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  style={styles.input}
                />

                <input
                  placeholder="Company Name"
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                  style={styles.input}
                />

                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) =>
                    setForm({ ...form, deadline: e.target.value })
                  }
                  style={styles.input}
                />

                <button style={styles.createBtn} onClick={handleCreateJob}>
                  Post Job
                </button>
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
    padding: "40px 20px",
    color: "#fff",
    fontFamily: "Segoe UI, sans-serif",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    textAlign: "center",
  },

  title: {
    fontSize: "36px",
    marginBottom: "40px",
  },

  optionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "30px",
  },

  optionCard: {
    background: "rgba(255,255,255,0.9)",
    color: "#000",
    padding: "60px 20px",
    borderRadius: "20px",
    fontSize: "22px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  backBtn: {
    marginBottom: "20px",
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },

  jobCard: {
    background: "rgba(255,255,255,0.92)",
    color: "#000",
    padding: "22px",
    borderRadius: "18px",
    textAlign: "left",
  },

  formCard: {
    maxWidth: "420px",
    margin: "0 auto",
    background: "rgba(0,0,0,0.65)",
    padding: "30px",
    borderRadius: "20px",
  },

  input: {
    width: "100%",
    padding: "14px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    marginBottom: "14px",
  },

  createBtn: {
    width: "100%",
    padding: "14px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    background: "#38bdf8",
    cursor: "pointer",
  },
};

export default Jobs;