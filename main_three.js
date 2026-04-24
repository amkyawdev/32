/**
 * Three.js - Card Opening Animation for Click-to-Open Design
 * Creates buttons that open glassmorphism pages with smooth animation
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
    
    // Create decorative 3D elements (floating hearts around buttons)
    const heartGroup = new THREE.Group();
    
    // Heart shape
    function createHeartShape() {
        const shape = new THREE.Shape();
        shape.moveTo(0, 0.35);
        shape.bezierCurveTo(0, 0.35, -0.04, 0, -0.35, 0);
        shape.bezierCurveTo(-0.55, 0, -0.55, 0.35, -0.55, 0.35);
        shape.bezierCurveTo(-0.55, 0.55, -0.35, 0.77, 0, 1);
        shape.bezierCurveTo(0.35, 0.77, 0.55, 0.55, 0.55, 0.35);
        shape.bezierCurveTo(0.55, 0.35, 0.55, 0, 0.35, 0);
        shape.bezierCurveTo(0.04, 0, 0, 0.35, 0, 0.35);
        return shape;
    }
    
    const heartGeometry = new THREE.ExtrudeGeometry(createHeartShape(), {
        depth: 0.05,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2
    });
    heartGeometry.center();
    
    // Create floating hearts
    const colors = [0xff6b9d, 0xff8fb3, 0xff4777, 0xff7096];
    const hearts = [];
    
    for (let i = 0; i < 20; i++) {
        const material = new THREE.MeshPhongMaterial({
            color: colors[i % colors.length],
            transparent: true,
            opacity: 0.6 + Math.random() * 0.3,
            shininess: 80
        });
        
        const heart = new THREE.Mesh(heartGeometry, material);
        heart.position.set(
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 2
        );
        
        const scale = 0.15 + Math.random() * 0.15;
        heart.scale.set(scale, scale, scale);
        
        heart.userData = {
            velocityY: 0.002 + Math.random() * 0.008,
            rotationSpeed: (Math.random() - 0.5) * 0.03,
            originalY: heart.position.y
        };
        
        hearts.push(heart);
        scene.add(heart);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.4);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0xff6b9d, 0.3, 100);
    pointLight.position.set(0, 0, 3);
    scene.add(pointLight);
    
    // Animation loop
    let time = 0;
    
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;
        
        hearts.forEach(heart => {
            heart.position.y += heart.userData.velocityY;
            heart.rotation.y += heart.userData.rotationSpeed;
            
            // Reset position
            if (heart.position.y > 4) {
                heart.position.y = -4;
            }
            
            // Floating effect
            heart.position.y = heart.userData.originalY + 
                Math.sin(time * 1.5 + heart.position.x) * 0.2;
        });
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
})();

// ===== Page Open/Close Functions with GSAP =====
document.addEventListener('DOMContentLoaded', () => {
    const card1Btn = document.getElementById('card1-btn');
    const card2Btn = document.getElementById('card2-btn');
    const page1 = document.querySelector('.page-1');
    const page2 = document.querySelector('.page-2');
    const closePage1 = document.getElementById('closePage1');
    const closePage2 = document.getElementById('closePage2');
    const buttonsRow = document.querySelector('.buttons-row');
    
    // Current open page
    let openPage = null;
    
    // Open Page 1 with animation
    if (card1Btn && page1) {
        card1Btn.addEventListener('click', () => {
            if (openPage === 'page1') return;
            
            closeOtherPage();
            
            openPage = 'page1';
            
            // Hide buttons row, show page
            gsap.to(buttonsRow, {
                duration: 0.3,
                scale: 0,
                opacity: 0,
                ease: "back.in(1.7)"
            });
            
            gsap.fromTo(page1, 
                { 
                    scale: 0.8, 
                    opacity: 0,
                    rotationX: 10,
                    y: 30
                },
                {
                    duration: 0.5,
                    scale: 1,
                    opacity: 1,
                    rotationX: 0,
                    y: 0,
                    ease: "back.out(1.7)",
                    delay: 0.2
                }
            );
            
            // Animate page content if page-1.js loaded
            if (window.animatePage1Content) {
                setTimeout(() => window.animatePage1Content(), 600);
            }
        });
    }
    
    // Open Page 2 with animation
    if (card2Btn && page2) {
        card2Btn.addEventListener('click', () => {
            if (openPage === 'page2') return;
            
            closeOtherPage();
            
            openPage = 'page2';
            
            // Hide buttons row, show page
            gsap.to(buttonsRow, {
                duration: 0.3,
                scale: 0,
                opacity: 0,
                ease: "back.in(1.7)"
            });
            
            gsap.fromTo(page2, 
                { 
                    scale: 0.8, 
                    opacity: 0,
                    rotationX: 10,
                    y: 30
                },
                {
                    duration: 0.5,
                    scale: 1,
                    opacity: 1,
                    rotationX: 0,
                    y: 0,
                    ease: "back.out(1.7)",
                    delay: 0.2
                }
            );
            
            // Animate page content if page-2.js loaded
            if (window.animatePage2Content) {
                setTimeout(() => window.animatePage2Content(), 600);
            }
        });
    }
    
    // Close Page 1
    if (closePage1) {
        closePage1.addEventListener('click', closePage1Func);
    }
    
    // Close Page 2
    if (closePage2) {
        closePage2.addEventListener('click', closePage2Func);
    }
    
    function closePage1Func() {
        if (openPage !== 'page1') return;
        
        gsap.to(page1, {
            duration: 0.4,
            scale: 0.9,
            opacity: 0,
            y: -20,
            ease: "power2.in",
            onComplete: () => {
                showButtons();
            }
        });
        openPage = null;
    }
    
    function closePage2Func() {
        if (openPage !== 'page2') return;
        
        gsap.to(page2, {
            duration: 0.4,
            scale: 0.9,
            opacity: 0,
            y: -20,
            ease: "power2.in",
            onComplete: () => {
                showButtons();
            }
        });
        openPage = null;
    }
    
    function closeOtherPage() {
        if (openPage === 'page1' && page1) {
            gsap.to(page1, { duration: 0.2, opacity: 0 });
        } else if (openPage === 'page2' && page2) {
            gsap.to(page2, { duration: 0.2, opacity: 0 });
        }
    }
    
    function showButtons() {
        gsap.to(buttonsRow, {
            duration: 0.4,
            scale: 1,
            opacity: 1,
            ease: "back.out(1.7)"
        });
    }
    
    // Add hover animations to buttons
    if (buttonsRow) {
        const buttons = buttonsRow.querySelectorAll('.card-button');
        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                gsap.to(btn, { 
                    duration: 0.3, 
                    scale: 1.08,
                    y: -3,
                    ease: "power2.out"
                });
            });
            
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, { 
                    duration: 0.3, 
                    scale: 1,
                    y: 0,
                    ease: "power2.out"
                });
            });
            
            // Touch animation
            btn.addEventListener('touchstart', () => {
                gsap.to(btn, { duration: 0.1, scale: 0.95 });
            });
            
            btn.addEventListener('touchend', () => {
                gsap.to(btn, { duration: 0.2, scale: 1 });
            });
        });
    }
});