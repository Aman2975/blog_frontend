import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div
      style={{
        padding: "15px",
        borderBottom: "1px solid #ddd",
        display: "flex",
        gap: "15px",
        alignItems: "center",
      }}
    >
      {isAuthenticated ? (
        <>
          <Link to="/feed">Feed</Link>
          <Link to="/create-post">Create Post</Link>
          <Link to="/my-posts">My Posts</Link>
          <Link to="/saved-posts">Saved Posts</Link>
          <Link to="/profile">Profile</Link>
        </>
      ) : null}

      {isAuthenticated ? (
        <button
          onClick={handleLogout}
          style={{ marginLeft: "auto" }}
        >
          Logout
        </button>
      ) : (
        <span style={{ marginLeft: "auto" }}>
          <Link to="/login">
            <button style={{ marginRight: "10px" }}>
              Login
            </button>
          </Link>
          <Link to="/register">
            <button>Register</button>
          </Link>
        </span>
      )}
    </div>
  );
}

export default Navbar;