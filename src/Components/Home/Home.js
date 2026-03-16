import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
    const navigate = useNavigate();
    return (
        <>
            <section className="hero-section">
                <div className="hero-container">
                    {/* Left Content */}
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Natural Healing
                            <span className="gradient-text"> for a Health</span>
                        </h1>
                        <p className="hero-subtitle">
                            Personalized care at its root. Experience holistic wellness with modern practices.
                        </p>
                        <div className="hero-buttons">
                            <button className="cta-button primary"
                                onClick={() => navigate('/book')}
                            >

                                Book Appointment
                            </button>
                            <button
                                className="cta-button secondary"
                                onClick={() => navigate('/about')}
                            >
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="hero-image">
                        <div className="image-wrapper">
                            <img src="https://media.istockphoto.com/id/478921850/photo/happy-young-woman-sitting-in-yoga-position.jpg?s=612x612&w=0&k=20&c=dTzAeHEqleUALCC6xTGg7-4YGn8BPinUSJ43kFYUQio=" alt="Clinic Interior" className="clinic-image" />

                        </div>
                    </div>
                </div>
            </section>

            <section className="services-section">
                <div className="services-container">
                    <div className="section-header">
                        <h2 className="section-title">
                            Holistic Treatments & Services
                        </h2>
                        <p className="section-subtitle">
                            We offer holistic treatments & services including
                        </p>
                    </div>

                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon">🌿</div>
                            <h3>Holistic Massage</h3>
                            <p>Relaxation and stress relief therapy</p>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">🧠</div>
                            <h3>Counseling</h3>
                            <p>Mental health and emotional support</p>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">💊</div>
                            <h3>Acupuncture</h3>
                            <p>Traditional Chinese medicine therapy</p>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">🌱</div>
                            <h3>Herbal Therapy</h3>
                            <p>Natural remedies and plant medicine</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-banner">
                <div className="cta-container">
                    <div className="cta-content">
                        <h2 className="cta-title">Ready to start your healing journey?</h2>
                        <p className="cta-subtitle">Book appointment with us today</p>
                    </div>
                    <div className='two-btns'>
                        <button className="cta-button-main"
                            onClick={() => navigate('/book')}
                        >Book Appointment</button>
                        <button className="cta-button-main1"
                            onClick={() => navigate('/contact')}
                        >Explore services</button>

                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;
