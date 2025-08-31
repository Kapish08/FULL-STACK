import { useState } from "react";
import { Container, Header } from "semantic-ui-react";
import PostTypeSelector from "./SelectPostType";
import QuestionForm from "./QuestionForm";
import ArticleForm from "./ArticleForm";
import HeaderComponent from "./Header";
import "./index.css";

function App() {
  const [postType, setPostType] = useState("question");

  const handlePost = (data) => {
    console.log("Post Submitted:", data);
  };

  return (
    <Container>
      <HeaderComponent />
      <div className="segment-box">
        <Header as="h3">Select Post Type</Header>
        <PostTypeSelector postType={postType} setPostType={setPostType} />
      </div>

      <div className="segment-box">
        {postType === "question" ? (
          <QuestionForm onSubmit={handlePost} />
        ) : (
          <ArticleForm onSubmit={handlePost} />
        )}
      </div>
    </Container>
  );
}

export default App;
