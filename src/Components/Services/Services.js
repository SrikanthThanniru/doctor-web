import './Services.css';

function Services() {
  return (
    <div className="services-page-wrapper">
      {/* Hero Section */}
      <section className="services-hero-wrapper">
        <div className="hero-services-container">
          <div className="hero-services-content">
            <h1 className="hero-services-title">
              Our <span className="hero-services-gradient">Services</span>
            </h1>
            <p className="hero-services-subtitle">
              Discover our comprehensive range of holistic treatments designed
              for your complete well-being and natural healing journey.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid - 2 Cards Per Row */}
      <section className="services-grid-area">
        <div className="services-main-container">
          <div className="services-grid-layout">
            <div className="service-detailed-card">
              <div className="service-header">
                <div className="service-icon-circle">🌿</div>
                <h3 className="service-title">Homeopathy</h3>
              </div>
              <div className="service-description">
                Classical homeopathy involves an in-depth constitutional analysis to understand your
                physical, emotional, and mental state. We treat the
              </div>
              <ul className="service-features">
                <li>Acute & Chronic Diseases</li>
                <li>Constitutional Medicine</li>
              </ul>
            </div>

            <div className="service-detailed-card">
              <div className="service-header">
                <div className="service-icon-circle">🧠</div>
                <h3 className="service-title">Counseling</h3>
              </div>
              <div className="service-description">
                Personalized mental health sessions with certified holistic therapists
                focusing on emotional balance and stress management.
              </div>
              <ul className="service-features">
                <li>Stress & Anxiety Management</li>
                <li>Emotional Wellness</li>
              </ul>
            </div>

            <div className="service-detailed-card">
              <div className="service-header">
                <div className="service-icon-circle">💉</div>
                <h3 className="service-title">Acupuncture</h3>
              </div>
              <div className="service-description">
                Traditional Chinese medicine technique for pain relief, energy balance,
                and overall wellness improvement.
              </div>
              <ul className="service-features">
                <li>Pain Management</li>
                <li>Energy Balance</li>
              </ul>
            </div>

            <div className="service-detailed-card">
              <div className="service-header">
                <div className="service-icon-circle">🌱</div>
                <h3 className="service-title">Herbal Therapy</h3>
              </div>
              <div className="service-description">
                Natural plant-based remedies tailored specifically to your health needs
                and wellness goals.
              </div>
              <ul className="service-features">
                <li>Natural Remedies</li>
                <li>Personalized Treatment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
