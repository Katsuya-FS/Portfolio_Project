import { assetUrl } from '../config';
import { projects } from '../data/projects';
import { stack } from '../data/stack';

export function Stack() {
    return (
        <section className="stack-section section-shell" id="stack" aria-labelledby="stack-title">
            <div className="section-intro">
                <h2 id="stack-title">Tech Stack</h2>
            </div>
            <div className="stack-groups">
                {stack.map(({ category, technologies, status }) => (
                    <article className="stack-group" key={category}>
                        <h3>{category}</h3>
                        {status && <p className="stack-status">{status}</p>}
                        <ul className="technology-list" role="list">
                            {technologies.map(({ name, icon }) => (
                                <li key={name}>
                                    <img src={assetUrl(`img/tech/${icon}.svg`)} alt="" width={32} height={32} loading="lazy" />
                                    {name}
                                </li>
                            ))}
                        </ul>
                        {category === 'Frontend' && (
                            <a className="stack-evidence" href={`#${projects[0].id}`}>See React and TypeScript in AzurePlay <span aria-hidden="true">↑</span></a>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}
