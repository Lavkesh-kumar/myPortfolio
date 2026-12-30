import React from 'react';
import AnimatedOrb from './AnimatedOrb';

function Intro({ data }) {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="intro" className="intro">
            <div className="container">
                <div className="intro-content">
                    <div className="intro-text">
                        <h1>Hi, I'm <span>{data.name}</span></h1>
                        <p className="tagline">{data.title}</p>
                        <div className="cta-buttons">
                            <a href="#projects" onClick={() => scrollToSection('projects')} className="btn primary">View Projects</a>
                            <a href="#contact" onClick={() => scrollToSection('contact')} className="btn secondary">Contact Me</a>
                        </div>
                    </div>
                    <div className="intro-orb">
                        <AnimatedOrb />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Intro;
