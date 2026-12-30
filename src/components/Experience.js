import React from 'react';

function Experience({ experiences }) {
    const ExperienceCard = ({ exp }) => (
        <div className="experience-card">
            <div className="exp-header">
                <div>
                    <h4>{exp.company}</h4>
                    <h5>{exp.title}</h5>
                    <p className="location">{exp.location}</p>
                </div>
                <p className="period">{exp.period}</p>
            </div>
        </div>
    );

    return (
        <section id="experience" className="experience">
            <div className="container">
                <div className="experience-timeline">
                    <h2>Work Experience</h2>
                    {experiences.map((exp, index) => (
                        <ExperienceCard key={index} exp={exp} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
