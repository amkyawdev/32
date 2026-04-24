# 💕 Wedding Invitation Web Application

A beautiful mobile-first wedding invitation web app featuring Glassmorphism design, 3D Three.js animations, and smooth GSAP animations.

![Wedding Invitation](https://img.shields.io/badge/Version-1.0.0-pink)
![Three.js](https://img.shields.io/badge/Three.js-r128-blue)
![GSAP](https://img.shields.io/badge/GSAP-3.12.2-green)

## ✨ Features

- **3D Animations** - Floating pink hearts with Three.js
- **Glassmorphism UI** - Modern frosted glass effect
- **Smooth Animations** - GSAP-powered text animations
- **Mobile First** - Responsive design for all devices
- **Easy Customization** - Edit text via JavaScript objects

## 📱 Preview

### Index Page (Get Started)
- Three.js floating pink/red hearts (70 particles)
- Heart-shaped envelope button with rotating flower 🌸

### Main Page (Invitation)
- 3D card opening animation
- Two Glassmorphism pages (blur: 15px)
- Page 1: GSAP slide-in with bounce effect
- Page 2: GSAP fade and scale up

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/amkyawdev/32.git
cd 32
```

### 2. Open in Browser
Open `index.html` in your web browser, or start a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .
```

Then visit: `http://localhost:8000`

## 🎨 Customization

### Edit Invitation Text

Edit text in `page-1.js`:

```javascript
const page1Content = {
    title: "You're Invited!",
    subtitle: "to Our Wedding Celebration",
    coupleNames: "John & Jane",
    date: "Saturday, December 25, 2024",
    time: "at 2:00 PM",
    venueName: "Rose Garden Pavilion",
    venueAddress: "123 Love Street, Romance City"
};
```

Edit text in `page-2.js`:

```javascript
const page2Content = {
    title: "Join Our Love Story",
    message: "We would be honored to have you celebrate our special day with us!",
    dressCode: "Dress Code: Elegant Formal",
    // ... more fields
};
```

### Change Colors

Edit in `style.css`:

```css
/* Main gradient background */
body {
    background: linear-gradient(135deg, #ffe6ec 0%, #fff0f5 50%, #fff5ee 100%);
}

/* Gradient background */
.glass-page {
    background: rgba(255, 255, 255, 0.15);
}

/* Heart/Button colors */
.get-started-btn {
    background: linear-gradient(145deg, #ff6b9d, #ff8fb3);
}
```

## 📁 Project Structure

```
wedding-invitation/
├── index.html          # Get Started page
├── main.html         # Invitation page
├── style.css        # Styles (Glassmorphism, animations)
├── get-start_three.js # Three.js floating hearts
├── main_three.js   # Three.js card opening
├── page-1.js       # GSAP slide-in with bounce
└── page-2.js       # GSAP fade & scale up
```

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| [Three.js](https://threejs.org/) | 3D animations |
| [GSAP](https://greensock.com/gsap/) | Smooth animations |
| CSS3 | Glassmorphism, responsive |

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

Made with 💕 for your special day!
