import { assetUrl } from '../config';
import { stack } from '../data/stack';

export function Stack() {
    return (
        <section className="stack-section" id="stack" aria-labelledby="stack-title">
            <div className="section-intro">
                <h2 id="stack-title">Tech Stack</h2>
            </div>
            <div className="stack-groups">
                {stack.map(({ category, technologies }) => (
                    <article className="stack-group" key={category}>
                        <h3>{category}</h3>
                        <ul className="technology-list" role="list">
                            {technologies.map(({ name, icon }) => (
                                <li key={name}>
                                    <img src={assetUrl(`img/tech/${icon}.svg`)} alt="" width={32} height={32} loading="lazy" />
                                    {name}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}
