import './Services.css';

import layoutImg from '../../assets/img1.jpg';
import lightingImg from '../../assets/img2.jpg';
import storageImg from '../../assets/img3.jpg';
import consultingImg from '../../assets/img4.jpg';
const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Layout Planning',
      subtitle: 'Space Planning',
      description: 'Thoughtful space planning that maximizes functionality and flow. We analyze your lifestyle needs to create efficient layouts that make every square foot count.',
      features: ['Floor Plan Analysis', 'Space Optimization', 'Traffic Flow Design', 'Furniture Placement'],
      image: layoutImg,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 2,
      title: 'Lighting Design',
      subtitle: 'Ambient Planning',
      description: 'Strategic lighting design that enhances ambiance and functionality. From natural light optimization to layered artificial lighting schemes.',
      features: ['Natural Light Analysis', 'Layered Lighting Plans', 'Fixture Selection', 'Mood & Task Lighting'],
      image: lightingImg,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 21H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 17L12 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7 4H17L15 15H9L7 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7 4L5 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M17 4L19 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 3,
      title: 'Storage Solutions',
      subtitle: 'Smart Organization',
      description: 'Intelligent storage design that combines aesthetics with practicality. Custom solutions that keep your home organized while maintaining visual harmony.',
      features: ['Custom Cabinetry', 'Walk-in Closets', 'Pooja Units', 'Built-in Shelving'],
      image: storageImg,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="3" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="15" y1="3" x2="15" y2="21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 4,
      title: 'Design Consulting',
      subtitle: 'Decision Making',
      description: 'Expert guidance for your interior decisions. We help you navigate material choices, color palettes, finishes, and all the details that make a home.',
      features: ['Material Selection', 'Color Consultation', 'Finish & Hardware', 'Design Documentation'],
      image: consultingImg,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 8L12 12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="12" r="2" fill="currentColor"/>
        </svg>
      )
    }
  ];

  return (
    <section className="services section-lg" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label">What We Do</span>
          <h2 className="section-title" id="services-title">
            Our Core Services
          </h2>
          <p className="section-subtitle">
            Comprehensive interior planning services designed to bring clarity and confidence
            to your home design journey.
          </p>
        </div>

        <div className="services__grid animate-on-scroll">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="service-card"
              style={{ '--delay': `${index * 0.1}s` }}
            >
              <div className="service-card__image-wrapper">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-card__image"
                  loading="lazy"
                />
                <div className="service-card__icon">
                  {service.icon}
                </div>
              </div>

              <div className="service-card__content">
                <span className="service-card__subtitle">{service.subtitle}</span>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">{service.description}</p>

                <ul className="service-card__features">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="service-card__feature">
                      <svg className="service-card__check" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="currentColor"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="service-card__link">
                  Get Started
                  <svg className="service-card__arrow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="services__cta animate-on-scroll">
          <p className="services__cta-text">
            Not sure which service fits your needs?
          </p>
          <a href="#contact" className="btn btn-accent">
            Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
