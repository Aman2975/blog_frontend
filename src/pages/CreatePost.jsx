import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { createPost } from "../services/postService";

function CreatePost() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: "", description: "", visibility: "PUBLIC", image: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData((p) => ({ ...p, image: e.target.files[0] }));
      return;
    }
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      setMessage("");
      const payload = new FormData();
      payload.append("title", formData.title);
      payload.append("description", formData.description);
      payload.append("visibiltiy", formData.visibility);
      if (formData.image) payload.append("image", formData.image);

      const response = await createPost(payload);
      if (response.success) {
        setMessage("Post created!");
        setFormData({ title: "", description: "", visibility: "PUBLIC", image: null });
        setTimeout(() => navigate("/my-posts"), 1200);
      } else {
        setError(response.message || "Create failed");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Create failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container-wide">
        <h1 style={{ marginBottom: "20px" }}>Create Post</h1>
        <div className="card" style={{ maxWidth: "640px" }}>
          {error && <div className="alert alert-error">{error}</div>}
          {message && <div className="alert alert-success">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required />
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
            <div className="form-group">
              <label>Cover image</label>
              <input type="file" name="image" onChange={handleChange} accept="image/*" />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Creating..." : "Create Post"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default CreatePost;
