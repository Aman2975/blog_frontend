import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getPostById, updatePost } from "../services/postService";

function EditPost() {
  const { postId } = useParams();
  const [formData, setFormData] = useState({ title: "", description: "", visibility: "PUBLIC" });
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
        setFormData({ title: post.title, description: post.description, visibility: post.visibility });
      } else {
        setError(response.message || "Failed to fetch post");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch post");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError("");
      setMessage("");
      const response = await updatePost(postId, formData);
      if (response.success) {
        setMessage("Post updated");
      } else {
        setError(response.message || "Update failed");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container"><p>Loading...</p></div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container-wide">
        <h1 style={{ marginBottom: "20px" }}>Edit Post</h1>
        {error && <div className="alert alert-error">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <div className="card" style={{ maxWidth: "640px" }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Post ID</label>
              <input value={postId} disabled style={{ background: "#f8fafc" }} />
            </div>
            <div className="form-group">
              <label>Title</label>
              <input name="title" value={formData.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows={5} required />
            </div>
            <div className="form-group">
              <label>Visibility</label>
              <select name="visibility" value={formData.visibility} onChange={handleChange}>
                <option value="PUBLIC">Public</option>
                <option value="PRIVATE">Private</option>
                <option value="DRAFT">Draft</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Updating..." : "Update Post"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditPost;
