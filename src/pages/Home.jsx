import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) navigate("/feed");
  }, [isAuthenticated, navigate]);

  return (
    <>
      <Navbar />
      <div className="container" style={{ textAlign: "center", paddingTop: "80px" }}>
        <h1 style={{ marginBottom: "8px" }}>Blog</h1>
        <p className="subtitle" style={{ fontSize: "17px", marginBottom: "32px" }}>
          Share your thoughts with the world.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button className="btn btn-primary btn-lg" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="btn btn-ghost btn-lg" onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;
