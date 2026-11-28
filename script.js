
// ==========================================
// 1. TYPING ANIMATION
// ==========================================

const typingText = document.getElementById("typing-text");

const roles = [
    "AI/ML Enthusiast",
    "CSE Undergraduate",
    "Java Programmer",
    "Tech Explorer"
];

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingText.textContent = currentRole.substring(
            0,
            characterIndex - 1
        );
        characterIndex--;
    } else {
        typingText.textContent = currentRole.substring(
            0,
            characterIndex + 1
        );
        characterIndex++;
    }

    let typingSpeed = isDeleting ? 45 : 100;

    if (!isDeleting && characterIndex === currentRole.length) {
        typingSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
}

typeEffect();


// ==========================================
// 2. MOBILE NAVIGATION MENU
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after clicking a navigation link

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


// ==========================================
// 3. SMOOTH SCROLLING
// ==========================================

const allSectionLinks = document.querySelectorAll('a[href^="#"]');

allSectionLinks.forEach((link) => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// ==========================================
// 4. ACTIVE NAVIGATION ON SCROLL
// ==========================================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);


// ==========================================
// 5. SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .about-right, " +
    ".skill-card, .project-card, .education-card, " +
    ".certificate-card, .contact-card"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// ==========================================
// 6. ANIMATED PARTICLE BACKGROUND
// ==========================================

const canvas = document.getElementById("particles");
const ctx = canvas ? canvas.getContext("2d") : null;

let particles = [];

if (canvas && ctx) {

    function resizeCanvas() {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        createParticles();

    }

    function createParticles() {

        particles = [];

        const particleCount = Math.min(
            Math.floor((canvas.width * canvas.height) / 14000),
            100
        );

        for (let i = 0; i < particleCount; i++) {

            particles.push({

                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,

                size: Math.random() * 2 + 0.5,

                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,

                opacity: Math.random() * 0.5 + 0.2

            });

        }

    }

    function drawParticles() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle) => {

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Keep particles inside the screen

            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;

            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;

            // Draw particle

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(150, 130, 255, ${particle.opacity})`;

            ctx.fill();

        });

        // Connect nearby particles

        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {

                    ctx.beginPath();

                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);

                    ctx.strokeStyle =
                        `rgba(130, 110, 255, ${0.12 * (1 - distance / 120)})`;

                    ctx.lineWidth = 0.7;

                    ctx.stroke();

                }

            }

        }

        requestAnimationFrame(drawParticles);

    }

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    drawParticles();

}


// ==========================================
// 7. UPDATE COPYRIGHT YEAR
// ==========================================

const footerYear = document.querySelector(".footer span");

if (footerYear) {
    footerYear.textContent =
        `© ${new Date().getFullYear()} All Rights Reserved.`;
}


// ==========================================
// 8. CONSOLE MESSAGE
// ==========================================

console.log(
    "%cWelcome to Dipanjan Maity's Portfolio!",
    "color: #9b8cff; font-size: 16px; font-weight: bold;"
);

console.log(
    "%cDesigned & Built with passion.",
    "color: #7daaff; font-size: 12px;"
);
