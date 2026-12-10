import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode, isSsrBuild }) => {
    const env = loadEnv(mode, '.', 'PORTFOLIO_');

    return {
        plugins: [react()],
        build: {
            copyPublicDir: !isSsrBuild,
        },
        define: {
            __CONTACT_SETTINGS__: {
                email: env.PORTFOLIO_EMAIL ?? '',
                github: env.PORTFOLIO_GITHUB ?? '',
                linkedin: env.PORTFOLIO_LINKEDIN ?? '',
                facebook: env.PORTFOLIO_FACEBOOK ?? '',
                resume: env.PORTFOLIO_RESUME_URL ?? '',
            },
        },
    };
});
