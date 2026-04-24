/**
 * Page 1 - GSAP Animation
 * Text slides in from the left with bounce effect
 * Content is stored in a constant object for easy editing
 */

// Content object - EDIT THIS TO CHANGE TEXT
const page1Content = {
    title: "You're Invited!",
    subtitle: "to Our Wedding Celebration",
    coupleNames: "John & Jane",
    date: "Saturday, December 25, 2024",
    time: "at 2:00 PM",
    venueName: "Rose Garden Pavilion",
    venueAddress: "123 Love Street, Romance City"
};

// DOM Elements
const page1ContentEl = document.getElementById('page1-content');

// Populate page 1 content
function populatePage1() {
    if (!page1ContentEl) return;
    
    page1ContentEl.innerHTML = `
        <h1>${page1Content.title}</h1>
        <h2>${page1Content.subtitle}</h2>
        <p class="couple-names">${page1Content.coupleNames}</p>
        <p class="date">${page1Content.date}</p>
        <p class="time">${page1Content.time}</p>
        <p class="venue">📍 ${page1Content.venueName}</p>
        <p class="venue-address">${page1Content.venueAddress}</p>
    `;
}

// GSAP Animation for page 1 content - slide in from left with bounce
function animatePage1Content() {
    if (!page1ContentEl) return;
    
    const elements = page1ContentEl.querySelectorAll('h1, h2, p');
    
    // Reset opacity and position
    gsap.set(elements, {
        opacity: 0,
        x: -80
    });
    
    // Animate each element with bounce
    elements.forEach((el, index) => {
        gsap.to(el, {
            duration: 0.7,
            opacity: 1,
            x: 0,
            ease: "back.out(1.5)",
            delay: index * 0.12
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    populatePage1();
});

// Export for global use
window.page1Content = page1Content;
window.animatePage1Content = animatePage1Content;