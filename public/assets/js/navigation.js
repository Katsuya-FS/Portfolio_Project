export function InitializeNavigation() {
    const menu = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('#primary-nav');

    const header = document.querySelector('#site-header');
    if (!header || !menu || !navigation) return;

    const progress = header.querySelector('.reading-progress');
    let frame = 0;

    function updateProgress() {
        frame = 0;
        const root = document.documentElement;
        const distance = root.scrollHeight - root.clientHeight;
        const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
        progress.style.transform = `scaleX(${fraction})`;
    }

    function scheduleProgress() {
        if (!frame) frame = requestAnimationFrame(updateProgress);
    }

    if (progress) {
        updateProgress();
        window.addEventListener('scroll', scheduleProgress, { passive: true });
        window.addEventListener('resize', scheduleProgress);
        window.addEventListener('pageshow', scheduleProgress);
        new ResizeObserver(scheduleProgress).observe(document.body);
    }

    function setMenuOpen(open) {
        menu.setAttribute('aria-expanded', String(open));
        navigation.classList.toggle('is-open', open);
    }

    menu.addEventListener('click', () => setMenuOpen(menu.getAttribute('aria-expanded') === 'false'));
    navigation.addEventListener('click', (event) => {
        const link = event.target.closest('a');
        if (!link || menu.getAttribute('aria-expanded') !== 'true') return;

        setMenuOpen(false);
        const heading = document.getElementById(link.hash.slice(1))?.querySelector('h2');
        heading?.setAttribute('tabindex', '-1');
        heading?.focus({ preventScroll: true });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false);
            menu.focus();
        }
    });

    matchMedia('(max-width: 840px)').addEventListener('change', () => setMenuOpen(false));
}
