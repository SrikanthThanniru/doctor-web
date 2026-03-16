import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Logout function - navigate to login page
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      // Clear any auth state
      localStorage.removeItem('isLoggedIn');
      sessionStorage.clear();
      setIsMenuOpen(false);
      navigate('/login'); // Navigate to login page
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src="https://lens.usercontent.google.com/banana?agsi=CmdnbG9iYWw6OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAwZWI6MTpmZGMyODUxZTU0NWQ4NjY5OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAxNzI1ZDIwMzM2ODowMDA2NGEyNTNiNDVkZGRmEAI=" alt="Dr's Clinic" />
          <span>Dr's Clinic</span>
        </Link>
        
        {/* Hamburger Button */}
        <button className="hamburger-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`} />
          <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`} />
          <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`} />
        </button>
        
        {/* Desktop Nav + Logout */}
        <div className={`nav-wrapper ${isMenuOpen ? 'nav-open' : ''}`}>
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/services" 
              className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              to="/about" 
              className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              to="/testimonials"
              className={`nav-link ${location.pathname === '/testimonials' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Testimonials
            </Link>
            <Link 
              to="/book" 
              className={`cta-button ${location.pathname === '/book' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Book Now
            </Link>
          </nav>
          
          {/* LOGOUT BUTTON - Desktop */}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(false)} />
      
      {/* Mobile Menu with Logout */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/services" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link to="/about" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/contact" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          <Link to="/testimonials" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Testimonials</Link>
          <Link to="/book" className="mobile-nav-link cta-mobile" onClick={() => setIsMenuOpen(false)}>Book Now</Link>
          <button className="mobile-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
