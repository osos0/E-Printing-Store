import { useRef } from "react";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function DraggableDesign({
  label,
  className,
  position,
  onPositionChange,
  style,
  children,
}) {
  const dragOffset = useRef(null);

  const updatePosition = (clientX, clientY, element) => {
    const stage = element.parentElement;
    const stageBounds = stage.getBoundingClientRect();
    const elementBounds = element.getBoundingClientRect();
    if (!stageBounds.width || !stageBounds.height) {
      return;
    }

    const centerX =
      clientX - (dragOffset.current?.x ?? elementBounds.width / 2);
    const centerY =
      clientY - (dragOffset.current?.y ?? elementBounds.height / 2);
    const minX = elementBounds.width / 2;
    const minY = elementBounds.height / 2;
    const x = clamp(centerX - stageBounds.left, minX, stageBounds.width - minX);
    const y = clamp(centerY - stageBounds.top, minY, stageBounds.height - minY);

    onPositionChange({
      x: (x / stageBounds.width) * 100,
      y: (y / stageBounds.height) * 100,
    });
  };

  const handlePointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    dragOffset.current = {
      x: event.clientX - (bounds.left + bounds.width / 2),
      y: event.clientY - (bounds.top + bounds.height / 2),
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  };

  const handlePointerMove = (event) => {
    if (dragOffset.current) {
      updatePosition(event.clientX, event.clientY, event.currentTarget);
    }
  };

  const handlePointerUp = (event) => {
    dragOffset.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event) => {
    const directions = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    const direction = directions[event.key];
    if (!direction) {
      return;
    }

    event.preventDefault();
    const stageBounds = event.currentTarget.parentElement.getBoundingClientRect();
    const elementBounds = event.currentTarget.getBoundingClientRect();
    if (!stageBounds.width || !stageBounds.height) {
      return;
    }

    const x = clamp(
      (position.x / 100) * stageBounds.width + direction[0] * 4,
      elementBounds.width / 2,
      stageBounds.width - elementBounds.width / 2,
    );
    const y = clamp(
      (position.y / 100) * stageBounds.height + direction[1] * 4,
      elementBounds.height / 2,
      stageBounds.height - elementBounds.height / 2,
    );
    onPositionChange({
      x: (x / stageBounds.width) * 100,
      y: (y / stageBounds.height) * 100,
    });
  };

  return (
    <div
      className={`design-element ${className}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      style={{
        ...style,
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
    >
      {children}
    </div>
  );
}

export default function DesignPreview({
  shirtSrc,
  shirtAlt,
  productLabel = "T-shirt",
  textDesign,
  onTextPositionChange,
  uploadedImage,
  imageDesign,
  onImagePositionChange,
  selectedSticker,
  stickerDesign,
  onStickerPositionChange,
}) {
  return (
    <div className="customize-preview" aria-label="Live preview">
      <div className="preview-shirt-stage">
        <img className="preview-shirt" src={shirtSrc} alt={shirtAlt} />
        <div
          className="preview-design-layer"
          aria-label={`${productLabel} print area`}
          style={{
            maskImage: `url("${shirtSrc}")`,
            WebkitMaskImage: `url("${shirtSrc}")`,
          }}
        >
          {textDesign.text && (
            <DraggableDesign
              label="Move text design"
              className="preview-text"
              position={textDesign}
              onPositionChange={onTextPositionChange}
              style={{
                color: textDesign.color,
                fontFamily: `"${textDesign.fontFamily}", sans-serif`,
                fontSize: `${textDesign.size}%`,
                opacity: textDesign.opacity,
              }}
            >
              {textDesign.text}
            </DraggableDesign>
          )}
          {uploadedImage && (
            <DraggableDesign
              label="Move uploaded design"
              className="preview-image-design"
              position={imageDesign}
              onPositionChange={onImagePositionChange}
              style={{ width: `${imageDesign.size}%` }}
            >
              <img src={uploadedImage.url} alt="Uploaded design preview" />
            </DraggableDesign>
          )}
          {selectedSticker && (
            <DraggableDesign
              label="Move sticker design"
              className="preview-sticker"
              position={stickerDesign}
              onPositionChange={onStickerPositionChange}
              style={{ fontSize: `${stickerDesign.size}%` }}
            >
              <span aria-hidden="true">{selectedSticker}</span>
            </DraggableDesign>
          )}
        </div>
      </div>
    </div>
  );
}
