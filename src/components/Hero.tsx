import { assetUrl } from '../config';
import { profile } from '../data/profile';

export function Hero() {
    return (
        <section className="hero section-shell" id="home" data-ambient="hero">
            <div className="hero-art">
                <div className="magic-circle circle-one" aria-hidden="true" />
                <div className="magic-circle circle-two" aria-hidden="true" />
                <figure className="hero-portrait">
                    <img src={assetUrl('img/ProfilePicture.jpg')} alt={`Portrait of ${profile.name}`} width="530" height="768" fetchPriority="high" />
                </figure>
            </div>
            <div className="hero-clover-effect" aria-hidden="true">✿</div>

            <div className="hero-copy reveal">
                <p className="eyebrow"><span className="eyebrow-mark">✳</span>{profile.location}</p>
                <h1>{profile.name}<span className="hero-period">.</span></h1>
                <p className="hero-role">{profile.role}</p>
                <p className="hero-pitch">{profile.pitch}</p>
                <div className="button-row">
                    <a className="button button-primary" href="#projects">View projects <span>↘</span></a>
                    <a className="button button-quiet" href="#contact">Contact me <span>↗</span></a>
                </div>
                <p className="hero-about">{profile.about}</p>
            </div>

            <a className="scroll-cue" href="#stack"><span className="scroll-line" /> Scroll to explore</a>
        </section>
    );
}
