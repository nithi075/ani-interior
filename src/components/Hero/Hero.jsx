import { useEffect, useState } from 'react';
import './Hero.css';

import heroBg from '../../assets/img1.jpg';


const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger entrance animation after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="hero" aria-label="Welcome to Ani Interior Studio">
      {/* Background Image with Overlay */}
      <div className="hero__background">
        <div className="hero__image-wrapper">
          <img
  src={heroBg}
  alt="Modern interior design living room"
  className="hero__image"
  loading="eager"
/>
        </div>
        <div className="hero__overlay"></div>
      </div>

      {/* Hero Content */}
      <div className="hero__container container">
        <div className={`hero__content ${isLoaded ? 'hero__content--loaded' : ''}`}>
          {/* Decorative Line */}
          <div className="hero__decoration">
            <span className="hero__decoration-line"></span>
            <span className="hero__decoration-text">Interior Design</span>
          </div>

          {/* Main Headline */}
          <h1 className="hero__title">
            <span className="hero__title-line">Thoughtful Interiors,</span>
            <span className="hero__title-line hero__title-line--accent">Planned Before You Build</span>
          </h1>

          {/* Subtitle */}
          <p className="hero__subtitle">
            Interior planning for Chennai homes — layouts, lighting, storage & design decisions.
            Ideal before execution starts.
          </p>

          {/* CTA Buttons */}
          <div className="hero__cta">
            <a href="#contact" className="btn btn-primary hero__btn">
              Book a Consultation
            </a>
            <a href="#portfolio" className="btn btn-secondary hero__btn hero__btn--secondary">
              View Our Work
            </a>
          </div>

          {/* Stats/Features */}
          <div className="hero__features">
            <div className="hero__feature">
              <span className="hero__feature-value">Layouts</span>
              <span className="hero__feature-label">Space Planning</span>
            </div>
            <div className="hero__feature">
              <span className="hero__feature-value">Lighting</span>
              <span className="hero__feature-label">Ambient Design</span>
            </div>
            <div className="hero__feature">
              <span className="hero__feature-value">Storage</span>
              <span className="hero__feature-label">Smart Solutions</span>
            </div>
            <div className="hero__feature">
              <span className="hero__feature-value">Design</span>
              <span className="hero__feature-label">Decision Making</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll">
        <a href="#about" className="hero__scroll-btn" aria-label="Scroll down to about section">
          <span className="hero__scroll-text">Scroll</span>
          <span className="hero__scroll-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
