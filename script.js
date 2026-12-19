
// ==========================================
// ANISTRUCTURE — BLUE CYBER BLUEPRINT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navigationItems = document.querySelectorAll(".nav-links a");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navigationItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // ======================================
    // ACTIVE NAVIGATION ON SCROLL
    // ======================================

    const sections = document.querySelectorAll("main section[id]");

    function updateNavigation() {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= 150) {

                currentSection = section.id;

            }

        });

        navigationItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateNavigation, {
        passive: true
    });

    updateNavigation();


    // ======================================
    // BACK TO TOP BUTTON
    // ======================================

    const backToTop = document.getElementById("back-to-top");

    function updateBackToTop() {

        if (window.scrollY > 500) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth"
        });

    });

    updateBackToTop();


    // ======================================
    // SCROLL REVEAL ANIMATION
    // ======================================

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealElements = document.querySelectorAll(
        ".portfolio-section .card, " +
        ".section-heading, " +
        ".stat-card, " +
        ".table-wrapper, " +
        ".architecture"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.08
        });

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    // ======================================
    // ANIMATED NETWORK BACKGROUND
    // ======================================

    const canvas = document.getElementById("network");

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let particles = [];

    let width = 0;

    let height = 0;

    let animationId = null;

    const connectionDistance = 135;


    // Resize canvas

    function resizeCanvas() {

        width = window.innerWidth;

        height = window.innerHeight;

        const pixelRatio = Math.min(
            window.devicePixelRatio || 1, 2
        );

        canvas.width = width * pixelRatio;

        canvas.height = height * pixelRatio;

        ctx.setTransform(
            pixelRatio, 0, 0, pixelRatio, 0, 0
        );

        createParticles();

        if (reducedMotion) {

            drawNetwork();

        }

    }


    // Particle object

    class Particle {

        constructor() {

            this.x = Math.random() * width;

            this.y = Math.random() * height;

            this.size = Math.random() * 1.5 + 1;

            this.speedX = (Math.random() - 0.5) * 0.45;

            this.speedY = (Math.random() - 0.5) * 0.45;

        }

        update() {

            this.x += this.speedX;

            this.y += this.speedY;

            if (this.x < 0 || this.x > width) {

                this.speedX *= -1;

                this.x = Math.max(0, Math.min(width, this.x));

            }

            if (this.y < 0 || this.y > height) {

                this.speedY *= -1;

                this.y = Math.max(0, Math.min(height, this.y));

            }

        }

        draw() {

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "rgba(37, 99, 235, 0.25)";

            ctx.fill();

        }

    }


    // Create network particles

    function createParticles() {

        particles = [];

        const particleCount = Math.min(
            75,
            Math.max(15, Math.floor(width / 18))
        );

        for (let i = 0; i < particleCount; i++) {

            particles.push(new Particle());

        }

    }


    // Connect nearby particles

    function connectParticles() {

        for (let a = 0; a < particles.length; a++) {

            for (let b = a + 1; b < particles.length; b++) {

                const dx = particles[a].x - particles[b].x;

                const dy = particles[a].y - particles[b].y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {

                    const opacity =
                        (1 - distance / connectionDistance) * 0.16;

                    ctx.strokeStyle =
                        `rgba(37, 99, 235, ${opacity})`;

                    ctx.lineWidth = 0.7;

                    ctx.beginPath();

                    ctx.moveTo(
                        particles[a].x,
                        particles[a].y
                    );

                    ctx.lineTo(
                        particles[b].x,
                        particles[b].y
                    );

                    ctx.stroke();

                }

            }

        }

    }


    // Draw network

    function drawNetwork() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {

            particle.draw();

        });

        connectParticles();

    }


    // Animation loop

    function animate() {

        particles.forEach(particle => {

            particle.update();

        });

        drawNetwork();

        animationId = requestAnimationFrame(animate);

    }


    // Initialise background

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    if (!reducedMotion) {

        animate();

    }


    // Pause animation when browser tab is hidden

    document.addEventListener("visibilitychange", () => {

        if (reducedMotion) return;

        if (document.hidden) {

            cancelAnimationFrame(animationId);

            animationId = null;

        } else if (animationId === null) {

            animate();

        }

    });


    console.log("Anistructure portfolio successfully loaded.");

});

// ==========================================
// DEAN'S LIST CERTIFICATE POPUP
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const deanModal = document.getElementById("deanModal");

    const openDeanGallery =
        document.getElementById("openDeanGallery");

    const closeDeanGallery =
        document.getElementById("closeDeanGallery");

    if (!deanModal || !openDeanGallery || !closeDeanGallery) {
        return;
    }

    let previousOverflow = "";

    // Open popup

    openDeanGallery.addEventListener("click", () => {

        if (!deanModal.open) {

            previousOverflow = document.body.style.overflow;

            deanModal.showModal();

            document.body.style.overflow = "hidden";

        }

    });

    // Close popup

    closeDeanGallery.addEventListener("click", () => {

        deanModal.close();

    });

    // Close when clicking outside popup

    deanModal.addEventListener("click", (event) => {

        if (event.target === deanModal) {

            deanModal.close();

        }

    });

    // Restore scrolling

    deanModal.addEventListener("close", () => {

        document.body.style.overflow = previousOverflow;

        openDeanGallery.focus();

    });

});

// Mobile Navigation Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
}

// Interactive Robot Speech Bubble
const robotWidget = document.getElementById('robotWidget');
const robotBubble = document.getElementById('robotBubble');
const messages = [
    'Ready to secure code! 🛡️',
    "4x Dean's List! Awesome! 🎓",
    'Validate all user inputs! 🔐',
    'Always use HTTPS / TLS! 🌐',
    'Stay safe online, Anis! 💻'
];
let msgIndex = 0;

if (robotWidget && robotBubble) {
    robotWidget.addEventListener('click', () => {
        msgIndex = (msgIndex + 1) % messages.length;
        robotBubble.textContent = messages[msgIndex];
    });
}

// ==========================================
// CERTIFICATIONS POPUP
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const certModal = document.getElementById("certModal");
    const openCertGallery = document.getElementById("openCertGallery");
    const closeCertGallery = document.getElementById("closeCertGallery");

    if (!certModal || !openCertGallery || !closeCertGallery) return;

    let previousOverflow = "";

    openCertGallery.addEventListener("click", () => {
        if (!certModal.open) {
            previousOverflow = document.body.style.overflow;
            certModal.showModal();
            document.body.style.overflow = "hidden";
        }
    });

    closeCertGallery.addEventListener("click", () => {
        certModal.close();
    });

    certModal.addEventListener("click", (event) => {
        if (event.target === certModal) {
            certModal.close();
        }
    });

    certModal.addEventListener("close", () => {
        document.body.style.overflow = previousOverflow;
        openCertGallery.focus();
    });
});

// ==========================================
// LEADERSHIP & UNIVERSITY CERTIFICATES POPUP
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const uniCertModal = document.getElementById("uniCertModal");
    const openUniCertGallery = document.getElementById("openUniCertGallery");
    const closeUniCertGallery = document.getElementById("closeUniCertGallery");

    if (!uniCertModal || !openUniCertGallery || !closeUniCertGallery) return;

    let previousOverflow = "";

    openUniCertGallery.addEventListener("click", () => {
        if (!uniCertModal.open) {
            previousOverflow = document.body.style.overflow;
            uniCertModal.showModal();
            document.body.style.overflow = "hidden";
        }
    });

    closeUniCertGallery.addEventListener("click", () => {
        uniCertModal.close();
    });

    uniCertModal.addEventListener("click", (event) => {
        if (event.target === uniCertModal) {
            uniCertModal.close();
        }
    });

    uniCertModal.addEventListener("close", () => {
        document.body.style.overflow = previousOverflow;
        openUniCertGallery.focus();
    });
});

// ==========================================
// WATER INTAKE REMINDER APP POPUP
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const waterAppModal = document.getElementById("waterAppModal");
    const openWaterAppGallery = document.getElementById("openWaterAppGallery");
    const closeWaterAppGallery = document.getElementById("closeWaterAppGallery");

    if (!waterAppModal || !openWaterAppGallery || !closeWaterAppGallery) return;

    let previousOverflow = "";

    openWaterAppGallery.addEventListener("click", () => {
        if (!waterAppModal.open) {
            previousOverflow = document.body.style.overflow;
            waterAppModal.showModal();
            document.body.style.overflow = "hidden";
        }
    });

    closeWaterAppGallery.addEventListener("click", () => {
        waterAppModal.close();
    });

    waterAppModal.addEventListener("click", (event) => {
        if (event.target === waterAppModal) {
            waterAppModal.close();
        }
    });

    waterAppModal.addEventListener("close", () => {
        document.body.style.overflow = previousOverflow;
        openWaterAppGallery.focus();
    });
});

// ==========================================
// CAREER RESEARCH EVIDENCE POPUP
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const careerModal = document.getElementById("careerModal");
    const openCareerGallery = document.getElementById("openCareerGallery");
    const closeCareerGallery = document.getElementById("closeCareerGallery");

    if (!careerModal || !openCareerGallery || !closeCareerGallery) return;

    let previousOverflow = "";

    openCareerGallery.addEventListener("click", () => {
        if (!careerModal.open) {
            previousOverflow = document.body.style.overflow;
            careerModal.showModal();
            document.body.style.overflow = "hidden";
        }
    });

    closeCareerGallery.addEventListener("click", () => {
        careerModal.close();
    });

    careerModal.addEventListener("click", (event) => {
        if (event.target === careerModal) {
            careerModal.close();
        }
    });

    careerModal.addEventListener("close", () => {
        document.body.style.overflow = previousOverflow;
        openCareerGallery.focus();
    });
});