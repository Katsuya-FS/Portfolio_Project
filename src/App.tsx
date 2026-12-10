import { useEffect, useState } from 'react';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';
import { visibleCertifications } from './data/certifications';
import { profile } from './data/profile';

export function App({ initialYear }: { initialYear: number }) {
    const [year, setYear] = useState(initialYear);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <Header />
            <main id="main-content" tabIndex={-1}>
                <Hero />
                <Projects />
                <div className="profile-grid section-shell">
                    <Stack />
                    <div className="profile-sidebar">
                        <Education />
                    </div>
                </div>
                {visibleCertifications.length > 0 && <Certifications />}
                <Contact />
            </main>
            <footer className="site-footer section-shell">
                <span>© {year} {profile.name}</span>
                <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
            </footer>
        </>
    );
}
