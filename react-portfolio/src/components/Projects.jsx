import { useState, useEffect, useRef } from 'react';
import { trackProjectClick } from '../utils/analytics';
import './Projects.css';

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [visibleProjects, setVisibleProjects] = useState([]);
    const sectionRef = useRef(null);

    const projects = [
        {
            id: 1,
            title: 'DevTinder',
            description: 'A Tinder-like application for developers to connect, collaborate, and network with fellow developers',
            image: '/project_devtinder.png',
            tags: ['React', 'Node.js', 'MongoDB'],
            category: 'web',
            demoLink: 'http://13.53.212.82/',
            codeLink: '#'
        },
        {
            id: 2,
            title: 'Jobby App',
            description: 'A comprehensive job search platform with advanced filters, job listings, and application tracking',
            image: '/project_jobby.png',
            tags: ['React', 'Node.js', 'SQL'],
            category: 'web',
            demoLink: 'https://udaypals75.ccbp.tech/',
            codeLink: '#'
        },
        {
            id: 3,
            title: 'NxtWatch',
            description: 'A YouTube-like video streaming platform with trending videos, playlists, and user authentication',
            image: '/project_nxtwatch.png',
            tags: ['React', 'Tailwind CSS', 'API'],
            category: 'web',
            demoLink: 'https://udaynxtwatch27.ccbp.tech',
            codeLink: '#'
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleProjects((prev) => [...prev, entry.target]);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const projectCards = sectionRef.current?.querySelectorAll('.project-card');
        projectCards?.forEach((card) => observer.observe(card));

        return () => observer.disconnect();
    }, [activeFilter]);

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    return (
        <section className="projects" id="projects" ref={sectionRef}>
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="section-subtitle">A showcase of my recent work</p>
                </div>

                <div className="project-filters">
                    {['all', 'web', 'design', 'mobile'].map((filter) => (
                        <button
                            key={filter}
                            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter === 'all' ? 'All' : filter === 'web' ? 'Web Apps' : filter === 'design' ? 'UI/UX' : 'Mobile'}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project) => (
                        <div key={project.id} className="project-card fade-in" data-category={project.category}>
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-overlay">
                                    <div className="project-links">
                                        <a
                                            href={project.demoLink}
                                            className="project-link"
                                            aria-label="View Live Demo"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => trackProjectClick(project.title)}
                                        >
                                            <i className="fas fa-external-link-alt"></i>
                                        </a>
                                        <a href={project.codeLink} className="project-link" aria-label="View Code" target="_blank" rel="noopener noreferrer">
                                            <i className="fab fa-github"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="project-info">
                                <div className="project-tags">
                                    {project.tags.map((tag, index) => (
                                        <span key={index} className="tag">{tag}</span>
                                    ))}
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
