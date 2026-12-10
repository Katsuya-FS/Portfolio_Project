import { assetUrl } from '../config';
import { projects } from '../data/projects';


export function Projects() {
    return (
        <section className="projects-section section-shell" id="projects" aria-labelledby="projects-title">
            <div className="section-intro">
                <h2 id="projects-title">Selected projects</h2>
            </div>

            <div className="project-grid">
                {projects.map(({ id, title, summary, decision, tryIt, stack, image, live, repo, featured }) => {
                    const story = (
                        <dl className="project-story">
                            <div>
                                <dt>Try it</dt>
                                <dd>{tryIt}</dd>
                            </div>
                            <div>
                                <dt>Design decision</dt>
                                <dd>{decision}</dd>
                            </div>
                        </dl>
                    );

                    return (
                        <article className={featured ? 'project-card project-card-featured' : 'project-card'} id={id} key={id} aria-labelledby={`${id}-title`}>
                            <div className="project-heading">
                                <h3 id={`${id}-title`}>{title}</h3>
                                <p className="project-summary">{summary}</p>
                            </div>
                            <img
                                className="project-card-image"
                                src={assetUrl(image.path)}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                loading="lazy"
                                decoding="async"
                            />
                            <div className="project-card-copy">
                                <div className="project-links">
                                    <a className="button button-primary" href={live} aria-label={`Live demo for ${title}`}>
                                        Live demo <span aria-hidden="true">↗</span>
                                    </a>
                                    <a className="button button-quiet" href={repo} aria-label={`Source code for ${title}`}>
                                        Source code <span aria-hidden="true">↗</span>
                                    </a>
                                </div>
                                <ul className="tag-list" aria-label="Technologies used" role="list">
                                    {stack.map((technology) => <li key={technology}>{technology}</li>)}
                                </ul>
                                <div className="project-story-wide">{story}</div>
                                <details className="project-disclosure">
                                    <summary>Project details</summary>
                                    {story}
                                </details>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
