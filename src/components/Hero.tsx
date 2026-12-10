import { assetUrl, githubUrl, resumeUrl } from '../config';
import { profile } from '../data/profile';

export function Hero() {
    return (
        <section className="hero" id="home" aria-labelledby="portfolio-title">
            <div className="hero-inner section-shell">
                <div className="hero-copy">
                    <p className="eyebrow">{profile.role}</p>
                    <h1 id="portfolio-title">{profile.name}</h1>
                    <p className="hero-pitch">{profile.pitch}</p>
                    <div className="button-row">
                        <a className="button button-primary" href="#projects">View projects <span aria-hidden="true">↓</span></a>
                        <a className="button button-quiet" href={githubUrl}>GitHub <span aria-hidden="true">↗</span></a>
                        {resumeUrl && <a className="button button-quiet" href={resumeUrl}>Résumé <span aria-hidden="true">↗</span></a>}
                    </div>
                </div>
                <div className="hero-art">
                    <span className="hero-ornament hero-ornament-devil" aria-hidden="true" />
                    <span className="hero-ornament hero-ornament-spirit" aria-hidden="true" />
                    <figure className="hero-portrait">
                        <img src={assetUrl('img/portrait.webp')} alt={`Portrait of ${profile.name}`} width={740} height={996} fetchPriority="high" />
                    </figure>
                </div>
            </div>
        </section>
    );
}
