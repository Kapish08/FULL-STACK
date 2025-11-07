import React from 'react';
import '../App.css';


export default function PostTypeSelector({ type, setType }) {
  return (
    <div className="post-type-selector">
      <button className={type === 'question' ? 'active' : ''} onClick={() => setType('question')}>
        Question
      </button>
      <button className={type === 'article' ? 'active' : ''} onClick={() => setType('article')}>
        Article
      </button>
    </div>
);
}