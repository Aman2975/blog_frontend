import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { changePassword } from "../services/userService";

function ChangePassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ old_password: "", new_password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.new_password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setMessage("");
      const response = await changePassword({ old_password: formData.old_password, new_password: formData.new_password });
      if (response.success) {
        setMessage("Password changed");
        setFormData({ old_password: "", new_password: "", confirmPassword: "" });
        setTimeout(() => navigate("/profile"), 1200);
      } else {
        setError(response.message || "Change failed");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Change failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: "40px" }}>
        <Link to="/profile" className="btn btn-ghost btn-sm" style={{ marginBottom: "20px" }}>← Back</Link>
        <h1 style={{ marginBottom: "20px" }}>Change Password</h1>
        <div className="card" style={{ maxWidth: "480px" }}>
          {error && <div className="alert alert-error">{error}</div>}
          {message && <div className="alert alert-success">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Old Password</label>
              <input type="password" name="old_password" value={formData.old_password} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input type="password" name="new_password" value={formData.new_password} onChange={handleChange} required minLength={8} />
            </div>
            <div className="form-group">
              <label>Confirm New Password</label>
              <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Changing..." : "Change Password"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default ChangePassword;
