import { ThemeCookieLifetimeSeconds } from './constants.js?v=2';

const themeNames = { dark: 'Devil Union', light: 'Spirit Dive' };

export function InitializeTheme() {
    const root = document.documentElement;
    const toggle = document.querySelector('.theme-toggle');
    const label = toggle?.querySelector('.theme-label');
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
        const nextTheme = theme === 'light' ? 'dark' : 'light';
        const name = themeNames[theme];

        root.dataset.theme = theme;
        if (label) label.textContent = name;
        toggle?.setAttribute('aria-label', `${name} theme. Switch to ${themeNames[nextTheme]}`);
        if (themeColor) themeColor.content = themeColor.dataset[theme];
    }

    applyTheme(root.dataset.theme);

    toggle?.addEventListener('click', () => {
        const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(theme);
        document.cookie = `theme=${theme}; Max-Age=${ThemeCookieLifetimeSeconds}; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    });
}
