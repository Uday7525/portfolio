import { useEffect, useRef, useState } from 'react';
import './Skills.css';

const Skills = () => {
    const [visibleElements, setVisibleElements] = useState([]);
    const sectionRef = useRef(null);

    const skills = [
        { name: 'HTML', icon: 'fab fa-html5' },
        { name: 'CSS', icon: 'fab fa-css3-alt' },
        { name: 'JavaScript', icon: 'fab fa-js' },
        { name: 'React JS', icon: 'fab fa-react' },
        { name: 'Node JS', icon: 'fab fa-node' },
        { name: 'MongoDB', icon: 'fas fa-database' },
        { name: 'Tailwind CSS', icon: 'fas fa-wind' },
        { name: 'Git', icon: 'fab fa-git-alt' }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = sectionRef.current?.querySelectorAll('.skill-card');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="skills" id="skills" ref={sectionRef}>
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Technical Skills</h2>
                    <p className="section-subtitle">Technologies I work with</p>
                </div>

                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <div key={index} className="skill-card" data-skill={skill.name.toLowerCase()}>
                            <div className="skill-icon">
                                <i className={skill.icon}></i>
                            </div>
                            <h4 className="skill-name">{skill.name}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
