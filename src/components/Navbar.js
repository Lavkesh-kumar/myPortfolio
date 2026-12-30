import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { isDark, toggleTheme } = useTheme();

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setMobileMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-brand">
                    <h5>Lavkesh Kumar</h5>
                </div>
                
                <div className="nav-controls">
                    <button 
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {isDark ? '☀️' : '🌙'}
                    </button>

                    <button 
                        className="hamburger"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                    </button>
                </div>

                <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    <li><a href="#intro" onClick={() => scrollToSection('intro')}>Home</a></li>
                    <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
                    <li><a href="#skills" onClick={() => scrollToSection('skills')}>Skills</a></li>
                    <li><a href="#experience" onClick={() => scrollToSection('experience')}>Experience</a></li>
                    <li><a href="#projects" onClick={() => scrollToSection('projects')}>Projects</a></li>
                    <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
