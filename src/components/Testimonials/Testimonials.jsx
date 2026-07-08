import { useState, useEffect, useCallback } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Priya R.',
      location: 'Anna Nagar, Chennai',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'Ani Interior Studio helped us plan our entire 3BHK before construction began. The layout suggestions were invaluable — they caught issues we would never have noticed. The planning phase alone saved us from costly mistakes.',
      project: '3BHK Interior Planning'
    },
    {
      id: 2,
      name: 'Karthick S.',
      location: 'T. Nagar, Chennai',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'The lighting design consultation was exactly what we needed. We had no idea how much the right lighting could transform our bedroom. The team was patient, professional, and truly understood our vision for a calm, cozy space.',
      project: 'Bedroom Lighting Design'
    },
    {
      id: 3,
      name: 'Lakshmi V.',
      location: 'Adyar, Chennai',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'We were stuck on storage decisions for our kitchen and living room. Ani Interior Studio provided clear guidance on materials, finishes, and custom cabinetry that maximized our space. Highly recommend their planning-first approach.',
      project: 'Storage Solutions Consultation'
    },
    {
      id: 4,
      name: 'Rajesh M.',
      location: 'Velachery, Chennai',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'As first-time homeowners, we were overwhelmed with design decisions. The consultation helped us prioritize and make confident choices. Every detail was thought through — from pooja unit placement to bathroom vanity heights.',
      project: 'Full Home Interior Planning'
    },
    {
      id: 5,
      name: 'Anitha K.',
      location: 'Nungambakkam, Chennai',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'The technical planning was exceptional. Floor plans, elevation drawings, and material documentation were all provided professionally. It made communicating with our contractor so much easier. Worth every rupee.',
      project: 'Technical Design Documentation'
    }
  ];

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  // Pause auto-play on user interaction
  const handleUserInteraction = (callback) => {
    setIsAutoPlaying(false);
    callback();
    // Resume auto-play after 10 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`testimonial__star ${index < rating ? 'testimonial__star--filled' : ''}`}
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10 1L12.39 6.36L18.18 7.27L14.09 11.64L15.18 17.73L10 15.27L4.82 17.73L5.91 11.64L1.82 7.27L7.61 6.36L10 1Z"
          fill={index < rating ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ));
  };

  return (
    <section className="testimonials section-lg" id="testimonials" aria-labelledby="testimonials-title">
      {/* Background */}
      <div className="testimonials__bg">
        <img
          src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="testimonials__bg-image"
          aria-hidden="true"
        />
        <div className="testimonials__bg-overlay"></div>
      </div>

      <div className="container testimonials__container">
        <div className="section-header animate-on-scroll">
          <span className="section-label section-label--light">Client Stories</span>
          <h2 className="section-title section-title--light" id="testimonials-title">
            What Our Clients Say
          </h2>
          <p className="section-subtitle section-subtitle--light">
            Hear from homeowners across Chennai who trusted us with their interior planning journey.
          </p>
        </div>

        {/* Slider */}
        <div className="testimonials__slider animate-on-scroll">
          <div className="testimonials__track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonials__slide ${index === activeIndex ? 'testimonials__slide--active' : ''}`}
                aria-hidden={index !== activeIndex}
              >
                <div className="testimonial-card">
                  {/* Quote Icon */}
                  <div className="testimonial-card__quote">
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11 6V12H7C7 13.59 7.59 15.18 8.76 16.24C9.93 17.29 11.44 17.88 13 17.91V21C10.72 20.97 8.52 20.06 6.81 18.41C5.09 16.76 4.05 14.49 4 12V6H11Z"/>
                      <path d="M23 6V12H19C19 13.59 19.59 15.18 20.76 16.24C21.93 17.29 23.44 17.88 25 17.91V21C22.72 20.97 20.52 20.06 18.81 18.41C17.09 16.76 16.05 14.49 16 12V6H23Z"/>
                    </svg>
                  </div>

                  {/* Rating */}
                  <div className="testimonial-card__rating">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Text */}
                  <blockquote className="testimonial-card__text">
                    {testimonial.text}
                  </blockquote>

                  {/* Client Info */}
                  <div className="testimonial-card__client">
                    <div className="testimonial-card__avatar">
                      <img src={testimonial.image} alt={testimonial.name} />
                    </div>
                    <div className="testimonial-card__info">
                      <cite className="testimonial-card__name">{testimonial.name}</cite>
                      <span className="testimonial-card__location">{testimonial.location}</span>
                      <span className="testimonial-card__project">{testimonial.project}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="testimonials__nav animate-on-scroll">
          <button
            className="testimonials__nav-btn testimonials__nav-btn--prev"
            onClick={() => handleUserInteraction(prevSlide)}
            aria-label="Previous testimonial"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Dots */}
          <div className="testimonials__dots" role="tablist">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                className={`testimonials__dot ${index === activeIndex ? 'testimonials__dot--active' : ''}`}
                onClick={() => handleUserInteraction(() => goToSlide(index))}
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            className="testimonials__nav-btn testimonials__nav-btn--next"
            onClick={() => handleUserInteraction(nextSlide)}
            aria-label="Next testimonial"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
