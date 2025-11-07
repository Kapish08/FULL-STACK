import React, { useState, useEffect } from "react";
import "../App.css";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

function FindQuestionPage() {
  const [questions, setQuestions] = useState([]);
  const [articles, setArticles] = useState([]);
  const [filter, setFilter] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  // Fetch both questions and articles
  useEffect(() => {
    const fetchData = async () => {
      const qSnap = await getDocs(collection(db, "questions"));
      const aSnap = await getDocs(collection(db, "articles"));

      const fetchedQuestions = qSnap.docs.map((d) => ({
        id: d.id,
        type: "Question",
        ...d.data(),
      }));

      const fetchedArticles = aSnap.docs.map((d) => ({
        id: d.id,
        type: "Article",
        ...d.data(),
      }));

      setQuestions(fetchedQuestions);
      setArticles(fetchedArticles);
    };
    fetchData();
  }, []);

  // Delete item from its respective collection
  const handleDelete = async (id, type) => {
    if (window.confirm(`Delete this ${type.toLowerCase()}?`)) {
      await deleteDoc(doc(db, type === "Question" ? "questions" : "articles", id));
      if (type === "Question") {
        setQuestions((prev) => prev.filter((q) => q.id !== id));
      } else {
        setArticles((prev) => prev.filter((a) => a.id !== id));
      }
      alert(`${type} deleted successfully!✅`);
      setSelectedItem(null);
    }
  };

  // Filter both sections
  const filteredQuestions = questions.filter((q) =>
    q.title?.toLowerCase().includes(filter.toLowerCase())
  );
  const filteredArticles = articles.filter((a) =>
    a.title?.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="find-page">
      <div className="search-section">
        <h2>Find Questions & Articles</h2>
        <input
          type="text"
          placeholder="Search posts..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="search-bar"
        />
      </div>

      {/* QUESTIONS SECTION */}
      <div className="section-block">
        <h3 className="section-title">Questions</h3>
        <div className="question-list">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((q) => (
              <div
                key={q.id}
                className={`question-card ${
                  selectedItem?.id === q.id ? "expanded" : ""
                }`}
                onClick={() =>
                  setSelectedItem(selectedItem?.id === q.id ? null : q)
                }
              >
                <div className="card-header">
                  <h3>Question: {q.title || "Untitled"}</h3>
                  <p>
                    <b>Tag:</b> {q.tags || "No tags"}
                  </p>
                </div>

                <p className="desc">
                  <b>Description:</b>{" "}
                  {q.details
                    ? q.details.length > 80
                      ? q.details.substring(0, 80) + "..."
                      : q.details
                    : "No details provided"}
                </p>

                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(q.id, "Question");
                  }}
                >
                  Delete
                </button>

                {selectedItem?.id === q.id && (
                  <div className="expanded-info">
                    <p>
                      <b>Full Details:</b> {q.details || "No details available."}
                    </p>
                    {q.imageUrl && (
                      <img
                        src={q.imageUrl}
                        alt="question"
                        className="question-img"
                      />
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="no-results">No questions found.</p>
          )}
        </div>
      </div>

      {/* ARTICLES SECTION */}
      <div className="section-block">
        <h3 className="section-title">Articles</h3>
        <div className="question-list">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((a) => (
              <div
                key={a.id}
                className={`question-card ${
                  selectedItem?.id === a.id ? "expanded" : ""
                }`}
                onClick={() =>
                  setSelectedItem(selectedItem?.id === a.id ? null : a)
                }
              >
                <div className="card-header">
                  <h3>Article: {a.title || "Untitled"}</h3>
                  <p>
                    <b>Abstract</b> {a.abstract || "No abstract"}
                  </p>
                </div>

                <p className="desc">
                  <b>Main text</b>{" "}
                  {a.content
                    ? a.text.length > 80
                      ? a.text.substring(0, 80) + "..."
                      : a.text
                    : "No content available"}
                </p>

                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(a.id, "Article");
                  }}
                >
                  Delete
                </button>

                {selectedItem?.id === a.id && (
                  <div className="expanded-info">
                    <p>
                      <b>Full Content:</b> {a.content || "No content available."}
                    </p>
                    {a.imageUrl && (
                      <img
                        src={a.imageUrl}
                        alt="article"
                        className="question-img"
                      />
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="no-results">No articles found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default FindQuestionPage;
