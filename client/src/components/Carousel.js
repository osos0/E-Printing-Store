import { useState } from "react";
import firstSlide from "../imgs/curs/boy-web-00.webp";
import SecondSlide from "../imgs/curs/mug-web-00.webp";
import shirtSlide from "../imgs/curs/boy-web-00.webp";

const Carousel = () => {
  const slides = [
    { image: firstSlide, alt: "Featured product" },
    { image: SecondSlide, alt: "Printed mug" },
    { image: shirtSlide, alt: "Printed T-shirt" },
  ];
  const [activeIndex, setActiveIndex] = useState(0);

  const moveToSlide = (index) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  return (
    <div className="featured-carousel">
      <div
        id="homeCarousel"
        className="featured-carousel__viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured products"
      >
        <div className="featured-carousel__slides">
          {slides.map((slide, index) => (
            <div
              className={`featured-carousel__slide${index === activeIndex ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={index !== activeIndex}
              key={slide.alt}
            >
              <img src={slide.image} alt={slide.alt} />
            </div>
          ))}
        </div>
        <div
          className="featured-carousel__indicators"
          aria-label="Choose a slide"
        >
          {slides.map((slide, index) => (
            <button
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              aria-current={index === activeIndex ? "true" : undefined}
              aria-label={`Go to slide ${index + 1}`}
              key={slide.alt}
              onClick={() => moveToSlide(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="featured-carousel__control featured-carousel__control--previous"
          aria-label="Previous slide"
          onClick={() => moveToSlide(activeIndex - 1)}
        >
          <span aria-hidden="true" />
        </button>
        <button
          type="button"
          className="featured-carousel__control featured-carousel__control--next"
          aria-label="Next slide"
          onClick={() => moveToSlide(activeIndex + 1)}
        >
          <span aria-hidden="true" />
        </button>
        <button type="button" className="featured-carousel__cta">
          تسوّق الآن
        </button>
      </div>
    </div>
  );
};

export default Carousel;
