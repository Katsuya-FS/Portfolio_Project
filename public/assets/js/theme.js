import { ThemeCookieLifetimeSeconds } from './constants.js?v=2';

export function InitializeTheme() {
    const root = document.documentElement;
    const toggle = document.querySelector('.theme-toggle');
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
        const isLight = theme === 'light';
        root.dataset.theme = theme;
        toggle?.setAttribute('aria-pressed', String(isLight));
        themeColor?.setAttribute('content', isLight ? '#faf8f5' : '#141218');
    }

    applyTheme(root.dataset.theme);

    toggle?.addEventListener('click', () => {
        const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(theme);
        document.cookie = `theme=${theme}; Max-Age=${ThemeCookieLifetimeSeconds}; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    });
}
