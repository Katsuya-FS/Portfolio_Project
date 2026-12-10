import { contactEmail, socialLinks } from '../config';

export function Contact() {
    return (
        <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
            <div className="contact-heading">
                <h2 id="contact-title">Get in touch</h2>
                <a className="button button-primary" href={`mailto:${contactEmail}`}>Email me</a>
            </div>
            <ul className="social-links" role="list">
                {socialLinks.filter(({ url }) => url !== '').map(({ type, url }) => (
                    <li key={type}>
                        <a className="button button-quiet" href={url}>
                            {type} <span aria-hidden="true">↗</span>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
