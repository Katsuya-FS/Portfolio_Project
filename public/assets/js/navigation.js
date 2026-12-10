export function InitializeNavigation() {
    const menu = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('#primary-nav');

    if (!menu || !navigation) return;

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
