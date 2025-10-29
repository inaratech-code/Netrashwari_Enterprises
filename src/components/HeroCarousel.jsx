import { useState, useEffect } from 'react'
import './HeroCarousel.scss'

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Placeholder images - replace with actual high-quality tile/construction images
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80',
      title: 'Building Strong Foundations Since 1990',
      subtitle: 'Premium Quality Tiles, Cement & Construction Materials',
    },
    {
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80',
      title: 'Your Trusted Construction Partner',
      subtitle: 'Quality Materials for Every Project',
    },
    {
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80',
      title: 'Excellence in Every Detail',
      subtitle: 'Transforming Spaces with Premium Products',
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [slides.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <section className="hero-carousel">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <h1 className="slide-title">{slide.title}</h1>
              <p className="slide-subtitle">{slide.subtitle}</p>
              <div className="slide-buttons">
                <a href="#products" className="btn btn-primary">
                  Explore Products
                </a>
                <a href="/contact" className="btn btn-secondary">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          className="carousel-nav carousel-prev"
          onClick={goToPrevious}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          className="carousel-nav carousel-next"
          onClick={goToNext}
          aria-label="Next slide"
        >
          ›
        </button>

        {/* Dots Indicator */}
        <div className="carousel-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroCarousel

