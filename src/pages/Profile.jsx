import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getUserProfile, updateUserProfile } from "../services/userService";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({ name: "", bio: "" });
  const [profile, setProfile] = useState({ name: "", email: "", bio: "" });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await getUserProfile();
      if (response.success) {
        const p = response.data;
        setProfile({ name: p.name || "", email: p.email || "", bio: p.bio || "" });
        setFormData({ name: p.name || "", bio: p.bio || "" });
      } else {
        setError(response.message || "Failed to fetch profile");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch profile");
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
      const res = await updateUserProfile(formData);
      if (res.success) {
        setProfile((p) => ({ ...p, ...formData }));
        setIsEditing(false);
        setMessage("Profile updated");
      } else {
        setError(res.message || "Update failed");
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
        <div className="container"><p>Loading profile...</p></div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container-wide">
        <h1 style={{ marginBottom: "20px" }}>Profile</h1>
        {error && <div className="alert alert-error">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        {isEditing ? (
          <div className="card" style={{ maxWidth: "560px" }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input name="name" value={formData.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input value={profile.email} disabled style={{ background: "#f8fafc" }} />
                <small style={{ color: "var(--text-muted)", fontSize: "12px" }}>Email cannot be changed</small>
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea name="bio" value={formData.bio} onChange={handleChange} rows={3} />
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Saving..." : "Save"}
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => { setFormData({ name: profile.name, bio: profile.bio }); setIsEditing(false); }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="card" style={{ maxWidth: "560px" }}>
            <div style={{ marginBottom: "12px" }}><span style={{ color: "var(--text-muted)", fontSize: "13px" }}>Name</span><div>{profile.name || "—"}</div></div>
            <div style={{ marginBottom: "12px" }}><span style={{ color: "var(--text-muted)", fontSize: "13px" }}>Email</span><div>{profile.email}</div></div>
            <div style={{ marginBottom: "20px" }}><span style={{ color: "var(--text-muted)", fontSize: "13px" }}>Bio</span><div>{profile.bio || "—"}</div></div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn btn-primary" onClick={() => setIsEditing(true)}>Edit Profile</button>
              <Link to="/profile/change-password"><button className="btn btn-ghost">Change Password</button></Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Profile;
