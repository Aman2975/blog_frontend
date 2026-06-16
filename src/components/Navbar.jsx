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
    <nav className="navbar">
      <span style={{ fontSize: "18px", fontWeight: 700, marginRight: "8px" }}>Blog</span>

      {isAuthenticated ? (
        <>
          <Link to="/feed">Feed</Link>
          <Link to="/create-post">Create</Link>
          <Link to="/my-posts">My Posts</Link>
          <Link to="/saved-posts">Saved</Link>
          <Link to="/profile">Profile</Link>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}

      <span className="spacer" />

      {isAuthenticated && (
        <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
      )}
    </nav>
  );
}

export default Navbar;
