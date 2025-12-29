import { useState, useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
    const [typedText, setTypedText] = useState('');
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const particlesRef = useRef(null);

    const phrases = [
        'Frontend Developer',
        'React Developer',
        'MERN Stack Developer'
    ];

    useEffect(() => {
        const currentPhrase = phrases[phraseIndex];
        const typingSpeed = isDeleting ? 50 : 100;

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setTypedText(currentPhrase.substring(0, typedText.length + 1));
                if (typedText === currentPhrase) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setTypedText(currentPhrase.substring(0, typedText.length - 1));
                if (typedText === '') {
                    setIsDeleting(false);
                    setPhraseIndex((phraseIndex + 1) % phrases.length);
                }
            }
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [typedText, isDeleting, phraseIndex]);

    useEffect(() => {
        // Create particles
        const particlesContainer = particlesRef.current;
        if (particlesContainer) {
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 15 + 's';
                particle.style.animationDuration = (15 + Math.random() * 10) + 's';
                particlesContainer.appendChild(particle);
            }
        }
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop - 80;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
    };

    return (
        <section className="hero" id="home">
            <div className="animated-bg">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>
            <div className="particles" ref={particlesRef}></div>

            <div className="hero-content">
                <div className="hero-text">
                    <h1 className="hero-title">
                        Hi, I'm <span className="gradient-text">Uday</span>
                    </h1>
                    <h2 className="hero-subtitle">
                        <span className="typing-text">{typedText}</span>
                        <span className="cursor">|</span>
                    </h2>
                    <p className="hero-description">
                        Crafting beautiful, responsive, and user-friendly web experiences with modern technologies
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
                            <span>View My Work</span>
                            <i className="fas fa-arrow-right"></i>
                        </button>
                        <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
                            <span>Get In Touch</span>
                            <i className="fas fa-envelope"></i>
                        </button>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="image-wrapper">
                        <div className="image-glow"></div>
                        <img src="/profile_photo.jpg" alt="Palsam Uday" />
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
                <p>Scroll Down</p>
            </div>
        </section>
    );
};

export default Hero;
