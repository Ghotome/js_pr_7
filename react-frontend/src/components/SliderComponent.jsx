import React, { useState, useEffect } from "react";

const tourImages = {
  Карпати: [
    "/img/karpaty.jpeg",
    "/img/karpaty2.jpeg",
    "/img/karpaty3.jpeg",
  ],
  Париж: [
    "/img/france.jpeg",
    "/img/france2.jpeg",
    "/img/france3.jpeg",
  ],
  Китай: [
    "/img/china.jpeg",
    "/img/china2.jpeg",
    "/img/china3.jpeg",
  ],
};

const SliderComponent = ({ isOpen, tourName, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = tourImages[tourName] || [];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isOpen && e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const handleOverlayClick = (e) => {
    if (e.target.id === "sliderOverlay") {
      onClose();
    }
  };

  return (
    <div
      id="sliderOverlay"
      className={`slider-overlay ${isOpen ? "active" : ""}`}
      onClick={handleOverlayClick}
    >
      <div id="sliderContainer" className="slider-container">
        <button
          id="closeBtn"
          className="close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <button id="prevBtn" className="prev-btn" onClick={handlePrev}>
          ❮
        </button>
        {images.length > 0 && (
          <img
            id="sliderImage"
            src={images[currentSlide]}
            alt={`${tourName} ${currentSlide + 1}`}
            className="slider-image"
          />
        )}
        <button id="nextBtn" className="next-btn" onClick={handleNext}>
          ❯
        </button>
        <div id="slideCounter" className="slide-counter">
          {images.length > 0
            ? `${currentSlide + 1} / ${images.length}`
            : "No images"}
        </div>
      </div>
    </div>
  );
};

export default SliderComponent;
