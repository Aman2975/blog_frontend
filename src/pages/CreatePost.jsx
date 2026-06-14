import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { createPost } from "../services/postService";

function CreatePost() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    visibility: "PUBLIC",
    image: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({
        ...formData,
        image: e.target.files[0],
      });
      return;
    }

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
      payload.append(
        "visibiltiy",
        formData.visibility
      );

      if (formData.image) {
        payload.append("image", formData.image);
      }

      const response = await createPost(payload);

      if (response.success) {
        setMessage("Post created successfully!");
        setFormData({
          title: "",
          description: "",
          visibility: "PUBLIC",
          image: null,
        });

        setTimeout(() => {
          navigate("/my-posts");
        }, 1500);
      } else {
        setError(response.message || "Create failed");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          "Create failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
        <h1>Create Post</h1>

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
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              boxSizing: "border-box",
            }}
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="5"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              boxSizing: "border-box",
            }}
          />

          <select
            name="visibility"
            value={formData.visibility}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              boxSizing: "border-box",
            }}
          >
            <option value="PUBLIC">PUBLIC</option>
            <option value="PRIVATE">PRIVATE</option>
            <option value="DRAFT">DRAFT</option>
          </select>

          <input
            type="file"
            name="image"
            onChange={handleChange}
            accept="image/*"
            style={{ marginBottom: "15px" }}
          />

          <br />

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            {loading ? "Creating..." : "Create Post"}
          </button>
        </form>
      </div>
    </>
  );
}

export default CreatePost;
