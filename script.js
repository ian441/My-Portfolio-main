// ================================
// MODERN PORTFOLIO - ENHANCED JAVASCRIPT
// ================================

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// ================================
// NAVIGATION
// ================================

const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const closeMenu = document.getElementById('close-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu
closeMenu.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ================================
// TYPING EFFECT
// ================================

function createTypingEffect() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;

    const roles = ['Full Stack Developer', 'Creative Designer', 'Problem Solver', 'Tech Enthusiast'];
    let currentRole = 0;
    let currentChar = 0;
    let isDeleting = false;

    function type() {
        const role = roles[currentRole];
        const fullText = role;

        if (isDeleting) {
            currentChar--;
        } else {
            currentChar++;
        }

        typingElement.textContent = fullText.substring(0, currentChar);

        if (currentChar === fullText.length && !isDeleting) {
            isDeleting = true;
            setTimeout(type, 2000);
        } else if (currentChar === 0 && isDeleting) {
            isDeleting = false;
            currentRole = (currentRole + 1) % roles.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? 50 : 80);
        }
    }

    type();
}

// Initialize typing effect
document.addEventListener('DOMContentLoaded', createTypingEffect);

// ================================
// SCROLL ANIMATIONS
// ================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('section, .service-card, .project-card').forEach(el => {
    observer.observe(el);
});

// ================================
// TABS
// ================================

document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active to clicked
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
});

// ================================
// CONTACT FORM
// ================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Simple validation
        let isValid = true;

        if (!name) {
            showError('nameError', 'Name is required');
            isValid = false;
        }

        if (!email || !isValidEmail(email)) {
            showError('emailError', 'Valid email is required');
            isValid = false;
        }

        if (!subject) {
            showError('subjectError', 'Subject is required');
            isValid = false;
        }

        if (!message) {
            showError('messageError', 'Message is required');
            isValid = false;
        }

        if (isValid) {
            // Show success message
            alert('Thank you! Message sent successfully. I\'ll get back to you soon!');
            contactForm.reset();
            clearAllErrors();
        }
    });
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('active');
    }
}

function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('active');
    }
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach(el => {
        el.textContent = '';
        el.classList.remove('active');
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Clear error on input
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        const errorId = this.id + 'Error';
        clearError(errorId);
    });
});

// ================================
// SMOOTH SCROLL
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================================
// HEADER BACKGROUND ON SCROLL
// ================================

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = 'rgba(15, 15, 30, 0.95)';
        header.style.borderBottomColor = 'rgba(147, 112, 219, 0.4)';
    } else {
        header.style.background = 'rgba(15, 15, 30, 0.8)';
        header.style.borderBottomColor = 'rgba(147, 112, 219, 0.2)';
    }
});

// ================================
// PARALLAX EFFECT
// ================================

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const heroBg = document.querySelector('.animated-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ================================
// SKILL BARS ANIMATION
// ================================

const fillBars = () => {
    const skillBars = document.querySelectorAll('.skill-bar');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const parent = entry.target;
                const progress = parent.querySelector('.skill-progress');
                const width = progress.parentElement.parentElement.querySelector('.skill-item').dataset.width;
                if (progress) {
                    progress.style.animation = 'none';
                    setTimeout(() => {
                        progress.style.animation = 'fillBar 1s ease-out forwards';
                    }, 100);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));
};

document.addEventListener('DOMContentLoaded', fillBars);

// ================================
// ACTIVE NAV LINK
// ================================

const updateActiveNavLink = () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
};

document.addEventListener('DOMContentLoaded', updateActiveNavLink);

// ================================
// BUTTON RIPPLE EFFECT
// ================================

const createRipple = (event) => {
    const button = event.currentTarget;

    if (button.classList.contains('btn')) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }
};

document.addEventListener('click', createRipple);

// ================================
// FLOATING SHAPES ANIMATION
// ================================

const animateFloatingShapes = () => {
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const randomX = Math.random() * 20 - 10;
        const randomY = Math.random() * 20 - 10;
        shape.style.animation = `float${index + 1} ${8 + index * 2}s ease-in-out infinite`;
    });
};

document.addEventListener('DOMContentLoaded', animateFloatingShapes);

// ================================
// CUSTOM CURSOR (Optional)
// ================================

const initCustomCursor = () => {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn, .nav-link');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });
};

// ================================
// STAR PARTICLES BACKGROUND
// ================================

const createStars = () => {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;

    const starCount = 50;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 2;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 3 + 2;

        star.style.position = 'absolute';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.background = '#fff';
        star.style.borderRadius = '50%';
        star.style.left = x + '%';
        star.style.top = y + '%';
        star.style.opacity = Math.random() * 0.5 + 0.3;
        star.style.animation = `twinkle ${duration}s ease-in-out infinite`;
        star.style.boxShadow = `0 0 ${size * 2}px rgba(147, 112, 219, 0.5)`;

        starsContainer.appendChild(star);
    }
};

document.addEventListener('DOMContentLoaded', createStars);

// ================================
// PAGE LOAD ANIMATION
// ================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ================================
// PROJECT CARD INTERACTIONS
// ================================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// ================================
// INITIALIZE ALL ANIMATIONS ON LOAD
// ================================

document.addEventListener('DOMContentLoaded', () => {
    // Add slight delay to ensure smooth animations
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.5s ease-out';
    }, 100);
});

// ================================
// MOUSE MOVE EFFECT ON HERO
// ================================

const heroContent = document.querySelector('.hero-content');

if (heroContent) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 10 - 5;
        const y = (e.clientY / window.innerHeight) * 10 - 5;

        const heroImage = document.querySelector('.hero-image-container');
        if (heroImage) {
            heroImage.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        }
    });
}

// ================================
// SCROLL-TO-TOP BUTTON
// ================================

const createScrollToTopButton = () => {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.id = 'scrollTopBtn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #9370db, #3b82f6);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
        font-size: 20px;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 30px rgba(147, 112, 219, 0.3);
    `;

    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollTopBtn.addEventListener('mouseenter', () => {
        scrollTopBtn.style.transform = 'scale(1.1) translateY(-5px)';
    });

    scrollTopBtn.addEventListener('mouseleave', () => {
        scrollTopBtn.style.transform = 'scale(1)';
    });
};

document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// ================================
// PERFORMANCE OPTIMIZATION
// ================================

// Debounce function for scroll events
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Optimized scroll handler
const optimizedScroll = debounce(() => {
    // Add scroll-specific optimizations here
}, 250);

window.addEventListener('scroll', optimizedScroll);

console.log('Portfolio loaded successfully! 🚀');
