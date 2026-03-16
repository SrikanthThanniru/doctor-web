import './About.css';

function About() {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero-section">
                <div className="about-hero-container">
                    <div className="about-hero-content">
                        <h1 className="about-hero-title">
                            Dr's<span className="about-gradient-text">Clinc</span>
                        </h1>
                        <p className="about-hero-subtitle">
                            Homeopathy Clinic & Hospital
                        </p>
                    </div>
                </div>
            </section>

            {/* Doctor Profile */}
            <section className="doctor-section">
                <div className="doctor-main-container">
                    <div className="doctor-profile-card">
                        {/* Left Content */}
                        <div className="doctor-left-content">
                            {/* Name Badge */}
                            <div className="doctor-name-badge">
                                Dr's Rao
                            </div>

                            {/* Description */}
                            <p className="doctor-clinic-desc">
                                Welcome to a sanctuary of healing. We provide holistic care grounded in nature,
                                treating not just the symptoms but the individual as a whole.
                            </p>

                            {/* 3 FEATURE CARDS - EXACT LAYOUT */}
                            <div className="features-grid">
                                <div className="feature-card">
                                    <div className="feature-icon-large">💚</div>
                                    <div className="feature-card-content">
                                        <h4>Power of Nature</h4>
                                    </div>
                                </div>

                                <div className="feature-card">
                                    <div className="feature-icon-large">✅</div>
                                    <div className="feature-card-content">
                                        <h4>Certified</h4>
                                    </div>
                                </div>

                                <div className="feature-card">
                                    <div className="feature-icon-large">🌿</div>
                                    <div className="feature-card-content">
                                        <h4>Naturopathy</h4>
                                    </div>
                                </div>

                                <div className="feature-card">
                                    <div className="feature-icon-large">💊</div>
                                    <div className="feature-card-content">
                                        <h4>Stem Cell</h4>
                                    </div>
                                </div>
                            </div>
                        </div>


                        {/* Right Image */}
                        <div className="doctor-right-image">
                            <div className="doctor-image-card">
                                <img src="https://digitalpress.fra1.cdn.digitaloceanspaces.com/75xl145/2024/04/Could-an-AI-Like-ChatGPT-Make-Healthcare-More-Accessible--Meet-Dr.-GPT.jpg" alt="Dr. Anusha Sharma" className="doctor-img" />
                                <div className="doctor-name-overlay">
                                    Dr's Rao
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;
