import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getFeedPosts, searchFeedPosts } from "../services/postService";
import { savePost as savePostApi, unsavePost as unsavePostApi } from "../services/savedService";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [savingIds, setSavingIds] = useState(new Set());
  const [savedPostIds, setSavedPostIds] = useState(new Set());

  useEffect(() => { fetchFeed(); }, []);

  const fetchFeed = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getFeedPosts();
      if (response.success) {
        const data = response.data;
        const arr = Array.isArray(data) ? data : data?.posts || [];
        setPosts(arr);
      } else {
        setError(response.message || "Failed to fetch feed");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch feed");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) { fetchFeed(); return; }
    try {
      setSearching(true);
      setError("");
      const response = await searchFeedPosts(query);
      if (response.success) {
        const data = response.data;
        const arr = Array.isArray(data) ? data : data?.posts || [];
        setPosts(arr);
      } else {
        setError(response.message || "Search failed");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Search failed");
    } finally {
      setSearching(false);
    }
  };

  const handleSave = async (postId) => {
    setSavingIds((p) => new Set(p).add(postId));
    try {
      const response = await savePostApi(postId);
      if (response.success) setSavedPostIds((p) => new Set(p).add(postId));
    } catch (err) {
      alert(err?.response?.data?.message || "Save failed");
    } finally {
      setSavingIds((p) => { const n = new Set(p); n.delete(postId); return n; });
    }
  };

  const handleUnsave = async (postId) => {
    setSavingIds((p) => new Set(p).add(postId));
    try {
      const response = await unsavePostApi(postId);
      if (response.success) setSavedPostIds((p) => { const n = new Set(p); n.delete(postId); return n; });
    } catch (err) {
      alert(err?.response?.data?.message || "Unsave failed");
    } finally {
      setSavingIds((p) => { const n = new Set(p); n.delete(postId); return n; });
    }
  };

  return (
    <>
      <Navbar />
      <div className="container-wide">
        <h1 style={{ marginBottom: "20px" }}>Feed</h1>

        <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="form-group"
            style={{ flex: 1, marginBottom: 0 }}
          />
          <button type="submit" className="btn btn-primary" disabled={searching}>
            {searching ? "Searching..." : "Search"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={fetchFeed}>Refresh</button>
        </form>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Loading feed...</p>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
            <p style={{ fontSize: "40px", marginBottom: "12px" }}>📰</p>
            <p>No posts in the feed.</p>
          </div>
        ) : (
          <div className="grid">
            {posts.map((post) => {
              const saved = savedPostIds.has(post.id);
              return (
                <div key={post.id} className="post-card">
                  {post.imageUrl && <img src={post.imageUrl} alt={post.title} />}
                  <div className="body">
                    <h3>{post.title}</h3>
                    <p className="desc">
                      {post.description
                        ? post.description.slice(0, 100) + (post.description.length > 100 ? "..." : "")
                        : "No description"}
                    </p>
                    {post.author && <p className="author">by {post.author.name}</p>}
                    <div style={{ marginTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className={`badge badge-${post.visibility?.toLowerCase()}`}>{post.visibility}</span>
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : ""}
                      </span>
                    </div>
                    <div style={{ marginTop: "12px", display: "flex", justifyContent: "flex-end" }}>
                      {saved ? (
                        <button
                          className="btn btn-danger btn-sm"
                          disabled={savingIds.has(post.id)}
                          onClick={() => handleUnsave(post.id)}
                        >
                          {savingIds.has(post.id) ? "Unsaving..." : "Unsave"}
                        </button>
                      ) : (
                        <button
                          className="btn btn-success btn-sm"
                          disabled={savingIds.has(post.id)}
                          onClick={() => handleSave(post.id)}
                        >
                          {savingIds.has(post.id) ? "Saving..." : "Save"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default Feed;
