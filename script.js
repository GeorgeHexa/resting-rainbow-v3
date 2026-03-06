/* ==========================================================================
   Resting Rainbow V3 — Script
   Scroll-triggered fade-ups, mobile menu, smooth scroll
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Scroll Fade-Up via IntersectionObserver ---------- */
    const fadeEls = document.querySelectorAll('.fade-up');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        fadeEls.forEach((el) => observer.observe(el));
    } else {
        // Fallback: show everything
        fadeEls.forEach((el) => el.classList.add('visible'));
    }

    /* ---------- Burger Toggle ---------- */
    const burger = document.getElementById('burger');
    const navMenu = document.getElementById('navMenu');

    if (burger && navMenu) {
        burger.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });

        // Close when clicking a link inside the mobile overlay
        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
            });
        });
    }

    /* ---------- Smooth Scroll for Anchor Links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ---------- Header Shrink on Scroll ---------- */
    const header = document.getElementById('mainHeader');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                header.style.borderBottomColor = 'rgba(255,255,255,0.15)';
            } else {
                header.style.borderBottomColor = 'rgba(255,255,255,0.1)';
            }
        }, { passive: true });
    }

});
