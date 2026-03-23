'use strict';

/* ═══════════════════════════════════════════════
   NOVIS ENERGY — main.js
   ═══════════════════════════════════════════════ */

/* ─────────────────────────────────────
   THEME TOGGLE
───────────────────────────────────── */
const html = document.documentElement;

// Labels for each mode
const THEME_CONFIG = {
    light: { icon: '🌙', label: 'DARK', drawerLabel: 'Switch to Dark Mode' },
    dark: { icon: '☀️', label: 'LIGHT', drawerLabel: 'Switch to Light Mode' },
};

function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('novis-theme', theme);

    const cfg = THEME_CONFIG[theme];

    // Update nav toggle
    const navToggle = document.getElementById('themeToggle');
    if (navToggle) {
        navToggle.querySelector('.theme-icon').textContent = cfg.icon;
        navToggle.querySelector('.theme-label').textContent = cfg.label;
    }

    // Update drawer toggle
    const drawerToggle = document.getElementById('drawerThemeToggle');
    if (drawerToggle) {
        drawerToggle.querySelector('.theme-icon').textContent = cfg.icon;
        drawerToggle.querySelector('.theme-label').textContent = cfg.drawerLabel;
    }
}

function toggleTheme() {
    const current = html.getAttribute('data-theme') || 'light';
    applyTheme(current === 'light' ? 'dark' : 'light');
}

// Init theme from localStorage or system preference
(function initTheme() {
    const saved = localStorage.getItem('novis-theme');
    if (saved) {
        applyTheme(saved);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }
})();


/* ─────────────────────────────────────
   PAGE ROUTING
───────────────────────────────────── */
const ALL_PAGES = [
    'home', 'services-page', 'solar', 'gas-biofuels',
    'sustainable-transport', 'wind-farms', 'geothermal', 'waste-to-energy'
];

const SCROLL_TARGETS = {
    about: 'home-about',
    services: 'home-services',
    contact: 'home-contact',
};

function navigate(pageId) {
    ALL_PAGES.forEach(id => {
        document.getElementById('page-' + id).classList.toggle('active', id === pageId);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    history.pushState({ page: pageId }, '', '#' + pageId);
    syncNavActive(pageId);
}

function scrollHome(target) {
    const homePage = document.getElementById('page-home');
    if (!homePage.classList.contains('active')) {
        navigate('home');
        setTimeout(() => {
            document.getElementById(SCROLL_TARGETS[target])
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
    } else {
        document.getElementById(SCROLL_TARGETS[target])
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function syncNavActive(pageId) {
    document.querySelectorAll('nav .nav-btn[data-page]').forEach(btn => {
        const p = btn.getAttribute('data-page');
        btn.classList.toggle('active',
            p === pageId ||
            (p === 'home' && pageId === 'home') ||
            (p === 'services-page' && pageId === 'services-page')
        );
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const hash = location.hash.replace('#', '');
    if (hash && ALL_PAGES.includes(hash)) {
        navigate(hash);
    } else {
        syncNavActive('home');
    }
});

window.addEventListener('popstate', e => {
    if (e.state?.page) navigate(e.state.page);
});


/* ─────────────────────────────────────
   CAROUSEL
───────────────────────────────────── */
const TOTAL_SLIDES = 9;
let curSlide = 0;
let carouselTimer = null;

const track = document.getElementById('carouselTrack');
const dotsWrap = document.getElementById('dots');

// Build dots
for (let i = 0; i < TOTAL_SLIDES; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(d);
}

function goTo(index) {
    curSlide = (index + TOTAL_SLIDES) % TOTAL_SLIDES;
    track.style.transform = `translateX(-${curSlide * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, j) => {
        d.classList.toggle('active', j === curSlide);
    });
    restartTimer();
}

function carouselPrev() { goTo(curSlide - 1); }
function carouselNext() { goTo(curSlide + 1); }

function restartTimer() {
    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => goTo(curSlide + 1), 5000);
}

// Pause on hover
const carouselWrap = document.querySelector('.carousel-wrap');
carouselWrap?.addEventListener('mouseenter', () => clearInterval(carouselTimer));
carouselWrap?.addEventListener('mouseleave', restartTimer);

// Touch swipe
let touchStartX = 0;
carouselWrap?.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
carouselWrap?.addEventListener('touchend', e => {
    const delta = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(delta) > 50) delta > 0 ? carouselNext() : carouselPrev();
}, { passive: true });

restartTimer();


/* ─────────────────────────────────────
   HEADER SCROLL
───────────────────────────────────── */
const mainHeader = document.getElementById('mainHeader');
window.addEventListener('scroll', () => {
    mainHeader.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });


/* ─────────────────────────────────────
   MOBILE DRAWER
───────────────────────────────────── */
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');

document.getElementById('hamburger').addEventListener('click', () => {
    drawer.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'ArrowLeft') carouselPrev();
    if (e.key === 'ArrowRight') carouselNext();
});


/* ─────────────────────────────────────
   FORMLY-STYLE CONTACT FORM
───────────────────────────────────── */
const FORM_SCHEMA = [
    {
        name: 'name',
        rules: [
            { test: v => v.trim().length > 0, msg: 'Full name is required.' },
            { test: v => v.trim().length >= 2, msg: 'Name must be at least 2 characters.' },
        ],
    },
    {
        name: 'email',
        rules: [
            { test: v => v.trim().length > 0, msg: 'Email address is required.' },
            { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email address.' },
        ],
    },
    {
        name: 'subject',
        rules: [
            { test: v => v.trim().length > 0, msg: 'Subject is required.' },
            { test: v => v.trim().length >= 4, msg: 'Subject must be at least 4 characters.' },
        ],
    },
    {
        name: 'message',
        rules: [
            { test: v => v.trim().length > 0, msg: 'Message is required.' },
            { test: v => v.trim().length >= 20, msg: 'Please write at least 20 characters.' },
        ],
    },
];

function validateField(name, value) {
    const schema = FORM_SCHEMA.find(f => f.name === name);
    if (!schema) return null;
    for (const rule of schema.rules) {
        if (!rule.test(value)) return rule.msg;
    }
    return null;
}

function setFieldError(name, msg) {
    const input = document.querySelector(`[name="${name}"]`);
    const errEl = document.getElementById(`err-${name}`);
    if (!input || !errEl) return;
    if (msg) {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        errEl.textContent = msg;
        errEl.classList.add('visible');
    } else {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        errEl.textContent = '';
        errEl.classList.remove('visible');
    }
}

function clearAllFields() {
    FORM_SCHEMA.forEach(({ name }) => {
        const input = document.querySelector(`[name="${name}"]`);
        const errEl = document.getElementById(`err-${name}`);
        input?.classList.remove('is-valid', 'is-invalid');
        if (errEl) { errEl.textContent = ''; errEl.classList.remove('visible'); }
    });
}

function validateAll() {
    let valid = true;
    let firstBad = null;
    FORM_SCHEMA.forEach(({ name }) => {
        const input = document.querySelector(`[name="${name}"]`);
        if (!input) return;
        const err = validateField(name, input.value);
        setFieldError(name, err);
        if (err && !firstBad) firstBad = input;
        if (err) valid = false;
    });
    if (firstBad) {
        firstBad.focus();
        const form = document.getElementById('novisForm');
        form.classList.remove('shake');
        void form.offsetWidth;
        form.classList.add('shake');
        setTimeout(() => form.classList.remove('shake'), 450);
    }
    return valid;
}

function setLoading(on) {
    const btn = document.querySelector('.btn-submit');
    const spinner = document.getElementById('btnSpinner');
    const text = btn.querySelector('.btn-text');
    btn.disabled = on;
    spinner.classList.toggle('active', on);
    text.textContent = on ? 'SENDING...' : 'SEND MESSAGE';
}

function setStatus(msg, type) {
    const el = document.getElementById('formStatus');
    el.textContent = msg;
    el.className = 'form-status' + (type ? ' ' + type : '');
}

document.addEventListener('DOMContentLoaded', () => {
    // Attach live validation
    FORM_SCHEMA.forEach(({ name }) => {
        const input = document.querySelector(`[name="${name}"]`);
        if (!input) return;
        input.addEventListener('blur', () => setFieldError(name, validateField(name, input.value)));
        input.addEventListener('input', () => {
            if (input.classList.contains('is-invalid')) {
                setFieldError(name, validateField(name, input.value));
            }
        });
    });

    // Submit
    const form = document.getElementById('novisForm');
    if (!form) return;

    form.addEventListener('submit', async e => {
        e.preventDefault();
        setStatus('');
        if (!validateAll()) return;

        const data = Object.fromEntries(new FormData(form).entries());
        setLoading(true);

        // Simulate network request (replace with real fetch)
        await new Promise(res => setTimeout(res, 1400));

        setLoading(false);
        setStatus('✓ Message sent! We\'ll be in touch soon.', 'success');
        form.reset();
        clearAllFields();

        // Open mailto as actual delivery fallback
        const subject = encodeURIComponent(data.subject || 'Novis Energy Enquiry');
        const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
        window.location.href = `mailto:info@novisenergy.ng?subject=${subject}&body=${body}`;
    });
});