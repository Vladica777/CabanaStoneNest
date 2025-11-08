/* ============================================
   CABANA CUIBUL DE PIATRĂ - JAVASCRIPT
   Carousel + Lightbox elegant + Mobile menu
   ============================================ */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        console.log('🏔️ Cabana Cuibul de Piatră - Site initialized');
        
        initGLightbox();
        initMobileMenu();
        setActivePage();
        fixStickyHeader();
        initCarousels();
    });

    // ===== 1. GLightbox - Elegant Mode =====
    function initGLightbox() {
        if (typeof GLightbox === 'undefined') {
            console.warn('⚠️ GLightbox not loaded');
            return;
        }

        const lightbox = GLightbox({
            selector: '.gallery-grid a, .lightbox, .carousel-slide a',
            touchNavigation: true,
            loop: true,
            autoplayVideos: false,
            closeButton: true,
            closeOnOutsideClick: true,
            keyboardNavigation: true,
            preload: true,
            skin: 'clean',
            descPosition: 'bottom',
            width: '90vw',
            height: '90vh',
            zoomable: true,
            draggable: true
        });

        console.log('✅ GLightbox initialized (elegant mode)');
    }

    // ===== 2. Mobile Menu =====
    function initMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (!hamburger || !mobileMenu) return;

        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            const isActive = mobileMenu.classList.contains('active');
            
            if (isActive) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        function openMenu() {
            mobileMenu.classList.add('active');
            hamburger.classList.add('active');
            hamburger.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            
            const firstLink = mobileMenu.querySelector('a');
            if (firstLink) firstLink.focus();
        }

        function closeMenu() {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMenu();
            }
        });

        document.addEventListener('click', function(e) {
            if (mobileMenu.classList.contains('active') && 
                !mobileMenu.contains(e.target) && 
                !hamburger.contains(e.target)) {
                closeMenu();
            }
        });

        console.log('✅ Mobile menu initialized');
    }

    // ===== 3. Set Active Page =====
    function setActivePage() {
        const currentPath = window.location.pathname;
        const currentPage = currentPath.split('/').pop() || 'index.html';
        
        const navLinks = document.querySelectorAll('nav a, #mobileMenu a');
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            
            if (linkHref === currentPage || 
                (currentPage === '' && linkHref === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        console.log('✅ Active page set:', currentPage);
    }

    // ===== 4. Fix Sticky Header =====
    function fixStickyHeader() {
        const header = document.querySelector('header');
        const topBar = document.querySelector('.top-bar');
        
        if (!header) return;

        function updateHeaderHeight() {
            const topBarHeight = topBar ? topBar.offsetHeight : 0;
            const headerHeight = header.offsetHeight;
            const totalHeight = topBarHeight + headerHeight;
            
            document.documentElement.style.setProperty('--header-height', `${totalHeight}px`);
            
            document.querySelectorAll('section[id]').forEach(section => {
                section.style.scrollMarginTop = `${totalHeight + 20}px`;
            });
        }

        updateHeaderHeight();
        window.addEventListener('resize', updateHeaderHeight);

        console.log('✅ Sticky header fixed');
    }

    // ===== 5. Carousel Navigation =====
    function initCarousels() {
        const carousels = document.querySelectorAll('.gallery-carousel');
        
        carousels.forEach(carousel => {
            const track = carousel.querySelector('.carousel-track');
            const prevBtn = carousel.querySelector('.carousel-nav.prev');
            const nextBtn = carousel.querySelector('.carousel-nav.next');
            
            if (!track || !prevBtn || !nextBtn) return;
            
            const slideWidth = 300;
            
            prevBtn.addEventListener('click', () => {
                track.scrollBy({
                    left: -slideWidth,
                    behavior: 'smooth'
                });
            });
            
            nextBtn.addEventListener('click', () => {
                track.scrollBy({
                    left: slideWidth,
                    behavior: 'smooth'
                });
            });
            
            track.addEventListener('scroll', () => {
                const atStart = track.scrollLeft === 0;
                const atEnd = track.scrollLeft >= (track.scrollWidth - track.clientWidth - 10);
                
                prevBtn.style.opacity = atStart ? '0.3' : '1';
                prevBtn.style.pointerEvents = atStart ? 'none' : 'auto';
                
                nextBtn.style.opacity = atEnd ? '0.3' : '1';
                nextBtn.style.pointerEvents = atEnd ? 'none' : 'auto';
            });
            
            track.dispatchEvent(new Event('scroll'));
        });
        
        if (carousels.length > 0) {
            console.log(`✅ ${carousels.length} carousels initialized`);
        }
    }

    // ===== 6. Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== 7. Form Validation =====
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                    
                    if (!field.nextElementSibling || !field.nextElementSibling.classList.contains('error-message')) {
                        const errorMsg = document.createElement('span');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'Acest câmp este obligatoriu';
                        errorMsg.style.color = 'red';
                        errorMsg.style.fontSize = '0.85rem';
                        errorMsg.style.marginTop = '0.25rem';
                        field.parentNode.appendChild(errorMsg);
                    }
                } else {
                    field.classList.remove('error');
                    const errorMsg = field.nextElementSibling;
                    if (errorMsg && errorMsg.classList.contains('error-message')) {
                        errorMsg.remove();
                    }
                }
            });

            if (!isValid) {
                e.preventDefault();
                console.warn('⚠️ Form validation failed');
            }
        });

        form.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', function() {
                this.classList.remove('error');
                const errorMsg = this.nextElementSibling;
                if (errorMsg && errorMsg.classList.contains('error-message')) {
                    errorMsg.remove();
                }
            });
        });
    });

    console.log('✅ All scripts initialized successfully');

})();