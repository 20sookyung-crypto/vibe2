const canvas = document.getElementById('sim-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let center = { x: 0, y: 0 };
let showOrbits = true;

// Define celestial bodies
const sun = { radius: 30, color: '#FCD34D', glow: '#F59E0B' };

const planets = [
    { name: 'Mercury', distance: 70, radius: 4, speed: 0.02, angle: Math.random() * Math.PI * 2, color: '#9CA3AF' },
    { name: 'Venus', distance: 110, radius: 8, speed: 0.015, angle: Math.random() * Math.PI * 2, color: '#FDBA74' },
    { name: 'Earth', distance: 160, radius: 9, speed: 0.01, angle: Math.random() * Math.PI * 2, color: '#60A5FA' },
    { name: 'Mars', distance: 220, radius: 7, speed: 0.008, angle: Math.random() * Math.PI * 2, color: '#F87171' },
    { name: 'Jupiter', distance: 340, radius: 20, speed: 0.004, angle: Math.random() * Math.PI * 2, color: '#D6D3D1' },
    { name: 'Saturn', distance: 480, radius: 17, speed: 0.0025, angle: Math.random() * Math.PI * 2, color: '#FDE047' }
];

// Generate background stars
const stars = [];
for (let i = 0; i < 300; i++) {
    stars.push({
        x: Math.random(),
        y: Math.random(),
        radius: Math.random() * 1.5,
        alpha: Math.random(),
        twinkleSpeed: Math.random() * 0.02
    });
}

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    center.x = width / 2;
    center.y = height / 2;
}

window.addEventListener('resize', resize);
resize();

function drawStars() {
    stars.forEach(star => {
        star.alpha += star.twinkleSpeed;
        if (star.alpha > 1 || star.alpha < 0) star.twinkleSpeed *= -1;
        
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.alpha)})`;
        ctx.fill();
    });
}

function drawSun() {
    ctx.beginPath();
    ctx.arc(center.x, center.y, sun.radius, 0, Math.PI * 2);
    ctx.fillStyle = sun.color;
    ctx.shadowBlur = 40;
    ctx.shadowColor = sun.glow;
    ctx.fill();
    ctx.shadowBlur = 0; // reset shadow
}

function updateAndDrawPlanets() {
    planets.forEach(planet => {
        // Update angle
        planet.angle += planet.speed;

        // Draw orbit
        if (showOrbits) {
            ctx.beginPath();
            ctx.arc(center.x, center.y, planet.distance, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        // Calculate position
        const x = center.x + Math.cos(planet.angle) * planet.distance;
        const y = center.y + Math.sin(planet.angle) * planet.distance;

        // Draw planet
        ctx.beginPath();
        ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
        ctx.fillStyle = planet.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = planet.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Draw Rings for Saturn
        if (planet.name === 'Saturn') {
            ctx.beginPath();
            ctx.ellipse(x, y, planet.radius * 2.2, planet.radius * 0.8, planet.angle, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(253, 224, 71, 0.4)';
            ctx.lineWidth = 4;
            ctx.stroke();
        }
    });
}

function animate() {
    // Clear canvas with slight trail effect
    ctx.fillStyle = 'rgba(11, 14, 20, 0.3)';
    ctx.fillRect(0, 0, width, height);

    drawStars();
    drawSun();
    updateAndDrawPlanets();

    requestAnimationFrame(animate);
}

// Controls
document.getElementById('toggle-orbits').addEventListener('click', () => {
    showOrbits = !showOrbits;
});

document.getElementById('reset-sim').addEventListener('click', () => {
    planets.forEach(p => p.angle = Math.random() * Math.PI * 2);
});

// Start animation
animate();
