/* ==========================================================================
   Balaji Fast Food - Main Execution & Animations Coordinator
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Preloader Handler
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                preloader.style.opacity = "0";
                setTimeout(() => {
                    preloader.style.display = "none";
                    // Trigger Hero GSAP animations once loaded
                    triggerHeroAnimations();
                }, 500);
            }, 600); // Small delay for visual pleasure
        });
        
        // Fallback in case load event doesn't fire
        setTimeout(() => {
            if (preloader.style.display !== "none") {
                preloader.style.opacity = "0";
                setTimeout(() => {
                    preloader.style.display = "none";
                    triggerHeroAnimations();
                }, 500);
            }
        }, 3000);
    }

    // 2. Navbar Scroll Style toggle
    const navbar = document.querySelector(".navbar-custom");
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        if (window.scrollY > 400) {
            scrollTopBtn.classList.add("visible");
        } else {
            scrollTopBtn.classList.remove("visible");
        }
    });

    // 3. Scroll to Top Action
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // 4. Initialize AOS (Animate On Scroll)
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 800,
            easing: "ease-in-out",
            once: true,
            mirror: false
        });
    }

    // 5. Initialize Swiper Slider (Hero & Testimonials)
    if (typeof Swiper !== "undefined") {
        // Hero Slider
        new Swiper(".hero-slider", {
            loop: true,
            effect: "fade",
            fadeEffect: { crossFade: true },
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            speed: 1000
        });

        // Testimonial Slider
        new Swiper(".testimonial-slider", {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }

    // 6. Live Counters Count-Up Animation
    const counters = document.querySelectorAll(".counter-num");
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute("data-target"), 10);
                    const suffix = counter.getAttribute("data-suffix") || "";
                    let count = 0;
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // ~60fps

                    const updateCount = () => {
                        count += increment;
                        if (count < target) {
                            counter.innerText = Math.ceil(count) + suffix;
                            requestAnimationFrame(updateCount);
                        } else {
                            counter.innerText = target + suffix;
                        }
                    };

                    updateCount();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // 7. Dynamic Greeting in Footer / Timings Check
    const timingBadge = document.getElementById("timing-status");
    if (timingBadge) {
        const checkOpenStatus = () => {
            const now = new Date();
            const hour = now.getHours();
            const minute = now.getMinutes();
            const time = hour + minute / 60;

            // Opening Hours: 11:30 AM (11.5) to 11:00 PM (23.0)
            if (time >= 11.5 && time < 23) {
                timingBadge.className = "badge bg-success";
                timingBadge.innerText = "Open Now";
            } else {
                timingBadge.className = "badge bg-danger";
                timingBadge.innerText = "Closed Now";
            }
        };
        checkOpenStatus();
        setInterval(checkOpenStatus, 60000); // update every minute
    }

    // 8. Typed.js Initialization
    const typedTextEl = document.getElementById("typed-text");
    if (typedTextEl && typeof Typed !== "undefined") {
        new Typed("#typed-text", {
            strings: ["Delivered Fresh.", "Cooked with Love.", "Served Piping Hot."],
            typeSpeed: 60,
            backSpeed: 40,
            loop: true,
            backDelay: 1500
        });
    }

    // 9. Floating Particles Background (Hero)
    const heroSection = document.getElementById("hero-particles");
    if (heroSection) {
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement("div");
            particle.style.position = "absolute";
            particle.style.width = Math.random() * 8 + 4 + "px";
            particle.style.height = particle.style.width;
            particle.style.background = Math.random() > 0.5 ? "var(--primary)" : "var(--secondary)";
            particle.style.borderRadius = "50%";
            particle.style.left = Math.random() * 100 + "%";
            particle.style.bottom = "-20px";
            particle.style.opacity = Math.random() * 0.3 + 0.1 + "";
            particle.style.pointerEvents = "none";
            particle.style.animation = `floatParticle ${Math.random() * 8 + 5}s linear infinite`;
            particle.style.animationDelay = Math.random() * 5 + "s";
            heroSection.appendChild(particle);
        }
    }
});

// 10. GSAP Entrance Animations
function triggerHeroAnimations() {
    if (typeof gsap !== "undefined") {
        const tl = gsap.timeline();
        
        tl.from(".hero-badge", {
            y: -20,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out"
        });

        tl.from(".hero-title", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.3");

        tl.from(".hero-desc", {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=0.4");

        tl.from(".hero-ctas .btn", {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            stagger: 0.15,
            ease: "back.out(1.7)"
        }, "-=0.3");
    }
}
