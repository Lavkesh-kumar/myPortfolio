import React from 'react';

function Navbar() {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <nav>
            <div className="container">
                <h5>© Built by Lavkesh Kumar</h5>
                <ul>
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
