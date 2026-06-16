import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { getSavedPosts, unsavePost } from "../services/savedService";

function SavedPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSavedPosts();
  }, []);

  const fetchSavedPosts = async () => {
    try {
      setLoading(true);
      const response = await getSavedPosts();

      if (response.success) {
        const data = response.data;
        setPosts(Array.isArray(data) ? data : []);
      } else {
        setError(response.message || "Failed to fetch saved posts");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          "Failed to fetch saved posts"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (postId) => {
    if (!window.confirm("Remove this post from saved?")) {
      return;
    }

    try {
      const response = await unsavePost(postId);

      if (response.success) {
        setPosts(posts.filter((p) => p.id !== postId));
      } else {
        alert(response.message || "Unsave failed");
      }
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Unsave failed"
      );
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "20px" }}>
          <h1>Saved Posts</h1>
          <p>Loading...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Saved Posts</h1>

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

        {!error && posts.length === 0 && (
          <p>No saved posts yet.</p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
            marginTop: "20px",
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
                    fontSize: "12px",
                    color: "#888",
                  }}
                >
                  {post.createdAt
                    ? new Date(
                        post.createdAt
                      ).toLocaleDateString()
                    : "No date"}
                </span>

                <button
                  onClick={() => handleUnsave(post.id)}
                  style={{
                    padding: "6px 12px",
                    cursor: "pointer",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "12px",
                  }}
                >
                  Unsave
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default SavedPosts;
