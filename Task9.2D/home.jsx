import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";

function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const navigate = useNavigate();

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (tab === "editor") navigate("/editor");
    else if (tab === "pricing") navigate("/pricing");
  };

  return (
    <div className="home-container">
      <header className="main-tabs">
        <div
          className={`tab-item ${activeTab === "home" ? "active" : ""}`}
          onClick={() => handleTabClick("home")}
        >
          Home
        </div>
        <div
          className={`tab-item ${activeTab === "editor" ? "active" : ""}`}
          onClick={() => handleTabClick("editor")}
        >
          Write 🪶
        </div>
        <div
          className={`tab-item ${activeTab === "pricing" ? "active" : ""}`}
          onClick={() => handleTabClick("pricing")}
        >
          Pricing 💵
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-text">
          <h1 className="hero-title">Welcome to <span>Dev@Deakin</span></h1>
          <p className="hero-subtitle">
            A cozy space to write, reflect, and grow your creativity.
          </p>
          <button
            className="hero-button"
            onClick={() => handleTabClick("editor")}
          >
            Start Writing Now
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
