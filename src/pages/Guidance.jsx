import Navbar from "../components/Navbar";

function Guidance() {
  return (
    <>
      <Navbar />
      <div style={{ width: "60%", margin: "40px auto" }}>
        <h2>🧭 Guidance</h2>
        <p>Get career and academic guidance from alumni.</p>

        <div style={{ border: "1px solid #ddd", padding: "16px", borderRadius: "8px" }}>
          <p><b>Mentor:</b> Rahul (Google)</p>
          <p><b>Topic:</b> How to crack product-based companies</p>
          <button>Request Session</button>
        </div>
      </div>
    </>
  );
}

export default Guidance;
