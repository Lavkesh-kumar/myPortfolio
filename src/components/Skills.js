import React from 'react';

function Skills({ skills }) {
    const getIcon = (skill) => {
        const iconMap = {
            'C/C++': '⚙️', 'Python': '🐍', 'SQL': '🗄️', 'Java': '☕', 'JavaScript': '⚡', 'TypeScript': '📘',
            'HTML5 & CSS3': '🎨', 'React.js': '⚛️', 'Node.js': '🟢', 'Express.js': '🚀', 'REST APIs': '🔌',
            'PyTorch': '🔥', 'TensorFlow': '🧠', 'scikit-learn': '📊', 'OpenCV': '👁️',
            'Git & GitHub': '🐙', 'AWS': '☁️', 'AWS CDK': '🏗️', 'Linux': '🐧', 'VS Code': '💻', 'IntelliJ IDEA': '🎯',
            'DSA': '📖', 'OOPs': '🏗️', 'DBMS': '🗄️', 'Machine Learning': '🤖', 'Deep Learning': '🧠', 'NLP': '💬'
        };
        return iconMap[skill] || '✨';
    };

    const SkillRow = ({ title, skillList }) => (
        <div className="skill-row">
            <h4 className="skill-category">{title}</h4>
            <div className="skill-list">
                {skillList.map((skill, index) => (
                    <span key={index} className="skill-badge">
                        <span className="skill-icon">{getIcon(skill)}</span>
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );

    return (
        <section id="skills" className="tech-stack">
            <div className="container">
                <div className="skills-container">
                    <h2>Skills & Technologies</h2>
                    <SkillRow title="Languages" skillList={skills.languages} />
                    <SkillRow title="Web" skillList={skills.web} />
                    <SkillRow title="Tools" skillList={skills.tools} />
                    <SkillRow title="Concepts" skillList={skills.concepts} />
                    <SkillRow title="Machine Learning" skillList={skills.ml} />
                </div>
            </div>
        </section>
    );
}

export default Skills;
