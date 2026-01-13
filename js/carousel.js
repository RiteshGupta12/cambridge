/**
 * Premium T-Style Carousel Component
 * Handles initialization, navigation, touch gestures, and keyboard controls
 */

class TCarousel {
    constructor(element, options = {}) {
        this.carousel = element;
        this.options = {
            autoPlay: options.autoPlay || false,
            autoPlayInterval: options.autoPlayInterval || 5000,
            enableKeyboard: options.enableKeyboard !== false,
            enableTouch: options.enableTouch !== false,
            loop: options.loop !== false,
            ...options
        };

        this.track = this.carousel.querySelector('.t-carousel-track');
        this.slides = Array.from(this.carousel.querySelectorAll('.t-carousel-slide'));
        this.prevBtn = this.carousel.querySelector('.t-carousel-arrow.prev');
        this.nextBtn = this.carousel.querySelector('.t-carousel-arrow.next');
        this.dotsContainer = this.carousel.querySelector('.t-carousel-dots');

        this.currentIndex = 0;
        this.isAnimating = false;
        this.autoPlayTimer = null;
        this.touchStartX = 0;
        this.touchEndX = 0;

        this.init();
    }

    init() {
        if (this.slides.length === 0) return;

        // Set initial slide
        this.updateSlides();

        // Create dots if container exists
        if (this.dotsContainer) {
            this.createDots();
        }

        // Bind events
        this.bindEvents();

        // Start autoplay if enabled
        if (this.options.autoPlay) {
            this.startAutoPlay();
        }

        // Add accessibility attributes
        this.setupAccessibility();
    }

    bindEvents() {
        // Navigation arrows
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }

        // Keyboard navigation
        if (this.options.enableKeyboard) {
            document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        }

        // Touch/swipe gestures
        if (this.options.enableTouch) {
            this.carousel.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
            this.carousel.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: true });
            this.carousel.addEventListener('touchend', () => this.handleTouchEnd());
        }

        // Click on side previews to navigate
        this.slides.forEach((slide, index) => {
            slide.addEventListener('click', () => {
                if (slide.classList.contains('prev')) {
                    this.prev();
                } else if (slide.classList.contains('next')) {
                    this.next();
                }
            });
        });

        // Pause autoplay on hover
        if (this.options.autoPlay) {
            this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
        }
    }

    updateSlides() {
        if (this.isAnimating) return;
        this.isAnimating = true;

        this.slides.forEach((slide, index) => {
            slide.classList.remove('active', 'prev', 'next');

            if (index === this.currentIndex) {
                slide.classList.add('active');
            } else if (index === this.getPrevIndex()) {
                slide.classList.add('prev');
            } else if (index === this.getNextIndex()) {
                slide.classList.add('next');
            }
        });

        // Update dots
        if (this.dotsContainer) {
            this.updateDots();
        }

        // Update ARIA attributes
        this.updateAccessibility();

        setTimeout(() => {
            this.isAnimating = false;
        }, 600);
    }

    next() {
        if (this.isAnimating) return;

        this.currentIndex++;
        if (this.currentIndex >= this.slides.length) {
            this.currentIndex = this.options.loop ? 0 : this.slides.length - 1;
        }

        this.updateSlides();
        this.resetAutoPlay();
    }

    prev() {
        if (this.isAnimating) return;

        this.currentIndex--;
        if (this.currentIndex < 0) {
            this.currentIndex = this.options.loop ? this.slides.length - 1 : 0;
        }

        this.updateSlides();
        this.resetAutoPlay();
    }

    goToSlide(index) {
        if (this.isAnimating || index === this.currentIndex) return;

        this.currentIndex = index;
        this.updateSlides();
        this.resetAutoPlay();
    }

    getPrevIndex() {
        return this.currentIndex === 0
            ? (this.options.loop ? this.slides.length - 1 : -1)
            : this.currentIndex - 1;
    }

    getNextIndex() {
        return this.currentIndex === this.slides.length - 1
            ? (this.options.loop ? 0 : -1)
            : this.currentIndex + 1;
    }

    createDots() {
        this.dotsContainer.innerHTML = '';
        this.slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('t-carousel-dot');
            if (index === this.currentIndex) {
                dot.classList.add('active');
            }
            dot.addEventListener('click', () => this.goToSlide(index));
            dot.setAttribute('role', 'button');
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            this.dotsContainer.appendChild(dot);
        });
    }

    updateDots() {
        const dots = this.dotsContainer.querySelectorAll('.t-carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }

    handleKeyboard(e) {
        if (!this.carousel.matches(':hover') && document.activeElement !== this.carousel) return;

        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.prev();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.next();
        }
    }

    handleTouchStart(e) {
        this.touchStartX = e.changedTouches[0].screenX;
    }

    handleTouchMove(e) {
        this.touchEndX = e.changedTouches[0].screenX;
    }

    handleTouchEnd() {
        const swipeThreshold = 50;
        const diff = this.touchStartX - this.touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - go to next
                this.next();
            } else {
                // Swiped right - go to prev
                this.prev();
            }
        }

        this.touchStartX = 0;
        this.touchEndX = 0;
    }

    startAutoPlay() {
        if (!this.options.autoPlay) return;

        this.stopAutoPlay();
        this.autoPlayTimer = setInterval(() => {
            this.next();
        }, this.options.autoPlayInterval);
    }

    stopAutoPlay() {
        if (this.autoPlayTimer) {
            clearInterval(this.autoPlayTimer);
            this.autoPlayTimer = null;
        }
    }

    resetAutoPlay() {
        if (this.options.autoPlay) {
            this.stopAutoPlay();
            this.startAutoPlay();
        }
    }

    setupAccessibility() {
        this.carousel.setAttribute('role', 'region');
        this.carousel.setAttribute('aria-label', 'Image carousel');
        this.carousel.setAttribute('tabindex', '0');

        if (this.prevBtn) {
            this.prevBtn.setAttribute('aria-label', 'Previous slide');
        }
        if (this.nextBtn) {
            this.nextBtn.setAttribute('aria-label', 'Next slide');
        }
    }

    updateAccessibility() {
        this.slides.forEach((slide, index) => {
            slide.setAttribute('aria-hidden', index !== this.currentIndex);
        });

        this.carousel.setAttribute('aria-live', this.options.autoPlay ? 'polite' : 'off');
    }

    destroy() {
        this.stopAutoPlay();
        // Remove event listeners would go here if needed
    }
}

/**
 * Auto-initialize all carousels on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.t-carousel');

    carousels.forEach(carousel => {
        // Check for data attributes for custom options
        const autoPlay = carousel.dataset.autoplay === 'true';
        const autoPlayInterval = parseInt(carousel.dataset.interval) || 5000;

        new TCarousel(carousel, {
            autoPlay,
            autoPlayInterval,
            enableKeyboard: true,
            enableTouch: true,
            loop: true
        });
    });
});

/**
 * Utility function to create carousel HTML structure
 */
function createCarouselHTML(images, options = {}) {
    const { sectionTitle = '', sectionSubtitle = '', showDots = true } = options;

    let html = `
        <section class="t-carousel-section ${options.bgClass || 'bg-white'}">
            <div class="container">
    `;

    if (sectionTitle) {
        html += `
                <div class="section-header fade-up text-center">
                    ${sectionSubtitle ? `<h5>${sectionSubtitle}</h5>` : ''}
                    <h2>${sectionTitle}</h2>
                    <div class="section-line"></div>
                </div>
        `;
    }

    html += `
                <div class="t-carousel-wrapper">
                    <div class="t-carousel" data-autoplay="${options.autoPlay || false}">
                        <div class="t-carousel-track">
    `;

    images.forEach((img, index) => {
        const activeClass = index === 0 ? 'active' : '';
        html += `
                            <div class="t-carousel-slide ${activeClass}">
                                <div class="t-carousel-slide-inner">
                                    <img src="${img.src}" alt="${img.alt || 'Gallery image'}">
                                    <div class="t-carousel-overlay">
                                        <h3 class="t-carousel-caption">${img.caption || ''}</h3>
                                        ${img.description ? `<p class="t-carousel-description">${img.description}</p>` : ''}
                                    </div>
                                </div>
                            </div>
        `;
    });

    html += `
                        </div>
                        
                        <button class="t-carousel-arrow prev" aria-label="Previous slide">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="t-carousel-arrow next" aria-label="Next slide">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
    `;

    if (showDots) {
        html += `<div class="t-carousel-dots"></div>`;
    }

    html += `
                </div>
            </div>
        </section>
    `;

    return html;
}

// Export for use in other scripts if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TCarousel, createCarouselHTML };
}
