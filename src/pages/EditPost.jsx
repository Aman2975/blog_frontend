import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  getPostById,
  updatePost,
} from "../services/postService";

function EditPost() {
  const { postId } = useParams();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    visibility: "PUBLIC",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await getPostById(postId);

      if (response.success) {
        const post = response.data;
        setFormData({
          title: post.title,
          description: post.description,
          visibility: post.visibility,
        });
      } else {
        setError(response.message || "Failed to fetch post");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          "Failed to fetch post"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await updatePost(
        postId,
        formData
      );

      if (response.success) {
        setMessage("Post updated successfully");
      } else {
        setError(response.message || "Update failed");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          "Update failed"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "20px" }}>
          <h1>Edit Post</h1>
          <p>Loading...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
        <h1>Edit Post</h1>

        {error && (
          <p style={{ color: "red", marginBottom: "10px" }}>
            {error}
          </p>
        )}

        {message && (
          <p style={{ color: "green", marginBottom: "10px" }}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
              }}
            >
              Post ID:
            </label>
            <input
              type="text"
              value={postId}
              disabled
              style={{
                width: "100%",
                padding: "8px",
                boxSizing: "border-box",
                backgroundColor: "#f0f0f0",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
              }}
            >
              Title:
            </label>
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={formData.title}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "8px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
              }}
            >
              Description:
            </label>
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="5"
              style={{
                width: "100%",
                padding: "8px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
              }}
            >
              Visibility:
            </label>
            <select
              name="visibility"
              value={formData.visibility}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",
                boxSizing: "border-box",
              }}
            >
              <option value="PUBLIC">PUBLIC</option>
              <option value="PRIVATE">PRIVATE</option>
              <option value="DRAFT">DRAFT</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            {saving ? "Updating..." : "Update Post"}
          </button>
        </form>
      </div>
    </>
  );
}

export default EditPost;
