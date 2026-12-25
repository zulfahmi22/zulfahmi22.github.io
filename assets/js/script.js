document.addEventListener('DOMContentLoaded', () => {
    // 1. Load Environment Data (from config.js if loaded)
    if (typeof ENV !== 'undefined') {
        const setText = (id, text) => {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        };
        const setLink = (id, url) => {
            const el = document.getElementById(id);
            if (el && url) el.href = url;
        };
        const setImage = (id, filename) => {
            const el = document.getElementById(id);
            if (el && filename) el.src = `assets/images/profile/${filename}`;
        };

        // Hero
        setText('env-name', ENV.NAME);
        setText('env-role', ENV.ROLE);
        setImage('env-profile-img', ENV.PROFILE_IMG);

        // Contact Links & Text
        setLink('env-email-link', `mailto:${ENV.EMAIL}`);
        setText('env-email-text', ENV.EMAIL);

        setLink('env-linkedin-link', ENV.LINKEDIN_URL);
        setText('env-linkedin-text', ENV.LINKEDIN_DISPLAY);
        setLink('hero-linkedin-link', ENV.LINKEDIN_URL);

        setLink('env-github-link', ENV.GITHUB_URL);
        setText('env-github-text', ENV.GITHUB_DISPLAY);
        setLink('nav-github-link', ENV.GITHUB_URL);

        setLink('env-whatsapp-link', `https://wa.me/${ENV.WHATSAPP_NUMBER}`);
        setText('env-whatsapp-text', ENV.WHATSAPP_DISPLAY);

        // Request CV email shortcut
        const requestCvBtn = document.getElementById('request-cv-btn');
        if (requestCvBtn && ENV.EMAIL) {
            requestCvBtn.href = `mailto:${ENV.EMAIL}?subject=${encodeURIComponent('CV Request — Zulfahmi (Technical Lead)')}`;
        }
    }

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        const handleScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // 3. Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.className = isOpen ? 'ph-bold ph-x' : 'ph-bold ph-list';
            }
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                const icon = navToggle.querySelector('i');
                if (icon) icon.className = 'ph-bold ph-list';
            });
        });
    }

    // 4. Intersection Observer for Scroll Reveal Animations
    const animatedElements = document.querySelectorAll('.slide-up');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.08 });

        animatedElements.forEach(el => observer.observe(el));
    } else {
        animatedElements.forEach(el => el.classList.add('visible'));
    }

    // 5. Copy Email Button
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            const email = (typeof ENV !== 'undefined' && ENV.EMAIL)
                ? ENV.EMAIL
                : (document.getElementById('env-email-text')?.textContent?.trim() || '');

            if (!email) return;

            try {
                await navigator.clipboard.writeText(email);
            } catch {
                const temp = document.createElement('textarea');
                temp.value = email;
                temp.style.position = 'fixed';
                temp.style.opacity = '0';
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                document.body.removeChild(temp);
            }

            copyEmailBtn.classList.add('copied');
            copyEmailBtn.innerHTML = '<i class="ph-bold ph-check"></i> Copied!';
            setTimeout(() => {
                copyEmailBtn.classList.remove('copied');
                copyEmailBtn.innerHTML = '<i class="ph-bold ph-copy"></i> Copy email';
            }, 2200);
        });
    }
});
