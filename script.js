document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MOBILE MENU ---
    const mobileMenu = document.querySelector('#mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) mobileMenu.classList.remove('active');
            if (navLinks) navLinks.classList.remove('active');
        });
    });

    // --- 2. SMOOTH SCROLLING ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 3. CHAT BUBBLE ANIMATION ---
    const chatBubble = document.querySelector('.chat-bubble');
    if (chatBubble) {
        setTimeout(() => {
            chatBubble.style.opacity = '1';
            chatBubble.style.transform = 'translateY(0)';
        }, 2000);
    }

    // --- 4. EMAILJS FORM SUBMISSION ---
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Visual feedback - Change button text to English
            submitBtn.innerText = 'SENDING...';
            submitBtn.disabled = true;

            // Replace these with your actual IDs from EmailJS
            const serviceID = 'service_8cvmods';
            const templateID = 'template_gd96p8q';

            emailjs.sendForm(serviceID, templateID, '#contact-form')
                .then(() => {
                    // Browser Alert Message
                    alert('Thank you, Habibi! Your message has been sent successfully. ✨');

                    contactForm.reset();
                }, (err) => {
                    console.error('FAILED...', err);
                    alert('Opps! Something went wrong. Please try again.');
                })
                .finally(() => {
                    // Restore original button text
                    submitBtn.innerText = 'SEND MESSAGE';
                    submitBtn.disabled = false;
                });
        });
    }

    // --- 5. NAVBAR SCROLL EFFECT ---
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
});