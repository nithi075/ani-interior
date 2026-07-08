import './About.css';

import aboutMain from '../../assets/img1.jpg';
import aboutSecondary from '../../assets/img2.jpg';

const About = () => {
  const stats = [
    { value: '50+', label: 'Projects Planned' },
    { value: 'Chennai', label: 'Based Studio' },
    { value: 'Expert', label: 'Design Guidance' },
    { value: '100%', label: 'Client Satisfaction' }
  ];

  return (
    <section className="about section-lg" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__wrapper">
          {/* Image Column */}
         {/* Image Column */}
<div className="about__image-column animate-on-scroll">

  <div className="about__image-wrapper">
    <img
      src={aboutMain}
      alt="Modern minimalist interior design"
      className="about__image"
    />
  </div>

  <div className="about__image-wrapper about__image-wrapper--secondary">
    <img
      src={aboutSecondary}
      alt="Interior design planning"
      className="about__image"
    />
  </div>

  {/* Decorative Element */}
  <div className="about__decor">
    <span className="about__decor-text">
      Since 2019
    </span>
  </div>

</div>

          {/* Content Column */}
          <div className="about__content-column">
            <div className="animate-on-scroll">
              <div className="section-header section-header--left">
                <span className="section-label">About The Studio</span>
                <h2 className="section-title" id="about-title">
                  Every Great Interior<br />Starts Here
                </h2>
                <div className="divider divider--left"></div>
              </div>

              <div className="about__text">
                <p className="about__lead">
                  For homeowners at any stage — new, existing, or in between — we create calm,
                  well-planned spaces through technical planning first.
                </p>
                <p>
                  At Ani Interior Studio, we believe that successful interiors begin long before
                  the first wall comes down or the first piece of furniture arrives. Our approach
                  is rooted in careful planning, thoughtful decision-making, and a deep understanding
                  of how you want to live in your space.
                </p>
                <p>
                  Based in Chennai, we specialize in interior planning that addresses the core
                  elements of functional home design: efficient layouts that maximize space,
                  lighting that sets the right mood, and storage solutions that keep your home
                  organized and clutter-free.
                </p>
                <p>
                  Whether you're building from scratch, renovating an existing home, or simply
                  reimagining your current space, we provide the design guidance needed to make
                  confident decisions before execution begins.
                </p>
              </div>

              <div className="about__cta">
                <a href="#services" className="btn btn-primary">
                  Explore Our Services
                </a>
                <a href="#contact" className="btn btn-link">
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="about__stats animate-on-scroll">
          {stats.map((stat, index) => (
            <div key={index} className="about__stat">
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
