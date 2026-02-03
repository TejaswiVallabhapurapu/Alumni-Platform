import { useState } from "react";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/Image1.jpeg"; 

function Chats() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const send = () => {
    if (!text) return;
    setMessages([...messages, { text, sender: "me" }]);
    setText("");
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
          <h2 style={styles.title}>💬 Chats</h2>

          <div style={styles.chatBox}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  textAlign: "right",
                  margin: "8px 0",
                  display: "flex",
                  justifyContent: m.sender === "me" ? "flex-end" : "flex-start",
                }}
              >
                <span
                  style={{
                    background: "#4f46e5",
                    color: "white",
                    padding: "8px 12px",
                    borderRadius: "12px",
                    maxWidth: "70%",
                    wordWrap: "break-word",
                  }}
                >
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          <div style={styles.inputRow}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={styles.input}
              placeholder="Type your message..."
            />
            <button onClick={send} style={styles.button}>
              Send
            </button>
          </div>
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
    padding: "40px 20px",
  },

  container: {
    maxWidth: "600px",
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: "30px 25px",
    borderRadius: "14px",
  },

  title: {
    fontSize: "32px",
    textAlign: "center",
    marginBottom: "25px",
  },

  chatBox: {
    border: "1px solid #ccc",
    height: "300px",
    padding: "12px",
    borderRadius: "12px",
    overflowY: "auto",
    backgroundColor: "rgba(255,255,255,0.05)",
    marginBottom: "20px",
  },

  inputRow: {
    display: "flex",
    gap: "10px",
  },

  input: {
    flex: 1,
    padding: "12px 14px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },

  button: {
    padding: "12px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#38bdf8",
    color: "#000",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};

export default Chats;
