import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { ImagePlus, X } from "lucide-react";

const ImageUploadTool = forwardRef(function ImageUploadTool(
  { onImageChange },
  forwardedRef,
) {
  const inputRef = useRef(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadError, setUploadError] = useState("");

  useImperativeHandle(
    forwardedRef,
    () => ({
      open: () => inputRef.current?.click(),
    }),
    [],
  );

  useEffect(() => {
    if (!uploadedImage) {
      return undefined;
    }

    return () => URL.revokeObjectURL(uploadedImage.url);
  }, [uploadedImage]);

  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setUploadError("Choose an image file to add to your design.");
      event.target.value = "";
      return;
    }

    const image = { name: file.name, url: URL.createObjectURL(file) };
    setUploadError("");
    setUploadedImage(image);
    onImageChange(image);
    event.target.value = "";
  };

  const removeImage = () => {
    setUploadedImage(null);
    onImageChange(null);
  };

  return (
    <div className="customize-tool">
      <button
        type="button"
        className="upload-image-btn"
        onClick={() => inputRef.current?.click()}
      >
        <ImagePlus size={18} aria-hidden="true" />
        Upload Image
      </button>
      <input
        ref={inputRef}
        className="customize-file-input"
        type="file"
        accept="image/*"
        onChange={handleUpload}
        aria-label="Upload an image for your design"
      />

      {uploadError && (
        <p className="customize-error" role="alert">
          {uploadError}
        </p>
      )}

      {uploadedImage && (
        <div className="uploaded-image-info">
          <span>
            <ImagePlus size={16} aria-hidden="true" />
            {uploadedImage.name}
          </span>
          <button
            type="button"
            onClick={removeImage}
            aria-label="Remove uploaded image"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
});

export default ImageUploadTool;
