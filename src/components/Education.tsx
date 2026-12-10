import { education } from '../data/education';

export function Education() {
    return (
        <section className="education-section section-shell" id="education" data-ambient="education">
            <div className="section-intro reveal">
                <p className="eyebrow"><span className="eyebrow-mark">03</span> Education</p>
                <h2>Learning<br /><span>along the way.</span></h2>
                <p>My education, from the first classroom to the one I’m in today.</p>
            </div>

            <ol className="education-list">
                {education.map((record) => (
                    <li className="education-card reveal" key={record.level}>
                        <span className="education-level">{record.level}</span>
                        <div className="education-details">
                            <h3>{record.school}</h3>
                            <p>{record.program}</p>
                        </div>
                        <span className="education-period">{record.period}</span>
                    </li>
                ))}
            </ol>
        </section>
    );
}
