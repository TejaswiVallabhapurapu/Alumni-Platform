import Navbar from "../components/Navbar";

function DummyPage({ title }) {
  return (
    <>
      <Navbar />
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>{title}</h1>
        <p>This feature is coming soon 🚧</p>
      </div>
    </>
  );
}

export default DummyPage;
