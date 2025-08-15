import React from "react";

const ImageModal = ({ image, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          &times;
        </button>
        <img
          src={image.src.replace("300x300", "800x800")}
          alt={image.alt}
          className="modal-image"
        />
        <p className="image-caption">{image.alt}</p>
      </div>
    </div>
  );
};

export default ImageModal;
