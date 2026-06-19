/* ============================================
   EIRÊNÊ AGENCY HÔTESSES - JAVASCRIPT
   Version multi-pages - Toutes fonctionnalités
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-list a');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    const header = document.getElementById('header');

    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.pageYOffset > 50);
        });
    }

    // ============================================
    // HERO CAROUSEL
    // ============================================
    const carouselSlides = document.getElementById('carouselSlides');

    if (carouselSlides) {
        const slides = carouselSlides.querySelectorAll('.carousel-slide');
        const indicators = document.getElementById('carouselIndicators');
        const prevBtn = document.getElementById('carouselPrev');
        const nextBtn = document.getElementById('carouselNext');
        let currentSlide = 0;
        let autoplayInterval;
        const AUTOPLAY_DELAY = 5000;

        if (indicators) {
            slides.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.addEventListener('click', () => goToSlide(index));
                indicators.appendChild(dot);
            });

            const dots = indicators.querySelectorAll('span');
            if (dots.length > 0) dots[0].classList.add('active');

            function goToSlide(index) {
                slides.forEach(s => s.classList.remove('active'));
                dots.forEach(d => d.classList.remove('active'));
                currentSlide = (index + slides.length) % slides.length;
                slides[currentSlide].classList.add('active');
                dots[currentSlide].classList.add('active');
            }

            function nextSlide() { goToSlide(currentSlide + 1); }
            function prevSlide() { goToSlide(currentSlide - 1); }

            function startAutoplay() {
                stopAutoplay();
                autoplayInterval = setInterval(nextSlide, AUTOPLAY_DELAY);
            }

            function stopAutoplay() {
                if (autoplayInterval) {
                    clearInterval(autoplayInterval);
                    autoplayInterval = null;
                }
            }

            if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });
            if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });

            const carouselContainer = document.querySelector('.carousel-container');
            if (carouselContainer) {
                carouselContainer.addEventListener('mouseenter', stopAutoplay);
                carouselContainer.addEventListener('mouseleave', startAutoplay);

                // Touch support
                let touchStartX = 0;
                let touchEndX = 0;
                carouselContainer.addEventListener('touchstart', (e) => {
                    touchStartX = e.changedTouches[0].screenX;
                }, { passive: true });
                carouselContainer.addEventListener('touchend', (e) => {
                    touchEndX = e.changedTouches[0].screenX;
                    const diff = touchStartX - touchEndX;
                    if (Math.abs(diff) > 50) {
                        if (diff > 0) nextSlide();
                        else prevSlide();
                        startAutoplay();
                    }
                }, { passive: true });
            }

            startAutoplay();

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft' && !document.querySelector('.modal.show')) {
                    prevSlide();
                    startAutoplay();
                }
                if (e.key === 'ArrowRight' && !document.querySelector('.modal.show')) {
                    nextSlide();
                    startAutoplay();
                }
            });
        }
    }

    // ============================================
    // ANIMATED STATISTICS COUNTER
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated) return;
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            if (isNaN(target)) return;
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            const updateNumber = () => {
                current += step;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateNumber);
                } else {
                    stat.textContent = target;
                }
            };
            updateNumber();
        });
        statsAnimated = true;
    }

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        statsObserver.observe(statsSection);
    }

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section-header, .service-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        sectionObserver.observe(el);
    });

    // Service cards staggered animation
    document.querySelectorAll('.service-card').forEach(card => {
        const delay = parseInt(card.getAttribute('data-delay')) || 0;
        card.style.transition = `all 0.6s ease ${delay}ms`;
    });

    // ============================================
    // TESTIMONIALS CAROUSEL
    // ============================================
    const testimonialsTrack = document.getElementById('testimonialsTrack');

    if (testimonialsTrack) {
        const testimonialCards = testimonialsTrack.querySelectorAll('.testimonial-card');
        const testimonialDots = document.getElementById('testimonialDots');
        const testimonialPrev = document.getElementById('testimonialPrev');
        const testimonialNext = document.getElementById('testimonialNext');
        let currentTestimonial = 0;

        if (testimonialCards.length > 0 && testimonialDots) {
            testimonialCards.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.addEventListener('click', () => goToTestimonial(index));
                testimonialDots.appendChild(dot);
            });

            const tDots = testimonialDots.querySelectorAll('span');
            if (tDots.length > 0) tDots[0].classList.add('active');

            function goToTestimonial(index) {
                currentTestimonial = (index + testimonialCards.length) % testimonialCards.length;
                testimonialsTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
                tDots.forEach(d => d.classList.remove('active'));
                tDots[currentTestimonial].classList.add('active');
            }

            if (testimonialPrev) testimonialPrev.addEventListener('click', () => goToTestimonial(currentTestimonial - 1));
            if (testimonialNext) testimonialNext.addEventListener('click', () => goToTestimonial(currentTestimonial + 1));

            let testimonialAutoplay = setInterval(() => goToTestimonial(currentTestimonial + 1), 5000);
            const testimonialContainer = document.querySelector('.testimonials-carousel');
            if (testimonialContainer) {
                testimonialContainer.addEventListener('mouseenter', () => clearInterval(testimonialAutoplay));
                testimonialContainer.addEventListener('mouseleave', () => {
                    testimonialAutoplay = setInterval(() => goToTestimonial(currentTestimonial + 1), 5000);
                });
            }
        }
    }

    // ============================================
    // FAQ ACCORDION
    // ============================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                // Close all others
                faqItems.forEach(other => {
                    other.classList.remove('active');
                });
                // Toggle current
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // ============================================
    // FORM HANDLING
    // ============================================
    const modal = document.getElementById('successModal');
    const modalMessage = document.getElementById('modalMessage');
    const modalClose = document.getElementById('modalClose');

    function showModal(message) {
        if (!modal) return;
        if (modalMessage) modalMessage.textContent = message || 'Nous vous répondrons dans les plus brefs délais.';
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function hideModal() {
        if (!modal) return;
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }

    if (modalClose) modalClose.addEventListener('click', hideModal);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });

    // Reservation form
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => { data[key] = value; });
            console.log('Réservation:', data);
            showModal('Votre demande de devis a été envoyée avec succès ! Nous vous contacterons sous 24h.');
            this.reset();
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => { data[key] = value; });
            console.log('Contact:', data);
            showModal('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.');
            this.reset();
        });
    }

    // Recruitment form
    const recruitmentForm = document.getElementById('recruitmentForm');
    if (recruitmentForm) {
        recruitmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => { data[key] = value; });
            const photoInput = document.getElementById('rec-photo');
            const cvInput = document.getElementById('rec-cv');
            data.photoName = photoInput?.files[0]?.name || 'Non fournie';
            data.cvName = cvInput?.files[0]?.name || 'Non fourni';
            console.log('Candidature:', data);
            showModal('Votre candidature a été envoyée avec succès ! Nous vous contacterons pour un entretien.');
            this.reset();
            const photoName = document.getElementById('photoName');
            const cvName = document.getElementById('cvName');
            if (photoName) photoName.textContent = 'Aucun fichier choisi';
            if (cvName) cvName.textContent = 'Aucun fichier choisi';
        });
    }

    // ============================================
    // FILE UPLOAD NAMES
    // ============================================
    const photoInput = document.getElementById('rec-photo');
    const cvInput = document.getElementById('rec-cv');
    const photoName = document.getElementById('photoName');
    const cvName = document.getElementById('cvName');

    if (photoInput && photoName) {
        photoInput.addEventListener('change', function() {
            photoName.textContent = this.files[0]?.name || 'Aucun fichier choisi';
        });
    }

    if (cvInput && cvName) {
        cvInput.addEventListener('change', function() {
            cvName.textContent = this.files[0]?.name || 'Aucun fichier choisi';
        });
    }

    // ============================================
    // FORM TOGGLE - DIRECT / GOOGLE FORM
    // ============================================
    const formDirectBtn = document.getElementById('formDirectBtn');
    const formGoogleBtn = document.getElementById('formGoogleBtn');

    if (formDirectBtn && formGoogleBtn) {
        const directForm = document.getElementById('recruitmentForm');
        const googleForm = document.getElementById('recruitmentGoogleForm');

        formDirectBtn.addEventListener('click', () => {
            formDirectBtn.classList.add('active');
            formDirectBtn.style.background = 'linear-gradient(135deg, var(--primary), var(--primary-dark))';
            formDirectBtn.style.color = 'var(--white)';
            formDirectBtn.style.borderColor = 'transparent';
            formGoogleBtn.classList.remove('active');
            formGoogleBtn.style.background = 'transparent';
            formGoogleBtn.style.color = 'var(--text)';
            formGoogleBtn.style.border = '2px solid #ddd';
            if (directForm) directForm.classList.remove('hidden');
            if (googleForm) googleForm.classList.remove('show');
        });

        formGoogleBtn.addEventListener('click', () => {
            formGoogleBtn.classList.add('active');
            formGoogleBtn.style.background = '#4285F4';
            formGoogleBtn.style.color = 'white';
            formGoogleBtn.style.border = '2px solid #4285F4';
            formDirectBtn.classList.remove('active');
            formDirectBtn.style.background = 'transparent';
            formDirectBtn.style.color = 'var(--text)';
            formDirectBtn.style.border = '2px solid #ddd';
            if (directForm) directForm.classList.add('hidden');
            if (googleForm) googleForm.classList.add('show');
        });
    }

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.pageYOffset > 500);
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================
    // GALLERY FILTER
    // ============================================
    const galleryFilters = document.querySelectorAll('.gallery-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryFilters.length > 0) {
        galleryFilters.forEach(filter => {
            filter.addEventListener('click', () => {
                // Update active filter
                galleryFilters.forEach(f => f.classList.remove('active'));
                filter.classList.add('active');

                const filterValue = filter.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => { item.style.display = 'none'; }, 300);
                    }
                });
            });
        });
    }

    // ============================================
    // KEYBOARD - ESCAPE CLOSE MODAL/MENU
    // ============================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal && modal.classList.contains('show')) hideModal();
            if (nav && nav.classList.contains('active') && menuToggle) menuToggle.click();
        }
    });

    // ============================================
    // CONSOLE LOG
    // ============================================
    console.log('%c Eirênê Agency Hôtesses ', 'background: #0F7B6C; color: white; font-size: 14px; padding: 5px 10px; border-radius: 3px; font-weight: bold;');
    console.log('%c Site web multi-pages chargé avec succès ✓', 'color: #0F7B6C; font-size: 12px;');
    console.log('%c "Votre image, notre priorité" ', 'color: #E8D48B; font-size: 11px; font-style: italic;');
});