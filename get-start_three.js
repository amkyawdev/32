/**
 * Three.js - Floating Hearts Animation
 * Creates 3D pink/red hearts that float upwards
 * Optimized for mobile with ~70 particles
 */

(function() {
    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
        75, 
        window.innerWidth / window.innerHeight, 
        0.1, 
        1000
    );
    camera.position.z = 5;
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    
    // Add canvas to container
    const container = document.getElementById('canvas-container');
    if (container) {
        container.appendChild(renderer.domElement);
    }
    
    // Create heart shape
    function createHeartShape() {
        const shape = new THREE.Shape();
        const x = 0, y = 0;
        
        shape.moveTo(x, y + 0.35);
        shape.bezierCurveTo(x, y + 0.35, x - 0.04, y, x - 0.35, y);
        shape.bezierCurveTo(x - 0.55, y, x - 0.55, y + 0.35, x - 0.55, y + 0.35);
        shape.bezierCurveTo(x - 0.55, y + 0.55, x - 0.35, y + 0.77, x, y + 1);
        shape.bezierCurveTo(x + 0.35, y + 0.77, x + 0.55, y + 0.55, x + 0.55, y + 0.35);
        shape.bezierCurveTo(x + 0.55, y + 0.35, x + 0.55, y, x + 0.35, y);
        shape.bezierCurveTo(x + 0.04, y, x, y + 0.35, x, y + 0.35);
        
        return shape;
    }
    
    // Heart Colors
    const heartColors = [
        0xff6b9d, // Pink
        0xff8fb3, // Light pink
        0xff4777, // Hot pink
        0xff7096, // Rose
        0xff3366  // Red pink
    ];
    
    // Create floating hearts
    const hearts = [];
    const heartCount = 70; // Optimized for mobile
    
    // Create heart geometry using extrude
    const heartShape = createHeartShape();
    const extrudeSettings = {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 2
    };
    
    const heartGeometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    heartGeometry.center();
    
    // Create hearts
    for (let i = 0; i < heartCount; i++) {
        const colorIndex = Math.floor(Math.random() * heartColors.length);
        const material = new THREE.MeshPhongMaterial({
            color: heartColors[colorIndex],
            shininess: 50,
            transparent: true,
            opacity: 0.85
        });
        
        const heart = new THREE.Mesh(heartGeometry, material);
        
        // Random position
        heart.position.x = (Math.random() - 0.5) * 10;
        heart.position.y = (Math.random() - 0.5) * 12;
        heart.position.z = (Math.random() - 0.5) * 4;
        
        // Random scale
        const scale = 0.1 + Math.random() * 0.2;
        heart.scale.set(scale, scale, scale);
        
        // Random rotation
        heart.rotation.x = Math.random() * Math.PI;
        heart.rotation.y = Math.random() * Math.PI;
        
        // Store velocity and rotation speed
        heart.userData = {
            velocityY: 0.005 + Math.random() * 0.015,
            rotationSpeedX: (Math.random() - 0.5) * 0.02,
            rotationSpeedY: (Math.random() - 0.5) * 0.02,
            swaySpeed: Math.random() * 2 + 1,
            swayAmount: Math.random() * 0.01
        };
        
        hearts.push(heart);
        scene.add(heart);
    }
    
    // Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    
    // Point Lights
    const pointLight1 = new THREE.PointLight(0xff99aa, 1, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xff6699, 0.8, 100);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);
    
    // Add soft gradient background
    const bgGeometry = new THREE.PlaneGeometry(30, 20);
    const bgMaterial = new THREE.ShaderMaterial({
        uniforms: {
            color1: { value: new THREE.Color(0xffe6ec) },
            color2: { value: new THREE.Color(0xfff0f5) }
        },
        vertexShader: `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform vec3 color1;
            uniform vec3 color2;
            varying vec2 vUv;
            void main() {
                gl_FragColor = vec4(mix(color1, color2, vUv.y), 1.0);
            }
        `
    });
    const bgMesh = new THREE.Mesh(bgGeometry, bgMaterial);
    bgMesh.position.z = -5;
    scene.add(bgMesh);
    
    // Animation
    let time = 0;
    
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;
        
        hearts.forEach(heart => {
            // Float upwards
            heart.position.y += heart.userData.velocityY;
            
            // Sway side to side
            heart.position.x += Math.sin(time * heart.userData.swaySpeed) * heart.userData.swayAmount;
            
            // Rotate
            heart.rotation.x += heart.userData.rotationSpeedX;
            heart.rotation.y += heart.userData.rotationSpeedY;
            
            // Reset position when goes off screen
            if (heart.position.y > 7) {
                heart.position.y = -7;
                heart.position.x = (Math.random() - 0.5) * 10;
            }
        });
        
        renderer.render(scene, camera);
    }
    
    // Start animation
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
})();