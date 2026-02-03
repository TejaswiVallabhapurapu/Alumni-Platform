import { useState } from "react";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/Image1.jpeg"; // background image

function ResumeUpload() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (!file) return alert("Please select a file");
    alert("Resume uploaded (fake for now) 😄");
  };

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
          <h2 style={styles.title}>📄 Resume Upload</h2>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            style={styles.input}
          />
          <br />
          <button onClick={handleUpload} style={styles.button}>
            Upload
          </button>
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
    backgroundRepeat: "no-repeat",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    fontFamily: "Segoe UI, sans-serif",
  },

  container: {
    textAlign: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    padding: "50px 40px",
    borderRadius: "14px",
    maxWidth: "500px",
    width: "90%",
  },

  title: {
    fontSize: "32px",
    //marginBottom: "30px",
  },

  input: {
    padding: "14px 18px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    width: "100%",
    marginBottom: "20px",
  },

  button: {
    padding: "16px 0",
    fontSize: "18px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#38bdf8",
    color: "#000",
    cursor: "pointer",
    width: "100%",
    transition: "all 0.3s ease",
  },
};

export default ResumeUpload;
