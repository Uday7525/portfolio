import { useEffect, useRef } from 'react';
import './About.css';

const About = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.2 }
        );

        const elements = sectionRef.current?.querySelectorAll('.about-intro, .about-details');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="about" id="about" ref={sectionRef}>
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">About Me</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="about-content">
                    <div className="about-intro">
                        <h3 className="intro-text">
                            Passionate <span className="highlight">Frontend Developer</span> creating
                            exceptional digital experiences
                        </h3>
                    </div>

                    <div className="about-details">
                        <p className="detail-text">
                            With expertise in modern web technologies, I transform creative ideas into engaging,
                            responsive web applications. My focus is on writing <span className="highlight">clean, maintainable code</span> while
                            delivering user experiences that make a lasting impact.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
