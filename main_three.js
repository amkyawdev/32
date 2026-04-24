/**
 * Three.js - Card Opening Animation
 * Creates a 3D card opening effect like a physical invitation card
 */

(function() {
    // Check if we're on the main page
    const canvasContainer = document.getElementById('three-canvas');
    if (!canvasContainer) return;
    
    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
        75, 
        window.innerWidth / window.innerHeight, 
        0.1, 
        1000
    );
    camera.position.set(0, 0, 5);
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    
    canvasContainer.appendChild(renderer.domElement);
    
    // Create card (envelope) geometry
    const cardGroup = new THREE.Group();
    
    // Card dimensions
    const cardWidth = 3.5;
    const cardHeight = 2.5;
    const cardDepth = 0.02;
    
    // Card material with gradient
    const cardMaterial = new THREE.MeshPhongMaterial({
        color: 0xfff0f5,
        side: THREE.DoubleSide
    });
    
    // Create card base
    const cardGeometry = new THREE.BoxGeometry(cardWidth, cardHeight, cardDepth);
    const card = new THREE.Mesh(cardGeometry, cardMaterial);
    cardGroup.add(card);
    
    // Add decorative border
    const borderGeometry = new THREE.BoxGeometry(
        cardWidth - 0.1, 
        cardHeight - 0.1, 
        cardDepth + 0.01
    );
    const borderMaterial = new THREE.MeshPhongMaterial({
        color: 0xff6b9d,
        transparent: true,
        opacity: 0.3
    });
    const border = new THREE.Mesh(borderGeometry, borderMaterial);
    cardGroup.add(border);
    
    // Position card group
    cardGroup.position.set(0, 0, 0);
    scene.add(cardGroup);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0xff6b9d, 0.3, 100);
    pointLight.position.set(0, 0, 3);
    scene.add(pointLight);
    
    // Animation variables
    let isCardOpen = false;
    let cardAnimationProgress = 0;
    
    // Card opening animation
    function animateCardOpening() {
        if (cardAnimationProgress < 1) {
            cardAnimationProgress += 0.02;
            
            // Rotate card to simulate opening
            const angle = cardAnimationProgress * Math.PI * 0.8;
            cardGroup.rotation.x = -angle * 0.3;
            cardGroup.rotation.y = angle * 0.5;
            
            // Scale effect
            const scale = 1 + cardAnimationProgress * 0.3;
            cardGroup.scale.set(scale, scale, scale);
            
            requestAnimationFrame(animateCardOpening);
        }
    }
    
    // Start card opening animation on load
    setTimeout(animateCardOpening, 500);
    
    // Particle effects around card
    const particles = [];
    const particleCount = 30;
    const particleGeometry = new THREE.SphereGeometry(0.03, 8, 8);
    const particleMaterial = new THREE.MeshPhongMaterial({
        color: 0xff6b9d,
        transparent: true,
        opacity: 0.6
    });
    
    for (let i = 0; i < particleCount; i++) {
        const particle = new THREE.Mesh(particleGeometry, particleMaterial.clone());
        particle.position.set(
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 2
        );
        particle.userData = {
            originalY: particle.position.y,
            speed: 0.01 + Math.random() * 0.02,
            offset: Math.random() * Math.PI * 2
        };
        particles.push(particle);
        scene.add(particle);
    }
    
    // Animation loop
    let time = 0;
    
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;
        
        // Animate particles
        particles.forEach(particle => {
            particle.position.y = particle.userData.originalY + 
                Math.sin(time * 2 + particle.userData.offset) * 0.3;
            particle.rotation.x += 0.01;
            particle.rotation.y += 0.01;
        });
        
        // Subtle card floating animation
        if (!isCardOpen) {
            cardGroup.position.y = Math.sin(time) * 0.05;
        }
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
    // Expose functions for page navigation
    window.cardThreeJS = {
        openCard: function() {
            isCardOpen = true;
            animateCardOpening();
        },
        closeCard: function() {
            isCardOpen = false;
            cardAnimationProgress = 0;
            cardGroup.rotation.set(0, 0, 0);
            cardGroup.scale.set(1, 1, 1);
        }
    };
    
})();