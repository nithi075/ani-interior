import { useState } from 'react';
import './Portfolio.css';

import bedroom1 from '../../assets/img1.jpg';
import bedroom2 from '../../assets/img2.jpg';
import bathroom1 from '../../assets/img3.jpg';
import bathroom2 from '../../assets/img4.jpg';
import details1 from '../../assets/img5.jpg';
import details2 from '../../assets/img6.jpg';
import studio1 from '../../assets/img7.jpg';
import studio2 from '../../assets/img8.jpg';


const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Work' },
    { id: 'bedroom', label: 'Bedroom' },
    { id: 'bathroom', label: 'Bathrooms' },
    { id: 'details', label: 'Details' },
    { id: 'studio', label: 'Studio Work' }
  ];

 const projects = [
  {
    id: 1,
    title: 'Modern Master Bedroom',
    category: 'bedroom',
    image: bedroom1,
    description: 'Calm, minimalist bedroom with ambient lighting design'
  },
  {
    id: 2,
    title: 'Contemporary Bedroom Suite',
    category: 'bedroom',
    image: bedroom2,
    description: 'Spacious bedroom layout with natural light optimization'
  },
  {
    id: 3,
    title: 'Luxury Bathroom Design',
    category: 'bathroom',
    image: bathroom1,
    description: 'Modern bathroom with premium vanity and fixtures'
  },
  {
    id: 4,
    title: 'Spa-Inspired Bath',
    category: 'bathroom',
    image: bathroom2,
    description: 'Minimalist bathroom with floating vanity design'
  },
  {
    id: 5,
    title: 'Premium Hardware Selection',
    category: 'details',
    image: details1,
    description: 'Curated material finishes and hardware details'
  },
  {
    id: 6,
    title: 'Custom Cabinetry Details',
    category: 'details',
    image: details2,
    description: 'Finish selections and material close-ups'
  },
  {
    id: 7,
    title: 'Floor Plan Layout',
    category: 'studio',
    image: studio1,
    description: 'Technical planning documentation'
  },
  {
    id: 8,
    title: 'Interior Rendering',
    category: 'studio',
    image: studio2,
    description: '3D visualization and design concepts'
  }
]; 


  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section className="portfolio section-lg" id="portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label">Our Portfolio</span>
          <h2 className="section-title" id="portfolio-title">
            Featured Projects
          </h2>
          <p className="section-subtitle">
            Explore our curated collection of interior planning projects — from calm bedrooms
            to functional bathrooms and thoughtful details.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="portfolio__filters animate-on-scroll" role="tablist" aria-label="Portfolio categories">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`portfolio__filter ${activeFilter === filter.id ? 'portfolio__filter--active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
              role="tab"
              aria-selected={activeFilter === filter.id}
              aria-controls={`portfolio-panel-${filter.id}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          className="portfolio__grid animate-on-scroll"
          role="tabpanel"
          id={`portfolio-panel-${activeFilter}`}
          aria-label={`${activeFilter} projects`}
        >
          {filteredProjects.map((project) => (
            <article key={project.id} className="portfolio__item">
              <div className="portfolio__image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="portfolio__image"
                  loading="lazy"
                />
                <div className="portfolio__overlay">
                  <div className="portfolio__content">
                    <span className="portfolio__category">{filters.find(f => f.id === project.category)?.label}</span>
                    <h3 className="portfolio__title">{project.title}</h3>
                    <p className="portfolio__description">{project.description}</p>
                    <button className="portfolio__view-btn" aria-label={`View ${project.title} project`}>
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        <path d="M11 8V14M8 11H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All CTA */}
        <div className="portfolio__cta animate-on-scroll">
          <a href="#contact" className="btn btn-secondary">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
