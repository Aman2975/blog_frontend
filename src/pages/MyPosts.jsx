import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getMyPosts, deletePost } from "../services/postService";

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
        setPosts(Array.isArray(response.data) ? response.data : []);
      } else {
        setError(response.message || "Failed to fetch posts");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      const response = await deletePost(postId);
      if (response.success) {
        setPosts((p) => p.filter((x) => x.id !== postId));
      } else {
        alert(response.message || "Delete failed");
      }
    } catch (err) {
      alert(err?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container-wide">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h1>My Posts</h1>
          <Link to="/create-post"><button className="btn btn-primary">New Post</button></Link>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Loading...</p>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
            <p style={{ fontSize: "40px", marginBottom: "12px" }}>📝</p>
            <p>You haven't created any posts yet.</p>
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
                  <div style={{ marginTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className={`badge badge-${post.visibility?.toLowerCase()}`}>{post.visibility}</span>
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : ""}
                    </span>
                  </div>
                  <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
                    <Link to={`/edit-post/${post.id}`} style={{ flex: 1 }}>
                      <button className="btn btn-ghost btn-sm btn-block">Edit</button>
                    </Link>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(post.id)}>Delete</button>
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

export default MyPosts;
