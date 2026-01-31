import React from 'react';

function About({ data }) {
    return (
        <section id="about" className="about">
            <div className="container">
                <h2>About Me</h2>
                <div className="about-content">
                    <p className="bio">{data.bio}</p>
                    <div className="stats">
                        <div className="stat-card">
                            <h3>{data.yearsOfExperience}+</h3>
                            <p>Years Experience</p>
                        </div>
                        <div className="stat-card">
                            <h3>{data.projectsCompleted}+</h3>
                            <p>Projects Completed</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
