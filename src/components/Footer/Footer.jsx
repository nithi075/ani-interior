import { useState, useEffect } from 'react';
import './Footer.css';

const Footer = () => {
  const [currentYear] = useState(() => new Date().getFullYear());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if footer is visible (for animations)
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const footer = document.querySelector('.footer');
    if (footer) observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const quickLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' }
  ];

  const services = [
    { href: '#services', label: 'Layout Planning' },
    { href: '#services', label: 'Lighting Design' },
    { href: '#services', label: 'Storage Solutions' },
    { href: '#services', label: 'Design Consulting' }
  ];

  const socialLinks = [
    {
      href: 'https://instagram.com/ani.1627',
      label: 'Instagram',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="18" cy="6" r="1.5" fill="currentColor"/>
        </svg>
      )
    },
    {
      href: 'https://threads.net/@ani.1627',
      label: 'Threads',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M12 6c-2 0-3.5 1.5-3.5 3.5c0 2 1 3 3 3.5c2 .5 3 1.5 3 3c0 2-1.5 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      {/* Main Footer Content */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand Column */}
            <div className="footer__brand">
              <a href="#" className="footer__logo">
                <span className="footer__logo-text">Ani</span>
                <span className="footer__logo-tagline">Interior Studio</span>
              </a>
              <p className="footer__description">
                Interior planning for Chennai homes. We create calm, well-planned spaces
                through technical planning first. Ideal before execution starts.
              </p>
              <div className="footer__social">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social-link"
                    aria-label={`Follow on ${link.label}`}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="footer__column">
              <h4 className="footer__column-title">Quick Links</h4>
              <nav className="footer__nav" aria-label="Footer navigation">
                <ul className="footer__list">
                  {quickLinks.map((link) => (
                    <li key={link.href + link.label}>
                      <a href={link.href} className="footer__link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Services Column */}
            <div className="footer__column">
              <h4 className="footer__column-title">Services</h4>
              <nav className="footer__nav" aria-label="Services navigation">
                <ul className="footer__list">
                  {services.map((link, index) => (
                    <li key={index}>
                      <a href={link.href} className="footer__link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Contact Column */}
            <div className="footer__column">
              <h4 className="footer__column-title">Contact</h4>
              <div className="footer__contact-info">
                <div className="footer__contact-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                  <span>Chennai, Tamil Nadu</span>
                </div>
                <div className="footer__contact-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="18" cy="6" r="1.5" fill="currentColor"/>
                  </svg>
                  <a href="https://instagram.com/ani.1627" target="_blank" rel="noopener noreferrer">
                    @ani.1627
                  </a>
                </div>
              </div>
              <a href="#contact" className="btn btn-accent footer__cta">
                Book a Consultation
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-content">
            <p className="footer__copyright">
              {currentYear} Ani Interior Studio. All rights reserved.
            </p>
            <div className="footer__bottom-links">
              <a href="#" className="footer__bottom-link">Privacy Policy</a>
              <span className="footer__divider">|</span>
              <a href="#" className="footer__bottom-link">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        className={`footer__back-to-top ${isVisible ? 'footer__back-to-top--visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
      >
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 19V5M5 12L12 5L19 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
