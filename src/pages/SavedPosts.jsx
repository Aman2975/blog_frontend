import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { getSavedPosts, unsavePost } from "../services/savedService";

function SavedPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { fetchSavedPosts(); }, []);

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
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch saved posts");
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (postId) => {
    if (!window.confirm("Remove from saved?")) return;
    try {
      const response = await unsavePost(postId);
      if (response.success) {
        setPosts((p) => p.filter((x) => x.id !== postId));
      } else {
        alert(response.message || "Unsave failed");
      }
    } catch (err) {
      alert(err?.response?.data?.message || "Unsave failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container-wide">
        <h1 style={{ marginBottom: "20px" }}>Saved Posts</h1>
        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Loading...</p>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
            <p style={{ fontSize: "40px", marginBottom: "12px" }}>🔖</p>
            <p>No saved posts yet.</p>
            <Link to="/feed"><button className="btn btn-primary" style={{ marginTop: "16px" }}>Browse Feed</button></Link>
          </div>
        ) : (
          <div className="grid">
            {posts.map((post) => (
              <div key={post.id} className="post-card">
                {post.imageUrl && <img src={post.imageUrl} alt={post.title} />}
                <div className="body">
                  <h3>{post.title}</h3>
                  <p className="desc">
                    {post.description?.slice(0, 100)}
                    {post.description?.length > 100 ? "..." : ""}
                  </p>
                  <div style={{ marginTop: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : ""}
                    </span>
                    <button className="btn btn-danger btn-sm" onClick={() => handleUnsave(post.id)}>Unsave</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default SavedPosts;
