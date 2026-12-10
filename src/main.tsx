import { useEffect } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { assetUrl } from './config';

function BrowserApp({ initialYear }: { initialYear: number }) {
    useEffect(() => {
        const interactionScript = document.createElement('script');
        interactionScript.type = 'module';
        interactionScript.src = assetUrl('js/main.js?v=15');
        document.head.append(interactionScript);

        return () => interactionScript.remove();
    }, []);

    return <App initialYear={initialYear} />;
}

const root = document.getElementById('root');
if (!root) throw new Error('Portfolio root element is missing.');

if (root.dataset.renderedYear) {
    hydrateRoot(root, <BrowserApp initialYear={Number(root.dataset.renderedYear)} />);
} else {
    createRoot(root).render(<BrowserApp initialYear={new Date().getFullYear()} />);
}
