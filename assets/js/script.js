document.addEventListener('DOMContentLoaded', () => {
    // 0. Load Environment Data (if available)
    if (typeof ENV !== 'undefined') {
        const setText = (id, text) => {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        };
        const setLink = (id, url) => {
            const el = document.getElementById(id);
            if (el && url) el.href = url;
        };

        // Hero
        setText('env-name', ENV.NAME);
        setText('env-role', ENV.ROLE);

        // Contact Links & Text
        setLink('env-email-link', `mailto:${ENV.EMAIL}`);
        setText('env-email-text', ENV.EMAIL);

        setLink('env-linkedin-link', ENV.LINKEDIN_URL);
        setText('env-linkedin-text', ENV.LINKEDIN_DISPLAY);

        setLink('env-github-link', ENV.GITHUB_URL);
        setText('env-github-text', ENV.GITHUB_DISPLAY);

        setLink('env-whatsapp-link', `https://wa.me/${ENV.WHATSAPP_NUMBER}`);
        setText('env-whatsapp-text', ENV.WHATSAPP_DISPLAY);
    }

    // 1. Profile Picture Fallback Logic
    const profileContainer = document.getElementById('profile-container');
    const fallbackAvatar = document.getElementById('profile-fallback');
    
    // Array of possible image extensions to check
    const possibleImages = [];
    if (typeof ENV !== 'undefined' && ENV.PROFILE_IMG) {
        possibleImages.push(`assets/images/profile/${ENV.PROFILE_IMG}`);
    }
    possibleImages.push('assets/images/profile/photo.jpg', 'assets/images/profile/photo.png', 'assets/images/profile/photo.jpeg');
    
    function tryLoadImage(index) {
        if (index >= possibleImages.length) {
            // All attempts failed, fallback avatar remains visible
            return;
        }
        
        const img = new Image();
        img.src = possibleImages[index];
        
        img.onload = () => {
            // Image found and loaded successfully!
            img.className = 'profile-img';
            fallbackAvatar.style.display = 'none';
            profileContainer.appendChild(img);
        };
        
        img.onerror = () => {
            // Try the next image
            tryLoadImage(index + 1);
        };
    }
    
    // Start checking for profile images
    tryLoadImage(0);

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.slide-up');
    animatedElements.forEach(el => observer.observe(el));

});
