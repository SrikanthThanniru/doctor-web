import { useState } from 'react';
import './Testimonials.css';

const sampleTestimonials = [
  {
    quote: "I took treatment for vitiligo and hormonal imbalance. Seen a lot of improvement in vitiligo. And hormonal imbalance is completely cured. Now not only me but my whole family and friends are taking treatment from her. We 100 percent recommend to take treatment from her. Though treatment took longer but Dr. Anubha kept us patient and helped me cure whereas it was told incurable by other doctors.",
    name: 'Anmol',
    details: 'Vitiligo & Hormonal Imbalance • Hyderabad',
    rating: 5,
    initial: 'A'
  },
  {
    quote: "Very caring doctor and staff. My headaches have reduced significantly and the treatment plan was tailored to my needs.",
    name: 'Sana',
    details: 'Migraine • Delhi',
    rating: 5,
    initial: 'S'
  },
  {
    quote: "Professional and thorough. Explained everything and followed up regularly. Highly recommend.",
    name: 'Rohan',
    details: 'Allergy • Mumbai',
    rating: 5,
    initial: 'R'
  }
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = sampleTestimonials[index];

  const prev = () => setIndex((i) => (i - 1 + sampleTestimonials.length) % sampleTestimonials.length);
  const next = () => setIndex((i) => (i + 1) % sampleTestimonials.length);

  return (
    <div className="testimonials-section">
      {/* Hero Section (matches services hero style) */}
      <section className="testimonials-hero-wrapper">
        <div className="hero-testimonials-container">
          <div className="hero-testimonials-content">
            <h1 className="hero-testimonials-title">
              Patient <span className="hero-testimonials-gradient">Success</span>
            </h1>
            <p className="hero-testimonials-subtitle">
              Real stories from real people who regained health and balance through our holistic treatments.
            </p>
          </div>
        </div>
      </section>

      <div className="testimonials-inner">
        {/* <div className="testimonials-header">
          <button className="pill">Patient Success Stories</button>
          <h2>Real Results from <span className="accent">Real People</span></h2>
          <p className="subtitle">Hear from patients who transformed their lives with Classical Homeopathy</p>
        </div> */}

        <div className="testimonial-card-wrap">
          <button className="carousel-arrow left" onClick={prev} aria-label="Previous testimonial">‹</button>

          <article className="testimonial-card">
            <div className="stars">
              {Array.from({ length: t.rating }).map((_, i) => <span key={i}>★</span>)}
            </div>
            <blockquote className="quote">"{t.quote}"</blockquote>
            <div className="author">
              <div className="avatar">{t.initial}</div>
              <div className="author-meta">
                <div className="name">{t.name}</div>
                <div className="details">{t.details}</div>
                <a className="google-review" href="https://www.google.com" target="_blank" rel="noopener noreferrer">Google Review</a>
              </div>
            </div>
          </article>

          <button className="carousel-arrow right" onClick={next} aria-label="Next testimonial">›</button>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;

