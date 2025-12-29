import ReactGA from 'react-ga4';

// Initialize Google Analytics
export const initGA = (measurementId) => {
    if (measurementId && measurementId !== 'YOUR_MEASUREMENT_ID') {
        ReactGA.initialize(measurementId);
        console.log('Google Analytics initialized');
    }
};

// Track page views
export const trackPageView = (path) => {
    ReactGA.send({ hitType: 'pageview', page: path });
};

// Track custom events
export const trackEvent = (category, action, label) => {
    ReactGA.event({
        category: category,
        action: action,
        label: label,
    });
};

// Specific tracking functions
export const trackProjectClick = (projectName) => {
    trackEvent('Project', 'Demo Click', projectName);
};

export const trackSocialClick = (platform) => {
    trackEvent('Social Media', 'Click', platform);
};

export const trackContactSubmit = () => {
    trackEvent('Contact', 'Form Submit', 'Contact Form');
};

export const trackSectionView = (sectionName) => {
    trackEvent('Navigation', 'Section View', sectionName);
};
