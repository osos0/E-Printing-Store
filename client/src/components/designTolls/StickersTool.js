import { X } from "lucide-react";

const defaultStickers = ["⭐", "❤️", "🌼", "⚡", "🌈", "🐾"];

export default function StickersTool({
  isOpen,
  selectedSticker,
  onSelect,
  onClose,
  stickers = defaultStickers,
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <section className="sticker-panel" aria-label="Choose a sticker">
      <div className="panel-heading">
        <h2>Choose a sticker</h2>
        <button type="button" onClick={onClose} aria-label="Close stickers">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="sticker-list">
        {stickers.map((sticker) => (
          <button
            key={sticker}
            type="button"
            onClick={() => onSelect(sticker)}
            aria-label={`Add ${sticker} sticker`}
            aria-pressed={selectedSticker === sticker}
          >
            {sticker}
          </button>
        ))}
      </div>
    </section>
  );
}
