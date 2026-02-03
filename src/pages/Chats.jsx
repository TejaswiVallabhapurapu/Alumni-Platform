import { useState } from "react";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/Image1.jpeg";

function Chats() {
  const user =
    JSON.parse(localStorage.getItem("signupUser")) || {
      name: "You",
      department: "CSE",
      batch: "2022",
    };

  const [activeTab, setActiveTab] = useState("branch");

  return (
    <>
      <Navbar />

      <div
        style={{
          ...styles.page,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url(${backgroundImage})`,
        }}
      >
        <div style={styles.container}>
          <h2 style={styles.title}>💬 Chats</h2>

          {/* Tabs */}
          <div style={styles.tabs}>
            <button
              style={activeTab === "branch" ? styles.activeTab : styles.tab}
              onClick={() => setActiveTab("branch")}
            >
              🏫 {user.department} - {user.batch}
            </button>

            <button
              style={activeTab === "direct" ? styles.activeTab : styles.tab}
              onClick={() => setActiveTab("direct")}
            >
              👤 Direct Chats
            </button>
          </div>

          {activeTab === "branch" ? (
            <BranchChat user={user} />
          ) : (
            <DirectChat user={user} />
          )}
        </div>
      </div>
    </>
  );
}

/* ---------------- BRANCH CHAT ---------------- */

function BranchChat({ user }) {
  const [messages, setMessages] = useState([
    { sender: "Admin", text: "Welcome to your branch group 🎉" },
  ]);
  const [text, setText] = useState("");

  const send = () => {
    if (!text) return;
    setMessages([...messages, { sender: user.name, text }]);
    setText("");
  };

  return (
    <>
      <h3 style={{ marginBottom: "10px" }}>
        🏫 {user.department} - {user.batch} Group
      </h3>

      <div style={styles.chatBox}>
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: "8px" }}>
            <b>{m.sender}:</b> {m.text}
          </div>
        ))}
      </div>

      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Message your batch..."
        />
        <button style={styles.button} onClick={send}>
          Send
        </button>
      </div>
    </>
  );
}

/* ---------------- DIRECT CHAT ---------------- */

function DirectChat({ user }) {
  const users = [
    {
      id: 1,
      name: "Ankit",
      company: "Google",
      online: true,
      posts: ["Hiring Frontend Devs"],
      unread: 2,
    },
    {
      id: 2,
      name: "Priya",
      company: "Amazon",
      online: false,
      posts: ["Backend roles open"],
      unread: 0,
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState({});
  const [text, setText] = useState("");

  const send = () => {
    if (!text || !selectedUser) return;

    const key = selectedUser.name;
    setMessages({
      ...messages,
      [key]: [...(messages[key] || []), { sender: user.name, text }],
    });
    setText("");
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.directLayout}>
      {/* User List */}
      <div style={styles.userList}>
        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />

        {filteredUsers.map((u) => (
          <div
            key={u.id}
            style={styles.userItem}
            onClick={() => setSelectedUser(u)}
          >
            <span>{u.online ? "🟢" : "⚪"} {u.name}</span>
            {u.unread > 0 && <span style={styles.badge}>{u.unread}</span>}
          </div>
        ))}
      </div>

      {/* Chat Section */}
      <div style={styles.chatSection}>
        {selectedUser ? (
          <>
            <h4>
              {selectedUser.name} • {selectedUser.company}
            </h4>

            <div style={styles.chatBox}>
              {(messages[selectedUser.name] || []).map((m, i) => (
                <div
                  key={i}
                  style={{
                    textAlign: m.sender === user.name ? "right" : "left",
                    marginBottom: "6px",
                  }}
                >
                  <span style={styles.message}>{m.text}</span>
                </div>
              ))}
            </div>

            <div style={styles.inputRow}>
              <input
                style={styles.input}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message..."
              />
              <button style={styles.button} onClick={send}>
                Send
              </button>
            </div>
          </>
        ) : (
          <p>Select a user to start chatting</p>
        )}
      </div>

      {/* Profile Panel */}
      {selectedUser && (
        <div style={styles.profile}>
          <h4>👤 Profile</h4>
          <p><b>Name:</b> {selectedUser.name}</p>
          <p><b>Company:</b> {selectedUser.company}</p>

          <h5>📌 Posts</h5>
          {selectedUser.posts.map((p, i) => (
            <div key={i} style={styles.post}>
              {p}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px",
    color: "#fff",
  },
  container: {
    width: "100%",
    maxWidth: "1100px",
    background: "rgba(0,0,0,0.6)",
    padding: "25px",
    borderRadius: "16px",
  },
  title: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "20px",
  },
  tabs: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  tab: {
    flex: 1,
    padding: "10px",
    background: "#374151",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  activeTab: {
    flex: 1,
    padding: "10px",
    background: "#38bdf8",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  chatBox: {
    height: "300px",
    overflowY: "auto",
    padding: "12px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.1)",
    marginBottom: "10px",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "none",
  },
  button: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    background: "#38bdf8",
    cursor: "pointer",
  },
  directLayout: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1fr",
    gap: "15px",
  },
  userList: {
    background: "rgba(0,0,0,0.4)",
    padding: "10px",
    borderRadius: "10px",
  },
  search: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "none",
  },
  userItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px",
    cursor: "pointer",
    borderBottom: "1px solid #555",
  },
  badge: {
    background: "red",
    borderRadius: "50%",
    padding: "2px 8px",
    fontSize: "12px",
  },
  chatSection: {
    background: "rgba(0,0,0,0.4)",
    padding: "10px",
    borderRadius: "10px",
  },
  message: {
    background: "#4f46e5",
    padding: "6px 10px",
    borderRadius: "10px",
    display: "inline-block",
  },
  profile: {
    background: "rgba(0,0,0,0.4)",
    padding: "10px",
    borderRadius: "10px",
  },
  post: {
    background: "#111827",
    padding: "6px",
    marginTop: "6px",
    borderRadius: "6px",
  },
};

export default Chats;
