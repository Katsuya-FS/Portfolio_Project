import { profile } from '../data/profile';

export function Header() {
    return (
        <header className="site-header" id="site-header">
            <a className="logo" href="#home" aria-label={`${profile.name} home`}>
                <span className="clover" aria-hidden="true">
                    <svg viewBox="0 0 48 48">
                        <path d="M24 22C12 22 9 17 11 12c2-5 9-4 13 7Zm2 0c0-12 5-15 10-13s4 9-7 13Zm0 3c12 0 15 5 13 10s-9 4-13-7Zm-3 0c0 12-5 15-10 13s-4-9 7-13Z" fill="currentColor" />
                        <path d="M24 24c-7-7-12-10-15-7 1 5 7 9 15 7Zm0 0c7-7 10-12 7-15-5 1-9 7-7 15Zm0 0c7 7 12 10 15 7-1-5-7-9-15-7Zm0 0c-7 7-10 12-7 15 5-1 9-7 7-15Z" fill="currentColor" opacity=".55" />
                        <path d="M24 25v12" stroke="currentColor" strokeWidth="2" />
                    </svg>
                </span>
                <span>{profile.name}</span>
            </a>

            <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation">
                <span /><span />
            </button>

            <nav id="primary-nav" className="nav-links" aria-label="Primary navigation">
                <a href="#home">Home</a>
                <a href="#stack">Tech Stack</a>
                <a href="#education">Education</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </nav>
            <button className="theme-toggle" type="button" aria-label="Switch to light theme" aria-pressed="false">
                <span className="theme-label">Light Mode</span>
            </button>
            <div className="progress-track" aria-hidden="true"><span id="scroll-progress" /></div>
        </header>
    );
}
