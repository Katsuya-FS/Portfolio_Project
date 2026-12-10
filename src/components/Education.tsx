import { education } from '../data/education';

export function Education() {
    return (
        <section className="education-section section-shell" id="education" aria-labelledby="education-title">
            <div className="section-intro">
                <h2 id="education-title">Education</h2>
            </div>
            <div className="education-card">
                <span className="education-period">{education.period}</span>
                <h3>{education.program}</h3>
                <p>{education.school}</p>
            </div>
        </section>
    );
}
