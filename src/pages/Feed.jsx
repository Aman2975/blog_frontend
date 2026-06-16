import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  getFeedPosts,
  searchFeedPosts,
} from "../services/postService";
import { savePost as savePostApi, unsavePost as unsavePostApi } from "../services/savedService";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [savingIds, setSavingIds] = useState(new Set());
  const [savedPostIds, setSavedPostIds] = useState(new Set());

  useEffect(() => {
    fetchFeed();
  }, []);

  const fetchFeed = async () => {
    try {
      setLoading(true);
      setError("");

      const apiResponse = await getFeedPosts();

      if (apiResponse.success) {
        const data = apiResponse.data;
        const postsArray = Array.isArray(data)
          ? data
          : data?.posts || [];
        setPosts(postsArray);
      } else {
        setError(
          apiResponse.message || "Failed to fetch feed"
        );
      }
    } catch (error) {
      console.error("Feed fetch error:", error);
      setError(
        error?.response?.data?.message ||
          "Failed to fetch feed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      fetchFeed();
      return;
    }

    try {
      setSearching(true);
      setError("");

      const apiResponse = await searchFeedPosts(
        query
      );

      if (apiResponse.success) {
        const data = apiResponse.data;
        const postsArray = Array.isArray(data)
          ? data
          : data?.posts || [];
        setPosts(postsArray);
      } else {
        setError(
          apiResponse.message || "Search failed"
        );
      }
    } catch (error) {
      console.error("Search error:", error);
      setError(
        error?.response?.data?.message ||
          "Search failed"
      );
    } finally {
      setSearching(false);
    }
  };

  const handleSave = async (postId) => {
    setSavingIds((prev) => new Set(prev).add(postId));

    try {
      const response = await savePostApi(postId);

      if (response.success) {
        setSavedPostIds(
          (prev) => new Set(prev).add(postId)
        );
      } else {
        alert(response.message || "Save failed");
      }
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Save failed"
      );
    } finally {
      setSavingIds((prev) => {
        const next = new Set(prev);
        next.delete(postId);
        return next;
      });
    }
  };

  const handleUnsave = async (postId) => {
    setSavingIds((prev) => new Set(prev).add(postId));

    try {
      const response =
        await unsavePostApi(postId);

      if (response.success) {
        setSavedPostIds(
          (prev) => {
            const next = new Set(prev);
            next.delete(postId);
            return next;
          }
        );
      } else {
        alert(response.message || "Unsave failed");
      }
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Unsave failed"
      );
    } finally {
      setSavingIds((prev) => {
        const next = new Set(prev);
        next.delete(postId);
        return next;
      });
    }
  };

  const isSaved = (postId) => savedPostIds.has(postId);

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Feed</h1>

        <form
          onSubmit={handleSearch}
          style={{
            marginBottom: "20px",
            display: "flex",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              padding: "10px",
              fontSize: "16px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />

          <button
            type="submit"
            disabled={searching}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            {searching ? "Searching..." : "Search"}
          </button>

          <button
            type="button"
            onClick={fetchFeed}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            Refresh
          </button>
        </form>

        {loading && (
          <p style={{ fontSize: "18px" }}>
            Loading feed...
          </p>
        )}

        {error && (
          <p
            style={{
              color: "red",
              fontSize: "16px",
            }}
          >
            {error}
          </p>
        )}

        {!loading &&
          !error &&
          posts.length === 0 && (
            <p style={{ fontSize: "16px" }}>
              No posts in the feed yet.
            </p>
          )}

        {!loading &&
          posts.length > 0 && (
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

                  <p
                    style={{
                      color: "#555",
                    }}
                  >
                    {post.description
                      ? post.description.slice(0, 100) +
                        (post.description.length > 100
                          ? "..."
                          : "")
                      : "No description"}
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
                          post.visibility === "PUBLIC"
                            ? "#d4edda"
                            : post.visibility === "PRIVATE"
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
                      {post.createdAt
                        ? new Date(
                            post.createdAt
                          ).toLocaleDateString()
                        : "No date"}
                    </span>
                  </div>

                  <div
                    style={{
                      marginTop: "10px",
                      display: "flex",
                      justifyContent: "flex-end",
                    }}
                  >
                    {isSaved(post.id) ? (
                      <button
                        onClick={() =>
                          handleUnsave(post.id)
                        }
                        disabled={
                          savingIds.has(post.id)
                        }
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
                        {savingIds.has(post.id)
                          ? "Unsaving..."
                          : "Unsave"}
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          handleSave(post.id)
                        }
                        disabled={
                          savingIds.has(post.id)
                        }
                        style={{
                          padding: "6px 12px",
                          cursor: "pointer",
                          backgroundColor: "#28a745",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          fontSize: "12px",
                        }}
                      >
                        {savingIds.has(post.id)
                          ? "Saving..."
                          : "Save"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </>
  );
}

export default Feed;
