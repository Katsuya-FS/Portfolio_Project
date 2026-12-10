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
                linkedin: env.PORTFOLIO_LINKEDIN ?? '',
                resume: env.PORTFOLIO_RESUME_URL ?? '',
            },
        },
    };
});
