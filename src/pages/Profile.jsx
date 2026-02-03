import Navbar from "../components/Navbar";

function Profile() {
  const user = {
    name: "Teja Swi",
    email: "teja@email.com",
    college: "ABC University",
    batch: "2022",
    company: "Not yet placed ",
  };

  return (
    <>
      <Navbar />
      <div style={{ width: "60%", margin: "40px auto" }}>
        <h2>👤 Alumni Profile</h2>

        <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "12px" }}>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>College:</b> {user.college}</p>
          <p><b>Batch:</b> {user.batch}</p>
          <p><b>Company:</b> {user.company}</p>

          <button>Edit Profile</button>
        </div>
      </div>
    </>
  );
}

export default Profile;
