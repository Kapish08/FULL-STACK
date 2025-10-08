import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PostPage from './pages/PostPage';
import FindQuestionPage from './components/FindQuestionPage';
import './App.css';

export default function App() {
  return (
    <Router>
      {/* Top Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          <h2 className="logo">DEV@Deakin</h2>
        </div>

        <div className="nav-center">
          <input
            type="text"
            placeholder="Search..."
            className="nav-search"
          />
        </div>

        <div className="nav-right">
          <a href="/">Create Post</a>
          <a href="/find">Find Posts</a>
          <a href="/logout">Logout</a>
        </div>
      </nav>

      {/* Main Page Content */}
      <div className="container">
        <Routes>
          <Route path="/" element={<PostPage />} />
          <Route path="/find" element={<FindQuestionPage />} />
        </Routes>
      </div>
    </Router>
  );
}
