import { stack } from '../data/stack';

export function Stack() {
    return (
        <section id="stack" aria-labelledby="stack-title">
            <div className="section-intro">
                <h2 id="stack-title">Technical skills</h2>
            </div>
            <dl className="stack-groups">
                {stack.map(({ category, technologies, status }) => (
                    <div className="stack-group" key={category}>
                        <dt>{category}</dt>
                        <dd>
                            {status && <span className="stack-status">{status}</span>}
                            <ul className="tag-list" role="list">
                                {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
