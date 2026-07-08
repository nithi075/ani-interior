import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    { value: '', label: 'Select a service' },
    { value: 'layout', label: 'Layout Planning' },
    { value: 'lighting', label: 'Lighting Design' },
    { value: 'storage', label: 'Storage Solutions' },
    { value: 'consulting', label: 'Design Consulting' },
    { value: 'full', label: 'Full Interior Planning' }
  ];

  const contactInfo = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
      title: 'Location',
      content: 'Chennai, Tamil Nadu'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.19 12.85C3.50998 10.2412 2.45824 7.27099 2.13 4.18C2.10499 3.90347 2.13788 3.62476 2.22649 3.36162C2.31511 3.09849 2.45756 2.85669 2.64476 2.65163C2.83196 2.44656 3.05991 2.28271 3.3139 2.17052C3.56789 2.05833 3.84299 2.00026 4.12 2H7.12C7.60583 1.99532 8.07689 2.16708 8.45108 2.48353C8.82527 2.79999 9.07755 3.24038 9.16 3.72C9.32007 4.68007 9.60007 5.61853 9.99 6.51C10.1424 6.90942 10.1768 7.34246 10.089 7.75931C10.0013 8.17615 9.79525 8.55953 9.494 8.86L8.2 10.15C9.68744 12.706 11.772 14.832 14.25 16.35L15.54 15.06C15.8405 14.7587 16.2238 14.5527 16.6407 14.4649C17.0575 14.3772 17.4906 14.4116 17.89 14.564C18.7814 14.9539 19.7199 15.2339 20.68 15.394C21.1666 15.4779 21.6025 15.7373 21.9063 16.1224C22.2102 16.5075 22.3623 16.9922 22.334 17.485L22 16.92Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Phone',
      content: 'DM us on Instagram'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="18" cy="6" r="1.5" fill="currentColor"/>
        </svg>
      ),
      title: 'Instagram',
      content: '@ani.1627'
    }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim() && !formData.phone.trim()) {
      newErrors.contact = 'Please provide either email or phone number';
    } else {
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      if (formData.phone && !/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Please enter a valid 10-digit phone number';
      }
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please tell us about your project';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Please provide more details (at least 20 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleReset = () => {
    setIsSubmitted(false);
  };

  return (
    <section className="contact section-lg" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__wrapper">
          {/* Info Column */}
          <div className="contact__info-column animate-on-scroll">
            <div className="section-header section-header--left">
              <span className="section-label">Get In Touch</span>
              <h2 className="section-title" id="contact-title">
                Start Your Interior<br />Planning Journey
              </h2>
              <div className="divider divider--left"></div>
            </div>

            <p className="contact__description">
              Ready to plan your dream home? Whether you're building new, renovating, or simply
              rethinking your space — we're here to help. Send us a message or DM us on Instagram
              for a consultation.
            </p>

            <div className="contact__info-list">
              {contactInfo.map((item, index) => (
                <div key={index} className="contact__info-item">
                  <div className="contact__info-icon">
                    {item.icon}
                  </div>
                  <div className="contact__info-content">
                    <span className="contact__info-title">{item.title}</span>
                    <span className="contact__info-text">{item.content}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="contact__social">
              <span className="contact__social-label">Follow Us</span>
              <div className="contact__social-links">
                <a
                  href="https://instagram.com/ani.1627"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-link"
                  aria-label="Follow on Instagram"
                >
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="18" cy="6" r="1.5" fill="currentColor"/>
                  </svg>
                </a>
                <a
                  href="https://threads.net/@ani.1627"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-link"
                  aria-label="Follow on Threads"
                >
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M12 6c-2 0-3.5 1.5-3.5 3.5c0 2 1 3 3 3.5c2 .5 3 1.5 3 3c0 2-1.5 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact__form-column animate-on-scroll">
            <div className="contact__form-card">
              {isSubmitted ? (
                <div className="contact__success">
                  <div className="contact__success-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="contact__success-title">Thank You!</h3>
                  <p className="contact__success-message">
                    We've received your message and will get back to you within 24 hours.
                    Looking forward to discussing your project!
                  </p>
                  <button className="btn btn-primary" onClick={handleReset}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact__form" onSubmit={handleSubmit} noValidate>
                  <h3 className="contact__form-title">Book a Consultation</h3>

                  {/* Name Field */}
                  <div className="contact__field">
                    <label htmlFor="name" className="contact__label">
                      Full Name <span className="contact__required">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                    {errors.name && <span className="contact__error">{errors.name}</span>}
                  </div>

                  {/* Email Field */}
                  <div className="contact__field">
                    <label htmlFor="email" className="contact__label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                      placeholder="your@email.com"
                      autoComplete="email"
                    />
                    {errors.email && <span className="contact__error">{errors.email}</span>}
                  </div>

                  {/* Phone Field */}
                  <div className="contact__field">
                    <label htmlFor="phone" className="contact__label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`contact__input ${errors.phone ? 'contact__input--error' : ''}`}
                      placeholder="Your phone number"
                      autoComplete="tel"
                    />
                    {errors.phone && <span className="contact__error">{errors.phone}</span>}
                  </div>

                  {errors.contact && (
                    <div className="contact__error contact__error--global">{errors.contact}</div>
                  )}

                  {/* Service Field */}
                  <div className="contact__field">
                    <label htmlFor="service" className="contact__label">
                      Service Required <span className="contact__required">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`contact__select ${errors.service ? 'contact__select--error' : ''}`}
                    >
                      {services.map((service) => (
                        <option key={service.value} value={service.value}>
                          {service.label}
                        </option>
                      ))}
                    </select>
                    {errors.service && <span className="contact__error">{errors.service}</span>}
                  </div>

                  {/* Message Field */}
                  <div className="contact__field">
                    <label htmlFor="message" className="contact__label">
                      Tell Us About Your Project <span className="contact__required">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className={`contact__textarea ${errors.message ? 'contact__textarea--error' : ''}`}
                      placeholder="Describe your project, timeline, and any specific requirements..."
                      rows="5"
                    />
                    {errors.message && <span className="contact__error">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn btn-accent contact__submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="contact__spinner"></span>
                        Sending...
                      </>
                    ) : (
                      'Book a Consultation'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
