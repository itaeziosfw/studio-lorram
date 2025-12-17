import React, { useState, useEffect } from 'react';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    { src: `${process.env.PUBLIC_URL}/images/studio1.jpg`, alt: 'Ambiente do Studio Lorran' },
    { src: `${process.env.PUBLIC_URL}/images/studio2.jpg`, alt: 'Sala de procedimentos' },
    { src: `${process.env.PUBLIC_URL}/images/studio3.jpg`, alt: 'Equipamentos especializados' },
    { src: `${process.env.PUBLIC_URL}/images/studio4.jpg`, alt: 'Recepção acolhedora' },
    { src: `${process.env.PUBLIC_URL}/images/studio5.jpg`, alt: 'Área de descanso' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="carousel">
      <div className="carousel-container">
        {images.map((image, index) => (
          <div
            key={index}
            className="carousel-slide"
            style={{
              display: index === currentSlide ? 'block' : 'none'
            }}
          >
            <img src={image.src} alt={image.alt} />
          </div>
        ))}

        <button className="carousel-btn carousel-prev" onClick={prevSlide}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>

        <button className="carousel-btn carousel-next" onClick={nextSlide}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>

      <div className="carousel-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;