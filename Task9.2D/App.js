import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import PostEditor from "./pages/posteditor";
import PricingPage from "./pages/pricingpage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/editor" element={<PostEditor />} />
      <Route path="/pricing" element={<PricingPage />} />
    </Routes>
  );
}

export default App;
