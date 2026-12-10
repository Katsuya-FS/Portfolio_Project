import { contactEmail, linkedinUrl } from '../config';

export function Contact() {
    return (
        <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
            <div className="contact-heading">
                <h2 id="contact-title">Get in touch</h2>
                <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
            <div className="contact-actions">
                <a className="button button-quiet" href="https://github.com/Katsuya-FS">
                    GitHub <span aria-hidden="true">↗</span>
                </a>
                {linkedinUrl ? (
                    <a className="button button-quiet" href={linkedinUrl}>LinkedIn <span aria-hidden="true">↗</span></a>
                ) : (
                    <button className="button button-quiet" type="button" disabled>LinkedIn</button>
                )}
            </div>
        </section>
    );
}
