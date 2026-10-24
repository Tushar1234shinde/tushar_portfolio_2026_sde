import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2 } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['About', 'Skills', 'Experience', 'Education', 'Projects', 'Certifications', 'Contact'];

  return (
    <Motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
    >
      <div className="navbar-container">
        <Motion.a
          href="#home"
          aria-label="Tushar Shinde, home"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="logo-container"
        >
          <Code2 className="logo-icon" />
          <span className="logo-text">Tushar <span>Shinde</span></span>
        </Motion.a>

        {/* Desktop Menu */}
        <ul className="desktop-menu">
          {navLinks.map((link, i) => (
            <Motion.li
              key={link}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
            >
              <Motion.a
                href={`#${link.toLowerCase()}`}
                whileHover={{ y: -2, color: 'var(--text-primary)' }}
                className="nav-link"
              >
                {link}
              </Motion.a>
            </Motion.li>
          ))}
          <Motion.li
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="hire-btn"
              style={{ display: 'inline-block', textDecoration: 'none' }}
            >
              Hire Me
            </Motion.a>
          </Motion.li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu"
            id="mobile-navigation"
          >
            <ul>
              {navLinks.map((link, i) => (
                <Motion.li
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  onClick={() => setIsOpen(false)}
                >
                  <a href={`#${link.toLowerCase()}`}>{link}</a>
                </Motion.li>
              ))}
              <Motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <a href="#contact" className="hire-btn mobile-hire" style={{ display: 'inline-block', textDecoration: 'none' }}>Hire Me</a>
              </Motion.li>
            </ul>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.nav>
  );
};

export default Navbar;
