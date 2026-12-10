import { useEffect, useState } from 'react';
import { contactEmail, socialLinks } from '../config';
import { profile } from '../data/profile';

export function Contact({ initialYear }: { initialYear: number }) {
    const [year, setYear] = useState(initialYear);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <>
            <section className="contact-section section-shell" id="contact" data-ambient="contact">
                <div className="contact-heading reveal">
                    <p className="eyebrow"><span className="eyebrow-mark">05</span> Get in touch</p>
                    <h2>Let’s<br /><span>connect.</span></h2>
                    <p>Find me online and get in touch through any of these channels.</p>
                </div>

                <div className="social-links reveal" aria-label="Contact and social links">
                    <a className="social-card" href={`mailto:${contactEmail}`}>
                        <span className="social-type">Email</span>
                        <span className="social-value">{contactEmail}</span>
                        <span className="social-arrow" aria-hidden="true">↗</span>
                    </a>
                    {socialLinks.filter(({ url }) => url !== '').map(({ type, label, url }) => (
                        <a className="social-card" href={url} target="_blank" rel="noopener noreferrer" key={type}>
                            <span className="social-type">{type}</span>
                            <span className="social-value">{label}</span>
                            <span className="social-arrow" aria-hidden="true">↗</span>
                        </a>
                    ))}
                </div>
            </section>

            <footer className="site-footer section-shell">
                <div className="footer-bottom">
                    <span>{`© ${year} ${profile.name}`}</span>
                    <span>Built with curiosity &amp; passion.</span>
                    <a href="#home">Back to top ↑</a>
                </div>
            </footer>
        </>
    );
}
