import Navbar from "../components/Navbar";
import backgroundImage from "../assets/Image1.jpeg";

function Profile() {
  const user = {
    name: "Teja Swi",
    email: "teja@email.com",
    college: "ABC University",
    batch: "2022",
    company: "Not yet placed",
  };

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
          👤  Profile
        </h2>

        <div
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            padding: "25px 20px",
            borderRadius: "12px",
            backgroundColor: "rgba(0,0,0,0.6)",
            boxShadow: "0 6px 16px rgba(0,0,0,0.4)",
            fontSize: "18px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>College:</b> {user.college}</p>
          <p><b>Batch:</b> {user.batch}</p>
          <p><b>Company:</b> {user.company}</p>

          <button
            style={{
              padding: "12px 20px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#38bdf8",
              color: "#000",
              cursor: "pointer",
              fontSize: "16px",
              marginTop: "10px",
              transition: "all 0.3s ease",
            }}
          >
            Edit Profile
          </button>
        </div>
      </div>
    </>
  );
}

export default Profile;
