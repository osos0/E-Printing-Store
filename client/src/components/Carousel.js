import { useEffect, useState } from "react";
import shirtSlide from "../imgs/curs/boy-web-00.webp";
import shirtMobSlide from "../imgs/curs/boy-mob-00.webp";
import cupSlide from "../imgs/curs/mug-web-00.webp";
import cupMobSlide from "../imgs/curs/mug-mob-00.webp";
import girlBag from "../imgs/curs/girl-bag-web.webp";
import girlBagMob from "../imgs/curs/girl-bag-mob.webp";

const Carousel = () => {
  const slides = [
    { image: cupSlide, mobileImage: cupMobSlide, alt: "Printed mug" },
    { image: shirtSlide, mobileImage: shirtMobSlide, alt: "Printed T-shirt" },
    { image: girlBag, mobileImage: girlBagMob, alt: "Printed bag" },
  ];
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRotationEnabled, setIsRotationEnabled] = useState(
    !prefersReducedMotion
  );
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isRotationEnabled || isHovered || slides.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isHovered, isRotationEnabled, slides.length]);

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
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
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
              <picture>
                <source media="(max-width: 600px)" srcSet={slide.mobileImage} />
                <img src={slide.image} alt={slide.alt} />
              </picture>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="featured-carousel__rotation-toggle"
          aria-label={
            isRotationEnabled
              ? "Pause automatic slide rotation"
              : "Start automatic slide rotation"
          }
          aria-pressed={isRotationEnabled}
          onClick={() => setIsRotationEnabled((enabled) => !enabled)}
        >
          {isRotationEnabled ? "Pause" : "Play"}
        </button>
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
