import React, { useState } from 'react';
import PostTypeSelector from '../pages/posttypeselector';
import QuestionForm from '../pages/questionform';
import ArticleForm from '../pages/articleform';
import '../App.css';

export default function PostPage() {
  const [type, setType] = useState('question');

  return (
    <div className="container">
      <h2>Create a Post</h2>
      <PostTypeSelector type={type} setType={setType} />
      {type === 'question' ? <QuestionForm /> : <ArticleForm />}
    </div>
  );
}







