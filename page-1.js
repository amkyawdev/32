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
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Current page state
let currentPage = 1;
const totalPages = 2;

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

// GSAP Animation for page 1 - slide in from left with bounce
function animatePage1() {
    const elements = page1ContentEl.querySelectorAll('h1, h2, p');
    
    // Reset opacity and position
    gsap.set(elements, {
        opacity: 0,
        x: -100
    });
    
    // Animate each element
    elements.forEach((el, index) => {
        gsap.to(el, {
            duration: 0.8,
            opacity: 1,
            x: 0,
            ease: "back.out(1.7)",
            delay: index * 0.15
        });
    });
}

// Show page 1
function showPage1() {
    currentPage = 1;
    
    // Disable prev button for first page
    if (prevBtn) {
        prevBtn.disabled = true;
    }
    
    // Enable next button
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    // Run animation
    animatePage1();
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    populatePage1();
    
    // Add slight delay for animation
    setTimeout(() => {
        showPage1();
    }, 800);
});

// Navigation handler for page 1 to page 2
function goToPage2() {
    if (currentPage !== 1) return;
    
    // Animate out page 1
    const page1Elements = page1ContentEl.querySelectorAll('h1, h2, p');
    gsap.to(page1Elements, {
        duration: 0.4,
        opacity: 0,
        x: -50,
        ease: "power2.in",
        onComplete: () => {
            // Trigger page 2
            if (window.showPage2) {
                window.showPage2();
            }
        }
    });
}

// Button click handlers
if (nextBtn) {
    nextBtn.addEventListener('click', goToPage2);
}

// Export for global use
window.page1Content = page1Content;
window.goToPage1 = showPage1;