import React, { useState } from "react";
import { Controlled as ControlledEditor } from "react-codemirror2";
import ReactMarkdown from "react-markdown";
import "codemirror/lib/codemirror.css";
import "codemirror/theme/material.css";
import "codemirror/mode/markdown/markdown";
import "./posteditor.css";

export default function PostEditor() {
  // Initialize with a single space to make first line editable
  const [value, setValue] = useState(" ");

  return (
    <div className="editor-page">
      {/* ----- Header ----- */}
      <header className="editor-header">
        <h1>🪶 Writer 🪶</h1>
        <p>Write freely, think deeply, and see your thoughts bloom.</p>
      </header>

      {/* ----- Editor + Preview Shell ----- */}
      <div className="editor-shell">
        {/* ----- Editor Pane ----- */}
        <div className="editor-pane left-pane">
          <h2>Write</h2>
          <div className="editor-area">
            <ControlledEditor
              value={value}
              onBeforeChange={(editor, data, val) => setValue(val)}
              options={{
                mode: "markdown",
                theme: "material",
                lineNumbers: true,
                lineWrapping: true,
              }}
            />
          </div>
        </div>

        {/* ----- Preview Pane ----- */}
        <div className="editor-pane right-pane">
          <h2>Preview</h2>
          <div className="preview-area">
            <ReactMarkdown>
              {value || "✨ Start writing something magical... ✨"}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
