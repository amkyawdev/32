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
const page2Container = document.querySelector('.page-2');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Current page state
let currentPage = 1;
const totalPages = 2;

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

// GSAP Animation for page 2 - fade and scale up
function animatePage2() {
    const elements = page2ContentEl.querySelectorAll('h1, p, .details, .rsvp-info');
    
    // Reset opacity and scale
    gsap.set(elements, {
        opacity: 0,
        scale: 0.8
    });
    
    // Animate each element with stagger
    gsap.to(elements, {
        duration: 0.6,
        opacity: 1,
        scale: 1,
        ease: "power2.out",
        stagger: 0.1,
        delay: 0.2
    });
}

// Show page 2
function showPage2() {
    currentPage = 2;
    
    // Enable prev button
    if (prevBtn) {
        prevBtn.disabled = false;
    }
    
    // Disable next button for last page
    if (nextBtn) {
        nextBtn.disabled = true;
    }
    
    // Make page 2 visible
    if (page2Container) {
        page2Container.style.opacity = '1';
        page2Container.style.pointerEvents = 'auto';
    }
    
    // Run animation
    animatePage2();
}

// Go back to page 1
function goBackToPage1() {
    if (currentPage !== 2) return;
    
    // Animate out page 2
    const page2Elements = page2ContentEl.querySelectorAll('h1, p, .details, .rsvp-info');
    gsap.to(page2Elements, {
        duration: 0.4,
        opacity: 0,
        scale: 0.8,
        ease: "power2.in",
        onComplete: () => {
            // Hide page 2
            if (page2Container) {
                page2Container.style.opacity = '0';
                page2Container.style.pointerEvents = 'none';
            }
            
            // Show page 1
            if (window.goToPage1) {
                window.goToPage1();
            }
        }
    });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    populatePage2();
});

// Button click handlers
if (prevBtn) {
    prevBtn.addEventListener('click', goBackToPage1);
}

// Export for global use
window.page2Content = page2Content;
window.showPage2 = showPage2;