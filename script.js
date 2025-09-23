// Three.js Background Animation
let scene, camera, renderer, particles;

function initThreeJS() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg-canvas'), alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Create particles
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 1000;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 20;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
        color: 0x0071e3,
        size: 0.02,
        transparent: true,
        opacity: 0.6
    });

    particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    camera.position.z = 5;

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    particles.rotation.x += 0.001;
    particles.rotation.y += 0.002;

    renderer.render(scene, camera);
}



// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Smooth scroll to sections
document.querySelectorAll('[data-scroll-to]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(link.dataset.scrollTo);
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: { y: target, offsetY: 80 },
                ease: "power2.inOut"
            });
        }
    });
});

// Hero animations
gsap.set('.hero-title-line', { y: 50, opacity: 0 });
gsap.set('.hero-subtitle', { y: 30, opacity: 0 });
gsap.set('.hero-cta', { y: 30, opacity: 0 });
gsap.set('.hero-image', { y: 100, opacity: 0, scale: 0.8 });

gsap.to('.hero-title-line', {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

gsap.to('.hero-subtitle', {
    y: 0,
    opacity: 1,
    duration: 1,
    delay: 0.5,
    ease: "power3.out"
});

gsap.to('.hero-cta', {
    y: 0,
    opacity: 1,
    duration: 1,
    delay: 0.7,
    ease: "power3.out"
});

gsap.to('.hero-image', {
    y: 0,
    opacity: 1,
    scale: 1,
    duration: 1.2,
    delay: 0.8,
    ease: "power3.out"
});

// Section animations
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Service cards animation
gsap.utils.toArray('.service-card').forEach((card, index) => {
    gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play none none reverse'
        },
        delay: index * 0.1
    });
});

// FAQ items animation
gsap.utils.toArray('.faq-item').forEach((item, index) => {
    gsap.from(item, {
        x: index % 2 === 0 ? -50 : 50,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play none none reverse'
        },
        delay: index * 0.1
    });
});

// About section animation
gsap.from('.about-text', {
    y: 30,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: '.about-text',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    }
});

gsap.from('.about-stats', {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: '.about-stats',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    }
});

gsap.from('.about-image', {
    x: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: '.about-image',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    }
});

// Contact section animation
gsap.from('.contact-info', {
    x: -50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: '.contact-info',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    }
});

gsap.from('.contact-form', {
    x: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    }
});

// Parallax effect for hero image
gsap.to('.hero-image', {
    yPercent: -20,
    ease: "none",
    scrollTrigger: {
        trigger: '.hero-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    }
});

// Magnetic effect for buttons
document.querySelectorAll('.primary-btn, .secondary-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch('/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            // Show success/error message
            const messageDiv = document.createElement('div');
            messageDiv.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 2rem;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                animation: slideInRight 0.3s ease-out;
            `;

            if (result.success) {
                messageDiv.style.background = '#34c759';
                messageDiv.textContent = 'Mensaje enviado exitosamente';
            } else {
                messageDiv.style.background = '#ff3b30';
                messageDiv.textContent = result.message || 'Error al enviar el mensaje';
            }

            document.body.appendChild(messageDiv);

            setTimeout(() => {
                messageDiv.remove();
            }, 5000);

            if (result.success) {
                contactForm.reset();
            }
        } catch (error) {
            console.error('Error:', error);
            const messageDiv = document.createElement('div');
            messageDiv.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 2rem;
                border-radius: 8px;
                background: #ff3b30;
                color: white;
                font-weight: 500;
                z-index: 10000;
                animation: slideInRight 0.3s ease-out;
            `;
            messageDiv.textContent = 'Error al enviar el mensaje';
            document.body.appendChild(messageDiv);

            setTimeout(() => {
                messageDiv.remove();
            }, 5000);
        }
    });
}

// Intersection Observer for performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .faq-item, .about-image').forEach(el => {
    observer.observe(el);
});

// Resize handler
window.addEventListener('resize', () => {
    if (renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initThreeJS();

    // Add loading animation
    gsap.from('body', {
        opacity: 0,
        duration: 0.5,
        ease: "power2.out"
    });
});

// Performance optimization
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            // Update scroll-based animations here if needed
            ticking = false;
        });
        ticking = true;
    }
});
