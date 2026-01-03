document.addEventListener('DOMContentLoaded', () => {
    // Determine language from query param or default to 'en'
    const urlParams = new URLSearchParams(window.location.search);
    let lang = urlParams.get('lang') || 'en';

    // Validate language
    if (!translations[lang]) {
        lang = 'en';
    }

    setLanguage(lang);

    // Theme Handling Initialization
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const toggleBtn = document.getElementById('theme-toggle');

    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = 'light';

            // If no data-theme is set, we assume we are using system preference
            // So we need to switch to the OPPOSITE of system preference initially
            if (!currentTheme) {
                newTheme = systemPrefersDark ? 'light' : 'dark';
            } else {
                newTheme = currentTheme === 'light' ? 'dark' : 'light';
            }

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            // Change icon to 'X' or toggle state if desired
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });
    }

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

function setLanguage(lang) {
    // 1. Update text content
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getNestedTranslation(translations[lang], key);
        if (translation) {
            // Check if content has HTML tags (like <br>)
            if (translation.includes('<')) {
                element.innerHTML = translation;
            } else {
                element.textContent = translation;
            }
        }
    });

    // 2. Update image alt texts
    document.querySelectorAll('[data-i18n-alt]').forEach(element => {
        const key = element.getAttribute('data-i18n-alt');
        const translation = getNestedTranslation(translations[lang], key);
        if (translation) {
            element.alt = translation;
        }
    });

    // 3. Update Dropdown Button Text
    const currentLangBtn = document.querySelector('.current-lang');
    if (currentLangBtn) {
        currentLangBtn.textContent = lang.toUpperCase();
    }

    // 4. Update html lang attribute
    document.documentElement.lang = lang;
}

function getNestedTranslation(obj, path) {
    return path.split('.').reduce((prev, curr) => {
        return prev ? prev[curr] : null;
    }, obj);
}
