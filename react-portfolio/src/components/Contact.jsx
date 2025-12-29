import { useState } from 'react';
import { trackSocialClick, trackContactSubmit } from '../utils/analytics';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [focusedField, setFocusedField] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.name && formData.email && formData.subject && formData.message) {
            trackContactSubmit();
            alert('Thank you for your message! I will get back to you soon.');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
            alert('Please fill in all fields.');
        }
    };

    const contactDetails = [
        {
            icon: 'fas fa-envelope',
            title: 'Email',
            value: 'udaypalsam55@gmail.com',
            link: 'mailto:udaypalsam55@gmail.com'
        },
        {
            icon: 'fas fa-phone',
            title: 'Phone',
            value: '+91 9347001388',
            link: 'tel:+919347001388'
        },
        {
            icon: 'fas fa-map-marker-alt',
            title: 'Location',
            value: 'Hyderabad, Telangana, India',
            link: null
        }
    ];

    const socialLinks = [
        { icon: 'fab fa-github', link: 'https://github.com/Uday7525', label: 'GitHub' },
        { icon: 'fab fa-linkedin', link: 'https://www.linkedin.com/in/uday-palsam-b8571b271/', label: 'LinkedIn' },
        { icon: 'fab fa-instagram', link: 'https://www.instagram.com/__udayyy__27/', label: 'Instagram' },
        { icon: 'fab fa-codepen', link: '#', label: 'CodePen' }
    ];

    return (
        <section className="contact" id="contact">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle">Let's work together on your next project</p>
                </div>

                <div className="contact-content">
                    <div className="contact-info">
                        <h3 className="contact-info-title">Let's Connect</h3>
                        <p className="contact-info-text">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                        </p>

                        <div className="contact-details">
                            {contactDetails.map((detail, index) => (
                                <div key={index} className="contact-item">
                                    <div className="contact-icon">
                                        <i className={detail.icon}></i>
                                    </div>
                                    <div className="contact-text">
                                        <h4>{detail.title}</h4>
                                        {detail.link ? (
                                            <a href={detail.link}>{detail.value}</a>
                                        ) : (
                                            <p>{detail.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="social-links">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.link}
                                    className="social-link"
                                    aria-label={social.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackSocialClick(social.label)}
                                >
                                    <i className={social.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('name')}
                                onBlur={() => setFocusedField('')}
                                required
                            />
                            <span className={`form-line ${focusedField === 'name' || formData.name ? 'active' : ''}`}></span>
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('email')}
                                onBlur={() => setFocusedField('')}
                                required
                            />
                            <span className={`form-line ${focusedField === 'email' || formData.email ? 'active' : ''}`}></span>
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('subject')}
                                onBlur={() => setFocusedField('')}
                                required
                            />
                            <span className={`form-line ${focusedField === 'subject' || formData.subject ? 'active' : ''}`}></span>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('message')}
                                onBlur={() => setFocusedField('')}
                                required
                            ></textarea>
                            <span className={`form-line ${focusedField === 'message' || formData.message ? 'active' : ''}`}></span>
                        </div>

                        <button type="submit" className="btn btn-primary btn-submit">
                            <span>Send Message</span>
                            <i className="fas fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
