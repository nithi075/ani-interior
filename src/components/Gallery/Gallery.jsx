import { useState } from 'react';
import './Gallery.css';

import gallery1 from '../../assets/img1.jpg';
import gallery2 from '../../assets/img2.jpg';
import gallery3 from '../../assets/img3.jpg';
import gallery4 from '../../assets/img4.jpg';
import gallery5 from '../../assets/img5.jpg';
import gallery6 from '../../assets/img6.jpg';
import gallery7 from '../../assets/img7.jpg';
import gallery8 from '../../assets/img8.jpg';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

 const galleryItems = [
  {
    id: 1,
    image: gallery1,
    title: 'Modern Living Space',
    span: 'large'
  },
  {
    id: 2,
    image: gallery2,
    title: 'Minimalist Bedroom'
  },
  {
    id: 3,
    image: gallery3,
    title: 'Contemporary Bathroom'
  },
  {
    id: 4,
    image: gallery4,
    title: 'Luxury Vanity'
  },
  {
    id: 5,
    image: gallery5,
    title: 'Open Concept Design',
    span: 'wide'
  },
  {
    id: 6,
    image: gallery6,
    title: 'Warm Interiors'
  },
  {
    id: 7,
    image: gallery7,
    title: 'Material Details'
  },
  {
    id: 8,
    image: gallery8,
    title: 'Kitchen Planning'
  }
];

  const openLightbox = (item) => {
    setSelectedImage(item);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="gallery section-lg" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label">Visual Gallery</span>
          <h2 className="section-title" id="gallery-title">
            Design Inspirations
          </h2>
          <p className="section-subtitle">
            A curated collection of our design work and inspiration — showcasing the
            calm, thoughtfully planned spaces we create for Chennai homes.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="gallery__grid animate-on-scroll">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={`gallery__item ${item.span === 'large' ? 'gallery__item--large' : ''} ${item.span === 'wide' ? 'gallery__item--wide' : ''}`}
              onClick={() => openLightbox(item)}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(item)}
              role="button"
              tabIndex={0}
              aria-label={`View ${item.title}`}
              style={{ '--index': index }}
            >
              <div className="gallery__image-wrapper">
                <img
                  src={item.image}
                  alt={item.title}
                  className="gallery__image"
                  loading="lazy"
                />
                <div className="gallery__overlay">
                  <span className="gallery__title">{item.title}</span>
                  <div className="gallery__icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M10 17L15 12L10 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M15 12H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="gallery__cta animate-on-scroll">
          <p className="gallery__cta-text">
            Follow our journey on Instagram
          </p>
          <a
            href="https://instagram.com/ani.1627"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent gallery__btn"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="18" cy="6" r="1.5" fill="currentColor"/>
            </svg>
            @ani.1627
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="gallery__lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div className="gallery__lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="gallery__lightbox-close"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="gallery__lightbox-image"
            />
            <div className="gallery__lightbox-info">
              <h3 className="gallery__lightbox-title">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
