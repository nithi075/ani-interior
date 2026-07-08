import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'auto';
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <header
      className={`navbar ${isScrolled ? 'navbar--scrolled' : ''} ${isMobileMenuOpen ? 'navbar--menu-open' : ''}`}
      role="banner"
    >
      <div className="navbar__container container">
        {/* Logo */}
        <a href="#" className="navbar__logo" aria-label="Ani Interior Studio - Home">
          <span className="navbar__logo-text">Ani</span>
          <span className="navbar__logo-tagline">Interior Studio</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar__nav" aria-label="Main navigation">
          <ul className="navbar__nav-list">
            {navLinks.map((link) => (
              <li key={link.href} className="navbar__nav-item">
                <a href={link.href} className="navbar__nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Button */}
        <a href="#contact" className="navbar__cta btn btn-primary">
          Get Consultation
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className={`navbar__menu-toggle ${isMobileMenuOpen ? 'navbar__menu-toggle--active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className="navbar__menu-bar"></span>
          <span className="navbar__menu-bar"></span>
          <span className="navbar__menu-bar"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`navbar__mobile-menu ${isMobileMenuOpen ? 'navbar__mobile-menu--open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <nav className="navbar__mobile-nav" aria-label="Mobile navigation">
          <ul className="navbar__mobile-nav-list">
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                className="navbar__mobile-nav-item"
                style={{ '--delay': `${index * 0.1}s` }}
              >
                <a
                  href={link.href}
                  className="navbar__mobile-nav-link"
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="navbar__mobile-cta btn btn-accent"
            onClick={closeMobileMenu}
          >
            Get Consultation
          </a>
        </nav>
      </div>

      {/* Overlay */}
      <div
        className={`navbar__overlay ${isMobileMenuOpen ? 'navbar__overlay--visible' : ''}`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      ></div>
    </header>
  );
};

export default Navbar;
