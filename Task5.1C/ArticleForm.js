import { Form, Button } from "semantic-ui-react";
import { useState } from "react";


function ArticleForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [text, setText] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = () => {

    alert("Article submitted successfully!✅");

    setTitle("");
    setAbstract("");
    setText("");
    setTags("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Input
        label="Title"
        placeholder="Enter a descriptive title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <Form.Input
        label="Abstract"
        placeholder="Enter a 1-paragraph abstract"
        value={abstract}
        onChange={(e) => setAbstract(e.target.value)}
        required
      />
      <Form.TextArea
        label="Article Text"
        placeholder="Write your article content"
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />
      <Form.Input
        label="Tags"
        placeholder="Please add up to 3 tags to describe what your article is about e.g., Java"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <Button className="post-btn" type="submit">
        Post Article
      </Button>
    </Form>
  );
}

export default ArticleForm;
