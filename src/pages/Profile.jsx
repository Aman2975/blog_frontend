import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  getUserProfile,
  updateUserProfile,
} from "../services/userService";

function Profile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bio: "",
  });

  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    bio: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await getUserProfile();

      if (response.success) {
        const profile = response.data;
        setProfileData({
          name: profile.name || "",
          email: profile.email || "",
          bio: profile.bio || "",
        });
        setFormData({
          name: profile.name || "",
          email: profile.email || "",
          bio: profile.bio || "",
        });
      } else {
        setError(response.message || "Failed to fetch profile");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          "Failed to fetch profile"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const payload = {};
      if (formData.name !== profileData.name) {
        payload.name = formData.name;
      }
      if (formData.bio !== profileData.bio) {
        payload.bio = formData.bio;
      }

      const response = await updateUserProfile(payload);

      if (response.success) {
        setProfileData({
          ...profileData,
          name: formData.name,
          bio: formData.bio,
        });
        setIsEditing(false);
        setMessage("Profile updated successfully");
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

  const handleCancel = () => {
    setFormData(profileData);
    setIsEditing(false);
    setError("");
    setMessage("");
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "20px" }}>
          <h1>Profile</h1>
          <p>Loading profile...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
        <h1>Profile</h1>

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

        {isEditing ? (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                }}
              >
                Name:
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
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
                Email:
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                disabled
                style={{
                  width: "100%",
                  padding: "8px",
                  boxSizing: "border-box",
                  backgroundColor: "#f0f0f0",
                }}
              />
              <small style={{ color: "#888" }}>
                Email cannot be changed
              </small>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                }}
              >
                Bio:
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                style={{
                  width: "100%",
                  padding: "8px",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={saving}
                style={{
                  padding: "10px 20px",
                  cursor: "pointer",
                  marginRight: "10px",
                }}
              >
                {saving ? "Saving..." : "Save"}
              </button>

              <button
                type="button"
                onClick={handleCancel}
                style={{
                  padding: "10px 20px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div>
            <div style={{ marginBottom: "15px" }}>
              <strong>Name:</strong> {profileData.name}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <strong>Email:</strong>{" "}
              {profileData.email}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <strong>Bio:</strong>{" "}
              {profileData.bio || (
                <span style={{ color: "#888" }}>
                  No bio added
                </span>
              )}
            </div>

            <div>
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  padding: "10px 20px",
                  cursor: "pointer",
                  marginRight: "10px",
                }}
              >
                Edit Profile
              </button>

              <Link to="/profile/change-password">
                <button
                  style={{
                    padding: "10px 20px",
                    cursor: "pointer",
                  }}
                >
                  Change Password
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Profile;
