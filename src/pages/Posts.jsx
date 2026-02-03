import { useState } from "react";
import Navbar from "../components/Navbar";
import bgImage from "../assets/Image1.jpeg";

function Posts() {
  const [posts, setPosts] = useState([
    {
      author: "Rahul",
      text: "Got placed at Amazon 🎉",
      image: null,
      likes: 2,
      liked: false,
      comments: ["Congrats!", "Awesome 🔥"],
    },
    {
      author: "Anita",
      text: "Anyone hiring frontend devs?",
      image: null,
      likes: 1,
      liked: false,
      comments: [],
    },
  ]);

  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [commentText, setCommentText] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const addPost = () => {
    if (!text && !image) return;

    setPosts([
      {
        author: "You",
        text,
        image,
        likes: 0,
        liked: false,
        comments: [],
      },
      ...posts,
    ]);

    setText("");
    setImage(null);
  };

  const toggleLike = (index) => {
    const updated = [...posts];
    updated[index].liked = !updated[index].liked;
    updated[index].likes += updated[index].liked ? 1 : -1;
    setPosts(updated);
  };

  const deletePost = (index) => {
    setPosts(posts.filter((_, i) => i !== index));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditText(posts[index].text);
  };

  const saveEdit = (index) => {
    const updated = [...posts];
    updated[index].text = editText;
    setPosts(updated);
    setEditingIndex(null);
  };

  const addComment = (index) => {
    if (!commentText[index]) return;

    const updated = [...posts];
    updated[index].comments.push(commentText[index]);
    setPosts(updated);

    setCommentText({ ...commentText, [index]: "" });
  };

  return (
    <>
      <Navbar />

      {/* BACKGROUND */}
      <div
        style={{
          minHeight: "100vh",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          padding: "40px 0",
        }}
      >
        {/* CONTENT CARD */}
        <div style={styles.page}>
          <h2 style={styles.heading}>📝 Posts</h2>

          {/* CREATE POST */}
          <div style={styles.createCard}>
            <textarea
              placeholder="Start a post..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={styles.textarea}
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setImage(URL.createObjectURL(e.target.files[0]))
              }
            />

            {image && (
              <img src={image} alt="preview" style={styles.previewImg} />
            )}

            <button onClick={addPost} style={styles.postBtn}>
              Post
            </button>
          </div>

          {/* POSTS */}
          {posts.map((post, i) => (
            <div key={i} style={styles.postCard}>
              <div style={styles.postHeader}>
                <b>{post.author}</b>

                {post.author === "You" && (
                  <div>
                    <button
                      onClick={() => startEdit(i)}
                      style={styles.iconBtn}
                    >
                      ✏
                    </button>
                    <button
                      onClick={() => deletePost(i)}
                      style={styles.iconBtn}
                    >
                      🗑
                    </button>
                  </div>
                )}
              </div>

              {editingIndex === i ? (
                <>
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    style={styles.textarea}
                  />
                  <button
                    onClick={() => saveEdit(i)}
                    style={styles.saveBtn}
                  >
                    Save
                  </button>
                </>
              ) : (
                <p>{post.text}</p>
              )}

              {post.image && (
                <img src={post.image} alt="post" style={styles.postImg} />
              )}

              <div style={styles.actions}>
                <button onClick={() => toggleLike(i)}>
                  {post.liked ? "❤️ Unlike" : "🤍 Like"} ({post.likes})
                </button>
              </div>

              <div style={styles.comments}>
                {post.comments.map((c, idx) => (
                  <p key={idx} style={styles.comment}>
                    💬 {c}
                  </p>
                ))}

                <div style={styles.commentRow}>
                  <input
                    placeholder="Add a comment..."
                    value={commentText[i] || ""}
                    onChange={(e) =>
                      setCommentText({
                        ...commentText,
                        [i]: e.target.value,
                      })
                    }
                    style={styles.commentInput}
                  />
                  <button onClick={() => addComment(i)}>Send</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const styles = {
  page: {
    width: "60%",
    margin: "0 auto",
    background: "rgba(11, 8, 8, 0.92)",
    padding: "30px",
    borderRadius: "18px",
  },

  heading: {
    marginBottom: "20px",
  },

  createCard: {
    background: "rgba(11, 8, 8, 0.92)",
    padding: "16px",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },

  textarea: {
    width: "100%",
    minHeight: "70px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid rgba(11, 8, 8, 0.92)",
    marginBottom: "10px",
  },

  previewImg: {
    width: "100%",
    marginTop: "10px",
    borderRadius: "10px",
  },

  postBtn: {
    background: "#0a66c2",
    color: "white",
    padding: "10px 16px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  postCard: {
    background: "rgba(11, 8, 8, 0.92)",
    padding: "16px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },

  postHeader: {
    display: "flex",
    justifyContent: "space-between",
  },

  postImg: {
    width: "100%",
    marginTop: "10px",
    borderRadius: "10px",
  },

  actions: {
    marginTop: "10px",
  },

  comments: {
    marginTop: "12px",
  },

  comment: {
    background: "rgba(11, 8, 8, 0.92)",
    padding: "6px 10px",
    borderRadius: "8px",
    marginBottom: "6px",
  },

  commentRow: {
    display: "flex",
    gap: "6px",
  },

  commentInput: {
    flex: 1,
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid rgba(11, 8, 8, 0.92)",
  },

  iconBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    marginLeft: "6px",
  },

  saveBtn: {
    background: "#22c55e",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Posts;
