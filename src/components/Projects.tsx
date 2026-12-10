import { Fragment } from 'react';
import { assetUrl } from '../config';
import { projects } from '../data/projects';

export function Projects() {
    return (
        <section className="projects-section" id="projects" data-ambient="projects">
            <div className="section-intro section-shell reveal">
                <p className="eyebrow"><span className="eyebrow-mark">04</span> Projects</p>
                <h2>Made with<br /><span>purpose.</span></h2>
                <p>A few projects that I created.</p>
            </div>

            <div className="project-carousel" aria-label="Project carousel">
                <div className="project-controls section-shell">
                    <p className="carousel-count" aria-live="polite"><span data-current-project="">01</span>{` / ${String(projects.length).padStart(2, '0')}`}</p>
                    <p className="carousel-hint">Scroll to explore projects</p>
                </div>

                <div className="project-track" data-project-track="" role="list" aria-label="Projects" tabIndex={0}>
                    {projects.map((project, index) => {
                        const dialogId = `project-details-${index}`;
                        const projectNumber = `0${index + 1}`;
                        const isActive = index === 0;

                        return (
                            <Fragment key={project.title}>
                                <article className="project-slide" role="listitem">
                                    <button
                                        className={`project-card${isActive ? ' is-active' : ''}`}
                                        type="button"
                                        data-project-card=""
                                        aria-haspopup="dialog"
                                        aria-controls={dialogId}
                                        aria-current={isActive}
                                        aria-label={`View details for ${project.title}`}
                                    >
                                        <span className="project-card-image">
                                            <img src={assetUrl(project.image)} alt={project.alt} loading="lazy" />
                                            <span className="visual-index">{`${projectNumber} / PROJECT`}</span>
                                        </span>
                                        <span className="project-card-copy">
                                            <span className="project-eyebrow" />
                                            <span className="project-card-title">{project.title}</span>
                                            <span className="project-summary">{project.summary}</span>
                                            <span className="tag-list" aria-label="Technology used">
                                                {project.stack.map((technology) => <span key={technology}>{technology}</span>)}
                                            </span>
                                            <span className="project-card-action">Explore project <span aria-hidden="true">↗</span></span>
                                        </span>
                                    </button>
                                </article>

                                <dialog className="project-dialog" id={dialogId} aria-labelledby={`${dialogId}-title`}>
                                    <div className="project-dialog-content">
                                        <div className="project-dialog-cover">
                                            <img src={assetUrl(project.image)} alt={project.alt} />
                                            <span className="visual-index">{`${projectNumber} / PROJECT`}</span>
                                        </div>
                                        <div className="project-dialog-details">
                                            <button className="dialog-close" type="button" data-dialog-close="" aria-label="Close project details">×</button>
                                            <p className="eyebrow">{`Project details · ${projectNumber}`}</p>
                                            <h3 id={`${dialogId}-title`}>{project.title}</h3>
                                            <div className="project-story">
                                                <div>
                                                    <h4>About The Project</h4>
                                                    <p>{project.aboutProject ?? project.problem ?? ''}</p>
                                                </div>
                                            </div>
                                            <ul className="tag-list" aria-label="Technologies used">
                                                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                                            </ul>
                                            <div className="project-links">
                                                {project.live !== '#' && (
                                                    <a className="project-live-button" href={project.live} target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span></a>
                                                )}
                                                {project.repo !== '#' ? (
                                                    <a className="project-repository-button" href={project.repo} target="_blank" rel="noopener noreferrer">GitHub repository <span aria-hidden="true">↗</span></a>
                                                ) : (
                                                    <button className="project-repository-button is-placeholder" type="button" disabled>GitHub repository <span aria-hidden="true">↗</span></button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </dialog>
                            </Fragment>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
