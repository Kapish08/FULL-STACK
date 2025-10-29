import React from "react";
import "./pricingpage.css";

export default function Pricing() {
  const currentPlan = "Free";

  const handleSubscribe = async () => {
    try {
      const res = await fetch("http://localhost:5000/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Unable to connect to Stripe Checkout.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    }
  };

  const plans = [
    {
      name: "Free",
      price: "$0",
      desc: "Start writing without limits — your creativity is free.",
      features: [
        "Unlimited writing space",
        "Live markdown preview",
        "Basic theme customization",
      ],
      buttonText: "Current Plan",
      highlight: false,
    },
    {
      name: "Pro",
      price: "$10",
      desc: "Perfect for dedicated writers who love elegance & focus.",
      features: [
        "All Free features",
        "Sync across devices",
        "Export to PDF & Markdown",
        "Priority email support",
      ],
      buttonText: "Upgrade to Pro",
      highlight: true,
    },
  ];

  return (
    <div className="pricing-page">
      <header className="pricing-header">
        <h1>Choose the plans 🛄</h1>
        <p>Choose the plan that best fits your writing journey.</p>
      </header>

      <div className="pricing-container">
        {plans.map((plan, index) => {
          const isCurrent = plan.name === currentPlan;

          return (
            <div
              key={index}
              className={`pricing-card ${plan.highlight ? "highlight" : ""}`}
            >
              <h2>{plan.name}</h2>
              <p className="price">{plan.price}/month</p>
              <p className="desc">{plan.desc}</p>

              <ul className="features">
                {plan.features.map((f, i) => (
                  <li key={i}>✨ {f}</li>
                ))}
              </ul>

              <button
                className={`pricing-btn ${isCurrent ? "disabled" : ""}`}
                disabled={isCurrent}
                onClick={
                  isCurrent ? null : handleSubscribe
                }
              >
                {isCurrent ? "Current Plan" : plan.buttonText}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
