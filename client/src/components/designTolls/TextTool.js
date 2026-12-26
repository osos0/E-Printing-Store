import { forwardRef, useId, useState } from "react";
import { Type } from "lucide-react";

const textColors = [
  { name: "Ink", value: "#171329" },
  { name: "White", value: "#ffffff" },
  { name: "Red", value: "#c62838" },
  { name: "Blue", value: "#2457a6" },
  { name: "Green", value: "#28764a" },
  { name: "Gold", value: "#b7791f" },
];

const textFonts = ["Poppins", "Roboto", "Oswald", "Dancing Script"];

const TextTool = forwardRef(function TextTool(
  { onAddText, design, onDesignChange },
  inputRef,
) {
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
      <div className="design-controls">
        <label>
          Text color
          <select
            value={design.color}
            onChange={(event) => onDesignChange({ color: event.target.value })}
          >
            {textColors.map((color) => (
              <option key={color.value} value={color.value}>
                {color.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Font
          <select
            value={design.fontFamily}
            onChange={(event) =>
              onDesignChange({ fontFamily: event.target.value })
            }
          >
            {textFonts.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
        </label>
        <label>
          Text opacity
          <input
            type="range"
            min="0.4"
            max="1"
            step="0.05"
            value={design.opacity}
            onChange={(event) =>
              onDesignChange({ opacity: Number(event.target.value) })
            }
          />
        </label>
        <label>
          Text size
          <input
            type="range"
            min="90"
            max="300"
            step="10"
            value={design.size}
            onChange={(event) =>
              onDesignChange({ size: Number(event.target.value) })
            }
          />
        </label>
      </div>
    </div>
  );
});

export default TextTool;
