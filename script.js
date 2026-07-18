/**
 * restr. — Main Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isOpen);
            navLinks.classList.toggle('active');
        });
    }

    // 2. Reservation Form Validation & Feedback
    const resForm = document.querySelector('.reservation-form');
    if (resForm) {
        const dateInput = document.getElementById('reservation-date');
        // Set min date to today
        const today = new Date().toISOString().split('T')[0];
        if (dateInput) dateInput.setAttribute('min', today);

        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const feedback = resForm.querySelector('.form-feedback');
            
            // Simple validation logic
            if (resForm.checkValidity()) {
                feedback.innerHTML = '<p style="color: #2a9d8f;">Reservation request sent successfully!</p>';
                resForm.reset();
            } else {
                feedback.innerHTML = '<p style="color: #e76f51;">Please fill out all required fields correctly.</p>';
            }
        });
    }

    // 3. Smooth Scroll for Menu Tabs
    const menuTabs = document.querySelectorAll('.menu-nav a');
    menuTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const targetId = tab.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
                
                // Update active state
                menuTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
            }
        });
    });

    // 4. Hero Decoration Parallax Effect (subtle movement on mouse move)
    const hero = document.querySelector('.hero');
    if (hero) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 50;
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            const deco = document.querySelector('.hero-img-deco');
            if (deco) {
                deco.style.transform = `translate(${x}px, ${y}px)`;
            }
        });
    }
});