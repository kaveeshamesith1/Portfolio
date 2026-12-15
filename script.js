// Portfolio interactions

const body = document.body;

const themeButton = document.getElementById('theme-toggle');
const themeIcon = themeButton.querySelector('iconify-icon');

const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme) {
    body.classList.toggle('light', savedTheme === 'light');
} else {
    body.classList.toggle(
        'light',
        !window.matchMedia('(prefers-color-scheme: dark)').matches
    );
}

function updateThemeIcon() {
    themeIcon.setAttribute(
        'icon',
        body.classList.contains('light')
            ? 'ph:moon-bold'
            : 'ph:sun-bold'
    );
}

updateThemeIcon();

themeButton.addEventListener('click', () => {
    body.classList.toggle('light');

    localStorage.setItem(
        'portfolio-theme',
        body.classList.contains('light') ? 'light' : 'dark'
    );

    updateThemeIcon();
});


// Mobile menu

const menuButton = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

menuButton.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(open));

    menuButton
        .querySelector('iconify-icon')
        .setAttribute(
            'icon',
            open ? 'ph:x-bold' : 'ph:list-bold'
        );
});

mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('open');

        menuButton.setAttribute('aria-expanded', 'false');

        menuButton
            .querySelector('iconify-icon')
            .setAttribute('icon', 'ph:list-bold');
    });
});


// Current year

document.getElementById('year').textContent =
    new Date().getFullYear();


// Scroll reveal animation

const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

document.querySelectorAll('.reveal').forEach(element => {
    revealObserver.observe(element);
});


// Highlight current navigation item

const sections = [
    ...document.querySelectorAll('main section[id]')
];

const navLinks = [
    ...document.querySelectorAll('.nav-link')
];

const sectionObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') ===
                        '#' + entry.target.id
                    );
                });
            }
        });
    },
    {
        rootMargin: '-35% 0px -55% 0px'
    }
);

sections.forEach(section => {
    sectionObserver.observe(section);
});


// 3D Profile Card Animation

const tiltCard = document.querySelector('.tilt-card');

if (
    tiltCard &&
    window.matchMedia('(hover:hover) and (pointer:fine)').matches
) {
    tiltCard.addEventListener('mousemove', event => {
        const rect = tiltCard.getBoundingClientRect();

        const x =
            (event.clientX - rect.left) / rect.width - 0.5;

        const y =
            (event.clientY - rect.top) / rect.height - 0.5;

        tiltCard.style.transform =
            `rotateY(${-x * 16}deg)
             rotateX(${y * 12}deg)
             translateY(-5px)`;
    });

    tiltCard.addEventListener('mouseleave', () => {
        tiltCard.style.transform =
            'rotateY(-12deg) rotateX(5deg)';
    });
}