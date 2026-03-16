import './Contact.css';

function Contact() {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-container">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">
              Contact <span className="contact-gradient-text">Us</span>
            </h1>
            <p className="contact-hero-subtitle">
              Get in touch with us for appointments and inquiries
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-main-section">
        <div className="contact-container">
          {/* Google Maps Placeholder */}
          <div className="maps-placeholder">
            <div className="maps-icon">🗺️</div>
            <div className="maps-label">MAP LOCATION</div>
          </div>
          
          {/* Contact Card */}
          <div className="contact-card">
            <div className="contact-card-header">
              <div className="contact-clinic-name">
                Dr's Rao
              </div>
              <div className="contact-clinic-address">
                New Central Park, A Block, Near Nagole
              </div>
              <div className="contact timings">
                Mon - Sat: 10:00 am - 9:00 pm
              </div>
            </div>
            
            <div className="contact-buttons">
              <button className="contact-btn primary">
                <span>📞 Call</span>
              </button>
              <button className="contact-btn secondary">
                <span>💬 WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
