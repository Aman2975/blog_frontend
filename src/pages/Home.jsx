import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/feed");
    }
  }, [isAuthenticated, navigate]);

  return (
    <>
      <Navbar />

      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>Blog Application</h1>

        <p style={{ fontSize: "18px", margin: "20px 0" }}>
          To use this application, please identify yourself by
          logging in or creating a new account.
        </p>

        <div>
          <button
            onClick={() => navigate("/login")}
            style={{ marginRight: "10px" }}
          >
            Login
          </button>

          <button onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;
