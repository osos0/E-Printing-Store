import { forwardRef, useId, useState } from "react";
import { Type } from "lucide-react";

const TextTool = forwardRef(function TextTool({ onAddText }, inputRef) {
  const [textDraft, setTextDraft] = useState("");
  const inputId = useId();

  const addText = () => {
    const text = textDraft.trim();
    if (text) {
      onAddText(text);
    }
  };

  return (
    <div className="customize-tool">
      <button
        type="button"
        className="add-text-btn"
        onClick={addText}
        disabled={!textDraft.trim()}
      >
        <Type size={18} aria-hidden="true" />
        Add Text
      </button>
      <div className="customize-text-field">
        <label htmlFor={inputId}>Text for your design</label>
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          value={textDraft}
          onChange={(event) => setTextDraft(event.target.value)}
          placeholder="Enter your text"
          maxLength={50}
        />
      </div>
    </div>
  );
});

export default TextTool;
