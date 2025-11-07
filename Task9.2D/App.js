import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
} from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import PostPage from "./pages/postpage";
import FindQuestionPage from "./pages/findquestionpage";
import PricingPage from "./pages/pricingpage";
import SuccessPage from "./pages/successpage";
import PostEditor from "./pages/posteditor";
import LoginPage from "./pages/loginpage";
import SignupPage from "./pages/signuppage";
import "./App.css";

function AppContent() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  // Show loading while Firebase is checking auth state
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px", color: "#d63384" }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  const isPublicRoute =
    location.pathname === "/login" || location.pathname === "/signup";

  // Redirect to login if not authenticated
  if (!user && !isPublicRoute) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      {/* NAVBAR — show only if logged in */}
      {user && (
        <nav className="navbar">
          <div className="nav-left">
            <h2 className="logo">DEV@Deakin</h2>
          </div>

          <div className="nav-right">
            <Link to="/">Create Post</Link>
            <Link to="/find">Find Posts</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/editor">Post Editor</Link>
            <button
              onClick={handleLogout}
              style={{
                background: "transparent",
                border: "1px solid white",
                borderRadius: "8px",
                color: "white",
                padding: "6px 10px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        </nav>
      )}

      {/* ROUTES */}
      <div className="container">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected Routes */}
          {user && (
            <>
              <Route path="/" element={<PostPage />} />
              <Route path="/find" element={<FindQuestionPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/success" element={<SuccessPage />} />
              <Route path="/editor" element={<PostEditor />} />
            </>
          )}

          {/* Redirect any unknown path */}
          <Route
            path="*"
            element={<Navigate to={user ? "/" : "/login"} replace />}
          />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
