/**
 * Robin Hood Army Website Animations
 * This script adds smooth animations to the original website
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations
    initHeaderAnimations();
    initScrollAnimations();
    initHoverAnimations();
    initCounterAnimations();
    initLogoAnimations();
});

/**
 * Header and Navigation Animations
 */
function initHeaderAnimations() {
    // Animate header on page load
    const header = document.querySelector('header');
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';
        header.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 200);
    }
    
    // Animate navigation items with staggered delay
    const navItems = document.querySelectorAll('nav ul li');
    navItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(-10px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 300 + (index * 100));
    });
    
    // Add sticky header animation on scroll
    window.addEventListener('scroll', function() {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        }
    });
    
    // Add CSS for header scroll effect
    const style = document.createElement('style');
    style.textContent = `
        .header-scrolled {
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            background-color: rgba(255, 255, 255, 0.95);
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Scroll-triggered Animations
 */
function initScrollAnimations() {
    // Add animation classes to elements
    const animateElements = [
        { selector: 'h1, h2', animation: 'fadeInUp' },
        { selector: '.container > p', animation: 'fadeIn' },
        { selector: 'img', animation: 'zoomIn' },
        { selector: '.btn', animation: 'pulse' },
        { selector: 'section', animation: 'fadeIn' }
    ];
    
    // Add animation CSS
    const animationCSS = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
            from { 
                opacity: 0;
                transform: translateY(20px);
            }
            to { 
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes zoomIn {
            from {
                opacity: 0;
                transform: scale(0.95);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .animated {
            animation-duration: 0.8s;
            animation-fill-mode: both;
        }
        
        .fadeIn { animation-name: fadeIn; }
        .fadeInUp { animation-name: fadeInUp; }
        .zoomIn { animation-name: zoomIn; }
        .pulse { animation-name: pulse; animation-duration: 1.5s; animation-iteration-count: infinite; }
        
        .delay-1 { animation-delay: 0.2s; }
        .delay-2 { animation-delay: 0.4s; }
        .delay-3 { animation-delay: 0.6s; }
        .delay-4 { animation-delay: 0.8s; }
    `;
    
    const styleElement = document.createElement('style');
    styleElement.textContent = animationCSS;
    document.head.appendChild(styleElement);
    
    // Create intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const animationClass = element.getAttribute('data-animation');
                const delay = element.getAttribute('data-delay');
                
                if (animationClass) {
                    element.classList.add('animated', animationClass);
                    if (delay) {
                        element.classList.add(delay);
                    }
                }
                
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Apply animations to elements
    animateElements.forEach(item => {
        const elements = document.querySelectorAll(item.selector);
        elements.forEach((element, index) => {
            // Skip elements that already have animation classes
            if (element.classList.contains('animated')) return;
            
            element.setAttribute('data-animation', item.animation);
            element.setAttribute('data-delay', `delay-${(index % 4) + 1}`);
            observer.observe(element);
        });
    });
}

/**
 * Hover Animation Effects
 */
function initHoverAnimations() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn, button, input[type="submit"]');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 7px 14px rgba(0, 0, 0, 0.1), 0 3px 6px rgba(0, 0, 0, 0.08)';
            this.style.transition = 'all 0.3s ease';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });
    
    // Add hover effects to cards and images
    const cards = document.querySelectorAll('.card, .box, article');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });
    
    // Add hover effects to navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transition = 'color 0.3s ease';
        });
    });
}

/**
 * Counter Animations
 */
function initCounterAnimations() {
    // Find elements with numbers that should be animated
    const counterElements = document.querySelectorAll('.stats, .counter, [data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const countTo = parseInt(element.textContent.replace(/,/g, '')) || 
                               parseInt(element.getAttribute('data-count')) || 0;
                
                if (countTo > 0) {
                    animateCounter(element, countTo);
                }
                
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counterElements.forEach(element => {
        observer.observe(element);
    });
    
    // Find any elements with specific number text content
    const textElements = document.querySelectorAll('h1, h2, h3, h4, p, span, div');
    textElements.forEach(element => {
        const text = element.textContent.trim();
        if (/^\d{2,}$/.test(text) && parseInt(text) > 10) {
            element.setAttribute('data-count', text);
            element.textContent = '0';
            observer.observe(element);
        }
    });
}

/**
 * Animate a counter from 0 to target number
 */
function animateCounter(element, target) {
    let start = 0;
    const duration = 2000; // ms
    const increment = target / (duration / 16);
    const startTime = performance.now();
    
    function updateCounter(timestamp) {
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Use easing function for smoother animation
        const easedProgress = 1 - Math.pow(1 - progress, 3); // Cubic ease out
        const currentCount = Math.floor(target * easedProgress);
        
        // Format number with commas for thousands
        element.textContent = currentCount.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(updateCounter);
}

/**
 * Logo and Special Element Animations
 */
function initLogoAnimations() {
    // Animate logo
    const logo = document.querySelector('.logo, header img');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(5deg) scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(0) scale(1)';
        });
    }
    
    // Add a subtle animation to the hero section
    const heroSection = document.querySelector('.hero, section:first-of-type');
    if (heroSection) {
        heroSection.style.position = 'relative';
        heroSection.style.overflow = 'hidden';
        
        // Create animated background element
        const animatedBg = document.createElement('div');
        animatedBg.style.cssText = `
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, rgba(21, 128, 61, 0.05) 0%, rgba(21, 128, 61, 0) 70%);
            animation: rotateBg 20s linear infinite;
            z-index: 1;
            pointer-events: none;
        `;
        
        // Add keyframe for background rotation
        const keyframes = document.createElement('style');
        keyframes.textContent = `
            @keyframes rotateBg {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(keyframes);
        
        // Insert animated background
        heroSection.insertBefore(animatedBg, heroSection.firstChild);
        
        // Ensure content is above the animated background
        const heroContent = heroSection.querySelector('.container, div');
        if (heroContent) {
            heroContent.style.position = 'relative';
            heroContent.style.zIndex = '2';
        }
    }
}

// Add a back-to-top button with animation
function addBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background-color: #15803d;
        color: white;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Call back-to-top button function
addBackToTopButton();

// Add Font Awesome if not already included
function addFontAwesome() {
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const fontAwesome = document.createElement('link');
        fontAwesome.rel = 'stylesheet';
        fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(fontAwesome);
    }
}

// Call Font Awesome function
addFontAwesome();
