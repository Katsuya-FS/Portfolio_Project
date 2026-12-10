import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';

export function App({ initialYear }: { initialYear: number }) {
    return (
        <>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <canvas className="ambient-canvas" aria-hidden="true" />
            <Header />
            <main id="main-content">
                <Hero />
                <Stack />
                <Education />
                <Projects />
                <Contact initialYear={initialYear} />
            </main>
        </>
    );
}
