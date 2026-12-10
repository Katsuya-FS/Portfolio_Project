import { useState } from 'react';
import { assetUrl } from '../config';
import { certifications } from '../data/certifications';

type Certification = (typeof certifications)[number];

function CertificateArtwork({ image }: Pick<Certification, 'image'>) {
    if (image) {
        return (
            <img
                className="certificate-image"
                src={assetUrl(image.path)}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
            />
        );
    }

    return (
        <div className="certificate-preview" aria-hidden="true">
            <span className="certificate-seal" />
        </div>
    );
}

const count = certifications.length;

function wrap(index: number) {
    return (index + count) % count;
}

export function Certifications() {
    const [activeIndex, setActiveIndex] = useState(0);
    const active = certifications[activeIndex];
    const previous = certifications[wrap(activeIndex - 1)];
    const next = certifications[wrap(activeIndex + 1)];

    return (
        <section
            className="certifications-section section-shell"
            id="certifications"
            aria-labelledby="certifications-title"
            aria-roledescription="carousel"
        >
            <div className="section-intro">
                <h2 id="certifications-title">Certifications</h2>
            </div>
            <div className="certificate-carousel">
                <button
                    className="button button-quiet certificate-arrow"
                    type="button"
                    aria-label="Previous certificate"
                    onClick={() => setActiveIndex((index) => wrap(index - 1))}
                >
                    <span aria-hidden="true">←</span>
                </button>
                <div className="certificate-stack">
                    <div className="certificate-neighbor certificate-neighbor-previous" aria-hidden="true">
                        <CertificateArtwork image={previous.image} />
                    </div>
                    <div className="certificate-neighbor certificate-neighbor-next" aria-hidden="true">
                        <CertificateArtwork image={next.image} />
                    </div>
                    <div className="certificate-card">
                        <CertificateArtwork image={active.image} />
                        <div className="certificate-details">
                            <h3>{active.title}</h3>
                            {!active.image && <p>Placeholder</p>}
                        </div>
                    </div>
                </div>
                <button
                    className="button button-quiet certificate-arrow"
                    type="button"
                    aria-label="Next certificate"
                    onClick={() => setActiveIndex((index) => wrap(index + 1))}
                >
                    <span aria-hidden="true">→</span>
                </button>
            </div>
            <p className="certificate-position" role="status" aria-atomic="true">
                <span className="certificate-announcement">{active.title}, </span>
                {activeIndex + 1} of {count}
            </p>
        </section>
    );
}
