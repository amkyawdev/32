/**
 * Page 2 - GSAP Animation
 * Text fades and scales up smoothly
 * Content is stored in a constant object for easy editing
 */

// Content object - EDIT THIS TO CHANGE TEXT
const page2Content = {
    title: "Join Our Love Story",
    message: "We would be honored to have you celebrate our special day with us!",
    dressCode: "Dress Code: Elegant Formal",
    attire: "Wear your best outfit in soft pastel colors 💐",
    rsvp: "Please RSVP by December 1, 2024",
    contact: "📧 rsvp@wedding.com",
    giftMessage: "Your presence is the best gift! But if you wish to honor us, a gift card is appreciated.",
    footer: "See you at the celebration! 💕"
};

// DOM Elements
const page2ContentEl = document.getElementById('page2-content');

// Populate page 2 content
function populatePage2() {
    if (!page2ContentEl) return;
    
    page2ContentEl.innerHTML = `
        <h1>${page2Content.title}</h1>
        <p class="message">${page2Content.message}</p>
        <div class="details">
            <p class="dress-code">${page2Content.dressCode}</p>
            <p class="attire">${page2Content.attire}</p>
        </div>
        <div class="rsvp-info">
            <p class="rsvp">${page2Content.rsvp}</p>
            <p class="contact">${page2Content.contact}</p>
        </div>
        <p class="gift-message">${page2Content.giftMessage}</p>
        <p class="footer">${page2Content.footer}</p>
    `;
}

// GSAP Animation for page 2 content - fade and scale up
function animatePage2Content() {
    if (!page2ContentEl) return;
    
    const elements = page2ContentEl.querySelectorAll('h1, p, .details, .rsvp-info');
    
    // Reset opacity and scale
    gsap.set(elements, {
        opacity: 0,
        scale: 0.8,
        y: 20
    });
    
    // Animate each element with stagger
    gsap.to(elements, {
        duration: 0.6,
        opacity: 1,
        scale: 1,
        y: 0,
        ease: "back.out(1.3)",
        stagger: 0.08,
        delay: 0.1
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    populatePage2();
});

// Export for global use
window.page2Content = page2Content;
window.animatePage2Content = animatePage2Content;