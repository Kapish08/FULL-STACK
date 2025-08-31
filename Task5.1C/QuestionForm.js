import { Form, Button } from "semantic-ui-react";
import { useState } from "react";

function QuestionForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const handleSubmit = () => {

    alert("Question submitted successfully! ✅");

    setTitle("");
    setDescription("");
    setTags("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Input
        label="Title"
        placeholder="Start your question with how, what, why, etc."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <Form.TextArea
        label="Describe your problem"
        placeholder="Explain your problem in detail"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <Form.Input
        label="Tags"
        placeholder="Please add up to 3 tags to describe what your question e.g., Java"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />
      
      <Button className="post-btn" type="submit">
        Ask Question
      </Button>
    </Form>
  );
}

export default QuestionForm;
