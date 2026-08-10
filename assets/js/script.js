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

    // 1. Typing Animation for Terminal UI
    const codeBlock = document.getElementById('code-block-target');
    const typeTarget = document.getElementById('type-target');
    
    if (codeBlock) {
        const rawHTML = codeBlock.innerHTML.trim();
        codeBlock.innerHTML = ''; // Clear initially
        
        function typeHTML(element, html, speed, callback) {
            let i = 0;
            let isTag = false;
            let currentHTML = '';
            
            function typeWriter() {
                if (i < html.length) {
                    const char = html.charAt(i);
                    currentHTML += char;
                    
                    if (char === '<') isTag = true;
                    if (char === '>') isTag = false;
                    
                    if (isTag) {
                        i++;
                        typeWriter(); // Skip delay for HTML tags
                    } else {
                        element.innerHTML = currentHTML;
                        i++;
                        setTimeout(typeWriter, speed);
                    }
                } else {
                    if (callback) callback();
                }
            }
            typeWriter();
        }
        
        // Start animating the code block
        setTimeout(() => {
            typeHTML(codeBlock, rawHTML, 15, () => {
                // After code finishes typing, start the role typing
                if (typeTarget) {
                    const textToType = "Designing resilient architectures, leading engineering teams, and building scalable platforms.";
                    let j = 0;
                    typeTarget.textContent = ''; 
                    
                    function roleTypeWriter() {
                        if (j < textToType.length) {
                            typeTarget.textContent += textToType.charAt(j);
                            j++;
                            setTimeout(roleTypeWriter, 40);
                        }
                    }
                    setTimeout(roleTypeWriter, 500);
                }
            });
        }, 500);
    }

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

    // 4. 3D Hover Effect for Cards
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
            // Wait for transition to reset before clearing inline transform
            setTimeout(() => {
                card.style.transform = '';
            }, 300); // matches CSS transition time
        });
    });
    // 5. Portfolio Carousel
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const carousel = document.querySelector('.projects-grid');
    
    if (prevBtn && nextBtn && carousel) {
        prevBtn.addEventListener('click', () => {
            const firstCard = carousel.querySelector('.project-card');
            if(firstCard) {
                const scrollAmount = firstCard.offsetWidth + parseFloat(getComputedStyle(carousel).gap || '32');
                carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            }
        });
        
        nextBtn.addEventListener('click', () => {
            const firstCard = carousel.querySelector('.project-card');
            if(firstCard) {
                const scrollAmount = firstCard.offsetWidth + parseFloat(getComputedStyle(carousel).gap || '32');
                carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        });
    }
});

