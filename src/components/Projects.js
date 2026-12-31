import React from 'react';

function Projects({ projects }) {
    const ProjectCard = ({ project }) => {
        const isLiveLink = project.githubUrl.includes('vercel.app') || project.githubUrl.includes('netlify.app');
        const linkText = isLiveLink ? 'Live →' : 'GitHub →';
        
        return (
            <div className="project-card">
                <div className="project-image">
                    <img src={project.image} alt={project.title} />
                </div>
                <div className="project-info">
                    <div className="project-header">
                        <h3>{project.title}</h3>
                        <a href={project.githubUrl} className="btn-link" target="_blank" rel="noopener noreferrer">{linkText}</a>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section id="projects" className="projects">
            <div className="container">
                <div className="projects-wrapper">
                    <h2>Projects</h2>
                    <div className="project-grid">
                        {projects.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Projects;
