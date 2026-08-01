/**
 * Mohammed Osman Ali - Developer Portfolio JavaScript
 * Pure Vanilla JavaScript (ES6+) with zero dependencies
 */

document.addEventListener("DOMContentLoaded", () => {
    initParticleCanvas();
    initSpotlight();
    initNavbar();
    initTypingEffect();
    initScrollReveal();
    initProjectFilters();
    initContactForm();
    initModals();
    initBackToTop();
    initYear();
});

/* ==========================================================================
   PARTICLE CANVAS BACKGROUND
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById("particleCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const particleCount = Math.min(Math.floor(width / 25), 45);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 1.8 + 0.8;
            this.alpha = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${this.alpha})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            // Connect close particles with faint lines
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(129, 140, 248, ${0.15 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

/* ==========================================================================
   MOUSE SPOTLIGHT EFFECT
   ========================================================================== */
function initSpotlight() {
    const spotlight = document.getElementById("cursorSpotlight");
    const spotlightCards = document.querySelectorAll(".spotlight-card");

    document.addEventListener("mousemove", (e) => {
        const x = e.clientX;
        const y = e.clientY;

        if (spotlight) {
            spotlight.style.left = `${x}px`;
            spotlight.style.top = `${y}px`;
        }

        spotlightCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const cardX = x - rect.left;
            const cardY = y - rect.top;

            card.style.setProperty("--mouse-x", `${cardX}px`);
            card.style.setProperty("--mouse-y", `${cardY}px`);
        });
    });
}

/* ==========================================================================
   NAVBAR SCROLL & ACTIVE SCROLL-SPY
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById("navbar");
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    // Sticky Navbar blur on scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Mobile Hamburger Toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            navToggle.classList.toggle("open", isOpen);
            navToggle.setAttribute("aria-expanded", isOpen);
            document.body.style.overflow = isOpen ? "hidden" : "";
        });

        // Close menu when clicking link
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                navToggle.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
                document.body.style.overflow = "";
            });
        });
    }

    // Scroll-Spy to highlight active link
    const observerOptions = {
        root: null,
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute("id");
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${currentId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach((section) => sectionObserver.observe(section));
}

/* ==========================================================================
   TYPING EFFECT
   ========================================================================== */
function initTypingEffect() {
    const typedTextEl = document.getElementById("typedText");
    if (!typedTextEl) return;

    const roles = [
        "clean interfaces.",
        "the web.",
        "with JavaScript.",
        "with Python.",
        "sleek UI/UX."
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typedTextEl.textContent = currentRole.substring(0, charIndex);

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentRole.length) {
            speed = 1800; // Pause at end of text
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 300;
        }

        setTimeout(type, speed);
    }

    type();
}

/* ==========================================================================
   SCROLL REVEAL & SKILL ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        ".section-header, .about-card, .stat-card, .skill-card, .service-card, .project-card, .timeline-card-item, .cert-card, .testimonial-card, .contact-card, .contact-form-container"
    );

    revealElements.forEach((el) => el.classList.add("reveal"));

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");

                    // Trigger skill bar animation if it's a skill card
                    if (entry.target.classList.contains("skill-card")) {
                        entry.target.classList.add("active");
                    }
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   PROJECT FILTERING SYSTEM
   ========================================================================== */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach((card) => {
                const category = card.getAttribute("data-category");

                if (filterValue === "all" || category === filterValue) {
                    card.classList.remove("hide");
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    }, 50);
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "translateY(20px)";
                    setTimeout(() => {
                        card.classList.add("hide");
                    }, 300);
                }
            });
        });
    });
}

/* ==========================================================================
   CONTACT FORM & COPY EMAIL TOAST
   ========================================================================== */
function initContactForm() {
    const copyBtn = document.getElementById("copyEmailBtn");
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitFormBtn");

    // Copy Email to Clipboard
    if (copyBtn) {
        copyBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const email = "osmanalimohammed201@gmail.com";
            navigator.clipboard.writeText(email).then(() => {
                showToast("Email address copied to clipboard!");
            }).catch(() => {
                showToast("Failed to copy email. Email: " + email);
            });
        });
    }

    // Contact Form Submit Handler
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                formStatus.textContent = "Please fill in all fields.";
                formStatus.className = "form-status error";
                return;
            }

            // Disable submit button & show loading status
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
            formStatus.textContent = "";

            // Send form data to your email via FormSubmit AJAX API
            fetch("https://formsubmit.co/ajax/osmanalimohammed201@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message
                })
            })
                .then(response => {
                    if (response.ok) {
                        return response.json();
                    }
                    throw new Error("Failed to send message.");
                })
                .then(data => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
                    formStatus.textContent = "Thank you! Your message has been sent successfully.";
                    formStatus.className = "form-status success";
                    contactForm.reset();
                    showToast("Message sent! I will respond shortly.");
                })
                .catch(error => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
                    formStatus.textContent = "Oops! Something went wrong. Please try again later.";
                    formStatus.className = "form-status error";
                    showToast("Failed to send message.");
                });
        });
    }
}

function showToast(message) {
    const toast = document.getElementById("toastNotification");
    const toastMsg = document.getElementById("toastMessage");

    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);
}

/* ==========================================================================
   MODAL SYSTEM (RESUME & PROJECT DETAILS)
   ========================================================================== */
function initModals() {
    const triggers = document.querySelectorAll(".modal-trigger");
    const projectTriggers = document.querySelectorAll(".project-modal-trigger");
    const backdrops = document.querySelectorAll(".modal-backdrop");
    const closeBtns = document.querySelectorAll(".modal-close, .modal-close-btn");

    // Generic Modal Trigger
    triggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const targetModalId = trigger.getAttribute("data-modal");
            const modal = document.getElementById(targetModalId);
            if (modal) openModal(modal);
        });
    });

    // Project Details Modal Trigger with Dynamic Content Populate
    projectTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const modal = document.getElementById("projectModal");
            if (!modal) return;

            const title = trigger.getAttribute("data-title");
            const desc = trigger.getAttribute("data-desc");
            const tech = trigger.getAttribute("data-tech");
            const github = trigger.getAttribute("data-github");
            const demo = trigger.getAttribute("data-demo");

            document.getElementById("modalProjectTitle").textContent = title;
            document.getElementById("modalProjectDesc").textContent = desc;
            document.getElementById("modalProjectTech").textContent = tech;

            const githubBtn = document.getElementById("modalGithubBtn");
            const demoBtn = document.getElementById("modalDemoBtn");

            if (githubBtn) githubBtn.href = github || "#";
            if (demoBtn) demoBtn.href = demo || "#";

            openModal(modal);
        });
    });

    // Close buttons
    closeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            backdrops.forEach((b) => closeModal(b));
        });
    });

    // Backdrop click to close
    backdrops.forEach((backdrop) => {
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) {
                closeModal(backdrop);
            }
        });
    });

    // Escape key to close
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            backdrops.forEach((b) => closeModal(b));
        }
    });

    function openModal(modal) {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal(modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }
}

/* ==========================================================================
   BACK TO TOP & CURRENT YEAR
   ========================================================================== */
function initBackToTop() {
    const backToTop = document.getElementById("backToTop");
    if (!backToTop) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 350) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

function initYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}
