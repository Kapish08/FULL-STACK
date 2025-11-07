import React from "react";
import "./pricingpage.css";
import { useNavigate } from "react-router-dom";

export default function PricingPage() {
  const navigate = useNavigate();

  const handleSubscribe = async () => {
    try {
      const response = await fetch("http://localhost:5000/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const session = await response.json();

      if (session.url) {
        window.location.href = session.url; // ✅ Stripe redirects to /success after payment
      } else {
        alert("Failed to start subscription. Please try again.");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="pricing-page">
      <h1 className="title">Choose Your Plan</h1>
      <p className="subtitle">
        Upgrade to enjoy premium customization and support!
      </p>

      <div className="plans-container">
        {/* Free Plan */}
        <div className="plan-card free-plan">
          <h2>Free Plan</h2>
          <p className="price">$0 / month</p>
          <ul>
            <li>✅ Access public posts</li>
            <li>✅ Basic content writing</li>
            <li>✅ Read and comment</li>
          </ul>
          <button className="btn-disabled" disabled>
            Current Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className="plan-card premium-plan">
          <h2>Premium Plan</h2>
          <p className="price">$10 / month</p>
          <ul>
            <li>✅ Custom themes and banners</li>
            <li>✅ Priority support</li>
            <li>✅ Analytics dashboard</li>
            <li>✅ Access to advanced code editor</li>
          </ul>
          <button className="btn-subscribe" onClick={handleSubscribe}>
            Subscribe Now
          </button>
        </div>
      </div>
    </div>
  );
}
