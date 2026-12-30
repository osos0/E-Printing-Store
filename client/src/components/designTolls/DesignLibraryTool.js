import { X } from "lucide-react";
import designs from "./designLibrary";

const formatLabel = (value) =>
  value.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const designsByCategory = designs.reduce((categories, design) => {
  const categoryDesigns = categories[design.category] || [];
  categoryDesigns.push(design);
  categories[design.category] = categoryDesigns;

  return categories;
}, {});

export default function DesignLibraryTool({ isOpen, onSelect, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <section className="design-library-panel" aria-label="Choose a design image">
      <div className="panel-heading">
        <h2>Choose a design image</h2>
        <button type="button" onClick={onClose} aria-label="Close image designs">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="design-library-categories">
        {Object.entries(designsByCategory)
          .sort(([first], [second]) => first.localeCompare(second))
          .map(([category, designs]) => (
            <section
              key={category}
              className="design-library-category"
              aria-label={formatLabel(category)}
            >
              <h3>{formatLabel(category)}</h3>
              <div className="design-library-list">
                {designs.map((design) => (
                  <button
                    key={design.url}
                    type="button"
                    onClick={() => onSelect(design)}
                    aria-label={`Add ${design.name} design`}
                  >
                    <img src={design.url} alt="" loading="lazy" />
                    <span>{design.name}</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
      </div>
    </section>
  );
}
