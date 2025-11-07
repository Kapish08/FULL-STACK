import React, { useState } from "react";
import "./successpage.css";

export default function SuccessPage() {
  const [bgColor, setBgColor] = useState("#ffffff");
  const [font, setFont] = useState("Poppins");
  const [bannerText, setBannerText] = useState("Welcome to Premium!");
  const [showBanner, setShowBanner] = useState(true);
  const [customMessage, setCustomMessage] = useState(
    "Enjoy your premium features and creative freedom!"
  );

  const themes = ["#ffffff", "#f0f4ff", "#fff8e1", "#e8f5e9", "#fce4ec", "#ede7f6"];
  const fonts = ["Poppins", "Georgia", "Courier New", "Times New Roman", "Verdana"];

  return (
    <div
      className="success-container"
      style={{
        backgroundColor: bgColor, // ✅ Directly apply background color
        fontFamily: font,
        transition: "background-color 0.4s ease", // smooth transition
      }}
    >
      {showBanner && (
        <div className="premium-banner">
          <h2>{bannerText}</h2>
          <button className="close-banner" onClick={() => setShowBanner(false)}>
            ✖
          </button>
        </div>
      )}

      <div className="success-card">
        <h1 className="title">🎉 Subscription Successful!</h1>
        <p className="message">
          You’ve successfully subscribed to the <strong>Premium Plan</strong>!
        </p>

        <section className="features-section">
          <h2>🌟 Premium Features Unlocked</h2>
          <ul>
            <li>✅ Change background color and themes</li>
            <li>✅ Customize fonts and messages</li>
            <li>✅ Create and manage banners</li>
            <li>✅ Access analytics dashboard</li>
            <li>✅ Enhanced admin and support tools</li>
          </ul>
        </section>

        <section className="customization-section">
          <h3>🧩 Customize Your Experience</h3>

          <div className="control">
            <label>Choose Theme Color</label>
            <div className="theme-palette">
              {themes.map((color) => (
                <button
                  key={color}
                  className={`theme-btn ${bgColor === color ? "active" : ""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setBgColor(color)}
                />
              ))}
            </div>
          </div>

          <div className="control">
            <label>Select Font</label>
            <select value={font} onChange={(e) => setFont(e.target.value)}>
              {fonts.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="control">
            <label>Custom Message</label>
            <input
              type="text"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Write your premium message..."
            />
          </div>

          <div className="control">
            <label>Banner Text</label>
            <div className="banner-controls">
              <input
                type="text"
                value={bannerText}
                onChange={(e) => setBannerText(e.target.value)}
              />
              <button className="btn-secondary" onClick={() => setShowBanner(true)}>
                Show Banner
              </button>
            </div>
          </div>
        </section>

        <div className="preview-message">
          <p>{customMessage}</p>
        </div>

        <button className="btn-home" onClick={() => (window.location.href = "/")}>
          Go to Home
        </button>
      </div>
    </div>
  );
}
