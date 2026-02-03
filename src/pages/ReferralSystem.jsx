import { useState } from "react";
import Navbar from "../components/Navbar";
import "./ReferralSystem.css";

function ReferralSystem() {
  const [referrals, setReferrals] = useState([
    { name: "Ankit", company: "Google", role: "Frontend Developer", status: "Pending" },
    { name: "Priya", company: "Amazon", role: "Backend Developer", status: "Approved" },
  ]);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");

  const submitReferral = () => {
    if (!name || !company || !role) {
      alert("Fill all fields");
      return;
    }

    setReferrals([{ name, company, role, status: "Pending" }, ...referrals]);
    setName("");
    setCompany("");
    setRole("");
  };

  return (
    <>
      <Navbar />

      <div className="referral-page">
        <h2 className="page-title">🤝 Referral System</h2>

        {/* Form Card */}
        <div className="form-card">
          <h4>Request a Referral</h4>

          <div className="form-grid">
            <input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              placeholder="Company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
            <input
              placeholder="Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>

          <button className="primary-btn" onClick={submitReferral}>
            Submit Request
          </button>
        </div>

        {/* Referral List */}
        <h4 className="section-title">My Referral Requests</h4>

        <div className="list-grid">
          {referrals.map((r, i) => (
            <div key={i} className="referral-card">
              <p><b>Name:</b> {r.name}</p>
              <p><b>Company:</b> {r.company}</p>
              <p><b>Role:</b> {r.role}</p>
              <p>
                <b>Status:</b>{" "}
                <span
                  className={
                    r.status === "Approved" ? "status approved" : "status pending"
                  }
                >
                  {r.status}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ReferralSystem;
