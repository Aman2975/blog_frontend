import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import {
  getMyPosts,
  deletePost,
} from "../services/postService";

function MyPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      setLoading(true);
      const response = await getMyPosts();

      if (response.success) {
        setPosts(response.data || []);
      } else {
        setError(response.message || "Failed to fetch posts");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          "Failed to fetch posts"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      const response = await deletePost(postId);

      if (response.success) {
        setPosts(posts.filter((p) => p.id !== postId));
      } else {
        alert(response.message || "Delete failed");
      }
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "20px" }}>
          <h1>My Posts</h1>
          <p>Loading...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h1>My Posts</h1>

          <Link to="/create-post">
            <button
              style={{
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              Create New Post
            </button>
          </Link>
        </div>

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

        {!error && posts.length === 0 && (
          <p>You haven't created any posts yet.</p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
              }}
            >
              {post.imageUrl && (
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "4px",
                    marginBottom: "10px",
                  }}
                />
              )}

              <h3>{post.title}</h3>

              <p style={{ color: "#555" }}>
                {post.description?.slice(0, 100)}
                {post.description?.length > 100
                  ? "..."
                  : ""}
              </p>

              {post.author && (
                <p
                  style={{
                    fontSize: "13px",
                    color: "#666",
                    margin: "5px 0",
                  }}
                >
                  by {post.author.name}
                </p>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "10px",
                }}
              >
                <span
                  style={{
                    padding: "4px 8px",
                    borderRadius: "4px",
                    background:
                      post.visibility ===
                      "PUBLIC"
                        ? "#d4edda"
                        : post.visibility ===
                          "PRIVATE"
                        ? "#f8d7da"
                        : "#fff3cd",
                    fontSize: "12px",
                  }}
                >
                  {post.visibility}
                </span>

                <span
                  style={{
                    fontSize: "12px",
                    color: "#888",
                  }}
                >
                  {new Date(
                    post.createdAt
                  ).toLocaleDateString()}
                </span>
              </div>

              <div
                style={{
                  marginTop: "15px",
                  display: "flex",
                  gap: "10px",
                }}
              >
                <Link to={`/edit-post/${post.id}`}>
                  <button
                    style={{
                      padding: "8px 15px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                </Link>

                <button
                  onClick={() => handleDelete(post.id)}
                  style={{
                    padding: "8px 15px",
                    cursor: "pointer",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default MyPosts;
