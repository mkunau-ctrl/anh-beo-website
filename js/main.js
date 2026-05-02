document.addEventListener('DOMContentLoaded', () => {
    // Page Fade-in
    document.body.classList.add('loaded');

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('header__nav--active');
            menuToggle.classList.toggle('header__toggle--active');
            document.body.classList.toggle('no-scroll');
        });
    }

    // Dark Mode Toggle
    const toggleDarkMode = () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        updateDarkModeIcon(isDark);
    };

    const updateDarkModeIcon = (isDark) => {
        const icon = document.querySelector('.dark-mode-icon');
        if (icon) icon.innerText = isDark ? '☀️' : '🌙';
    };

    // Initialize Dark Mode from Local Storage or Time
    const savedDarkMode = localStorage.getItem('darkMode');
    const currentHour = new Date().getHours();
    if (savedDarkMode === 'true' || (savedDarkMode === null && (currentHour >= 18 || currentHour <= 7))) {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon(true);
    }


    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    });

    // Scroll Animations (Reveal)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal--active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Back to Top Logic
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('back-to-top--visible');
            } else {
                backToTop.classList.remove('back-to-top--visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    //* --- Page Loader Effect --- */
    const style = document.createElement('style');
    style.innerHTML = `
        body { opacity: 0; transition: opacity 1s ease-in-out; }
        body.loaded { opacity: 1; }
    `;
    document.head.appendChild(style);

    /* --- Custom Cursor --- */
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const interactiveElements = document.querySelectorAll('a, button, .card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('custom-cursor--hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('custom-cursor--hover'));
    });

    // Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

    /* --- Magnetic Buttons --- */
    const magnets = document.querySelectorAll('.magnetic-wrap');
    if (window.innerWidth > 1024) {
        magnets.forEach((magnet) => {
            magnet.addEventListener('mousemove', (e) => {
                const position = magnet.getBoundingClientRect();
                const x = e.pageX - position.left - position.width / 2;
                const y = e.pageY - position.top - position.height / 2;
                magnet.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            magnet.addEventListener('mouseleave', () => {
                magnet.style.transform = 'translate(0px, 0px)';
            });
        });
    }

    /* --- Staggered Text --- */
    const staggerElements = document.querySelectorAll('.stagger-text');
    staggerElements.forEach(el => {
        const text = el.innerText;
        el.innerText = '';
        const words = text.split(' ');
        words.forEach((word, idx) => {
            const span = document.createElement('span');
            span.innerText = word + (idx < words.length - 1 ? '\u00A0' : '');
            span.style.transitionDelay = `${idx * 0.05}s`;
            el.appendChild(span);
        });
        revealObserver.observe(el);
    });

    // Dark Mode Button Click Listener (if exists)
    const darkModeBtn = document.getElementById('darkModeToggle');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', toggleDarkMode);
    }

    // Menu Filtering Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuGroups = document.querySelectorAll('.menu-group');

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(b => b.classList.remove('filter-btn--active'));
                btn.classList.add('filter-btn--active');

                // Filter items
                menuGroups.forEach(group => {
                    if (filter === 'all' || group.getAttribute('data-category') === filter) {
                        group.style.display = 'block';
                        setTimeout(() => group.style.opacity = '1', 10);
                    } else {
                        group.style.opacity = '0';
                        setTimeout(() => group.style.display = 'none', 300);
                    }
                });
            });
        });
    }
});

