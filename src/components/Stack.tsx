import { stack } from '../data/stack';

export function Stack() {
    return (
        <section className="stack-section section-shell" id="stack" data-ambient="stack">
            <div className="section-intro reveal">
                <p className="eyebrow"><span className="eyebrow-mark">02</span> Tech Stack</p>
                <h2>Tools of<br /><span>the trade.</span></h2>
                <p>A growing collection of technologies I use for devs.</p>
            </div>

            <div className="stack-groups">
                {Object.entries(stack).map(([category, technologies]) => (
                    <article className="grimoire-card reveal" key={category}>
                        <span className="card-sigil" aria-hidden="true">✳</span>
                        <p className="card-index">{category.toUpperCase()}</p>
                        <h3>{category}</h3>
                        <ul className="tag-list">
                            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}
