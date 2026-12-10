import { visibleCertifications } from '../data/certifications';
import { profile } from '../data/profile';

export function Header() {
    return (
        <header className="site-header" id="site-header">
            <div className="header-inner section-shell">
                <a className="logo" href="#home" aria-label={`${profile.name} home`}>
                    <span className="clover" aria-hidden="true">
                        <svg viewBox="0 0 48 48">
                            <path d="M24 22C12 22 9 17 11 12c2-5 9-4 13 7Zm2 0c0-12 5-15 10-13s4 9-7 13Zm0 3c12 0 15 5 13 10s-9 4-13-7Zm-3 0c0 12-5 15-10 13s-4-9 7-13Z" fill="currentColor" />
                            <path d="M24 25v12" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    </span>
                    <span>{profile.name}</span>
                </a>

                <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
                    Menu
                </button>
                <nav id="primary-nav" className="nav-links" aria-label="Primary navigation">
                    <a href="#projects">Projects</a>
                    <a href="#stack">Tech Stack</a>
                    <a href="#education">Education</a>
                    {visibleCertifications.length > 0 && <a href="#certifications">Certifications</a>}
                    <a href="#contact">Contact</a>
                </nav>
                <button className="theme-toggle" type="button">
                    <span className="theme-icon" aria-hidden="true">◐</span>
                    <span className="theme-label">Devil Union</span>
                </button>
            </div>
            <span className="reading-progress" aria-hidden="true" />
        </header>
    );
}
