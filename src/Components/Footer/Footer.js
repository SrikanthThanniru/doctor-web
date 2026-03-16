import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Dr's Clinic</h3>
            <p>Natural healing for modern wellness</p>
          </div>
          <div className="footer-links">
            <a href="/services">Services</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Dr's Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
