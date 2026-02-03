import { useState } from "react";
import Navbar from "../components/Navbar";

function Posts() {
  const [posts, setPosts] = useState([
    { author: "Rahul", text: "Got placed at Amazon 🎉" },
    { author: "Anita", text: "Anyone hiring frontend devs?" },
  ]);

  const [text, setText] = useState("");

  const addPost = () => {
    if (!text) return;
    setPosts([{ author: "You", text }, ...posts]);
    setText("");
  };

  return (
    <>
      <Navbar />
      <div style={{ width: "60%", margin: "40px auto" }}>
        <h2>📝 Posts</h2>

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input
            placeholder="Share something..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={addPost}>Post</button>
        </div>

        {posts.map((post, i) => (
          <div key={i} style={{ border: "1px solid #ddd", padding: "12px", marginBottom: "10px" }}>
            <b>{post.author}</b>
            <p>{post.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Posts;
