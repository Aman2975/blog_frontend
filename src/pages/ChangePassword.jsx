import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { changePassword } from "../services/userService";

function ChangePassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    old_password: "",
    new_password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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

      const response = await changePassword({
        old_password: formData.old_password,
        new_password: formData.new_password,
      });

      const apiResponse = response;
      if (apiResponse.success) {
        setMessage(
          apiResponse.message || "Password changed successfully"
        );
        setFormData({
          old_password: "",
          new_password: "",
          confirmPassword: "",
        });

        setTimeout(() => {
          navigate("/profile");
        }, 1500);
      } else {
        setError(
          apiResponse.message || "Password change failed"
        );
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          "Password change failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
        <h1>Change Password</h1>

        <Link
          to="/profile"
          style={{ marginBottom: "15px", display: "inline-block" }}
        >
          Back to Profile
        </Link>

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
              Old Password:
            </label>
            <input
              type="password"
              name="old_password"
              placeholder="Old Password"
              value={formData.old_password}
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
              New Password:
            </label>
            <input
              type="password"
              name="new_password"
              placeholder="New Password"
              value={formData.new_password}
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
              Confirm Password:
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "8px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            {loading ? "Changing..." : "Change Password"}
          </button>
        </form>
      </div>
    </>
  );
}

export default ChangePassword;
