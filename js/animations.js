/**
 * Premium Animation System
 * Cambridge Model Senior Secondary School
 * 
 * Features:
 * - Scroll-based reveal animations
 * - Parallax scrolling effects
 * - Magnetic button hover
 * - Performance optimized for mobile
 */

(function () {
    'use strict';

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Performance check for mobile
    const isMobile = window.innerWidth <= 768;
    const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;

    /**
     * Scroll Reveal Animation System
     */
    class ScrollReveal {
        constructor() {
            this.elements = document.querySelectorAll('.fade-up, .fade-in');
            this.init();
        }

        init() {
            if (prefersReducedMotion) {
                // Immediately show all elements if reduced motion is preferred
                this.elements.forEach(el => el.classList.add('revealed'));
                return;
            }

            // Create Intersection Observer
            const options = {
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px'
            };

            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        // Optionally unobserve after revealing
                        this.observer.unobserve(entry.target);
                    }
                });
            }, options);

            // Observe all elements
            this.elements.forEach(el => this.observer.observe(el));
        }
    }

    /**
     * Parallax Scrolling Effect
     */
    class ParallaxEffect {
        constructor() {
            this.sections = document.querySelectorAll('.parallax-section');
            this.init();
        }

        init() {
            if (prefersReducedMotion || isMobile || isLowEnd) {
                return; // Skip parallax on mobile or low-end devices
            }

            this.sections.forEach(section => {
                const bg = section.querySelector('.parallax-bg');
                if (!bg) return;

                // Use Intersection Observer for performance
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            this.enableParallax(section, bg);
                        } else {
                            this.disableParallax(section);
                        }
                    });
                });

                observer.observe(section);
            });
        }

        enableParallax(section, bg) {
            const handleScroll = () => {
                const rect = section.getBoundingClientRect();
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.3;

                requestAnimationFrame(() => {
                    bg.style.transform = `translateY(${rate}px)`;
                });
            };

            section._parallaxHandler = handleScroll;
            window.addEventListener('scroll', handleScroll, { passive: true });
            handleScroll(); // Initial call
        }

        disableParallax(section) {
            if (section._parallaxHandler) {
                window.removeEventListener('scroll', section._parallaxHandler);
            }
        }
    }

    /**
     * Magnetic Button Effect (Desktop Only)
     */
    class MagneticButtons {
        constructor() {
            this.buttons = document.querySelectorAll('.btn-magnetic');
            this.init();
        }

        init() {
            if (isMobile || prefersReducedMotion) return;

            this.buttons.forEach(button => {
                button.addEventListener('mousemove', (e) => {
                    const rect = button.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    requestAnimationFrame(() => {
                        button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
                    });
                });

                button.addEventListener('mouseleave', () => {
                    requestAnimationFrame(() => {
                        button.style.transform = '';
                    });
                });
            });
        }
    }

    /**
     * Smooth Scroll Enhancement
     */
    class SmoothScroll {
        constructor() {
            this.init();
        }

        init() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    const href = anchor.getAttribute('href');
                    if (href === '#') return;

                    const target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        const headerOffset = 80;
                        const elementPosition = target.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }
    }

    /**
     * Card Hover Glow Effect
     */
    class CardEffects {
        constructor() {
            this.cards = document.querySelectorAll('.premium-card');
            this.init();
        }

        init() {
            if (isMobile) return; // Skip on mobile for performance

            this.cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.willChange = 'transform, box-shadow';
                });

                card.addEventListener('mouseleave', () => {
                    card.style.willChange = 'auto';
                });
            });
        }
    }

    /**
     * Header Scroll Effect
     */
    class HeaderScroll {
        constructor() {
            this.header = document.querySelector('.navbar, header');
            this.init();
        }

        init() {
            if (!this.header) return;

            let lastScroll = 0;
            const handleScroll = () => {
                const currentScroll = window.pageYOffset;

                if (currentScroll > 100) {
                    this.header.classList.add('scrolled');
                } else {
                    this.header.classList.remove('scrolled');
                }

                lastScroll = currentScroll;
            };

            window.addEventListener('scroll', handleScroll, { passive: true });
            handleScroll(); // Initial call
        }
    }

    /**
     * Initialize all animations when DOM is ready
     */
    function init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initAnimations);
        } else {
            initAnimations();
        }
    }

    function initAnimations() {
        // Initialize all animation systems
        new ScrollReveal();
        new ParallaxEffect();
        new MagneticButtons();
        new SmoothScroll();
        new CardEffects();
        new HeaderScroll();

        // Log initialization (remove in production)
        console.log('✨ Premium animations initialized');
    }

    // Start initialization
    init();

})();
