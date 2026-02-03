import Navbar from "../components/Navbar";

function Jobs() {
  const jobs = [
    { title: "Frontend Developer", company: "Google" },
    { title: "Backend Developer", company: "Amazon" },
    { title: "Data Analyst", company: "Microsoft" },
  ];

  return (
    <>
      <Navbar />
      <div style={{ width: "70%", margin: "40px auto" }}>
        <h2>💼 Jobs Board</h2>
        {jobs.map((job, i) => (
          <div key={i} style={{ border: "1px solid #ddd", padding: "12px", marginBottom: "10px" }}>
            <h4>{job.title}</h4>
            <p>{job.company}</p>
            <button>Apply</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Jobs;
