import { useState } from 'react';
import { assetUrl } from '../config';
import { visibleCertifications as certifications } from '../data/certifications';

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
            <div className="certificate-carousel" data-single={count === 1}>
                {count > 1 && <button
                    className="button button-quiet certificate-arrow"
                    type="button"
                    aria-label="Previous certificate"
                    onClick={() => setActiveIndex((index) => wrap(index - 1))}
                >
                    <span aria-hidden="true">←</span>
                </button>}
                <div className="certificate-stack">
                    {certifications.map((certificate, index) => {
                        const offset = wrap(index - activeIndex);
                        let slot = 'hidden';
                        if (offset === 0) slot = 'active';
                        else if (offset === 1) slot = 'next';
                        else if (offset === count - 1) slot = 'previous';

                        return (
                            <div
                                key={certificate.id}
                                className="certificate-card"
                                data-slot={slot}
                                aria-hidden={slot !== 'active'}
                            >
                                <div className="certificate-art">
                                    <CertificateArtwork image={certificate.image} />
                                </div>
                                <div className="certificate-details">
                                    <h3>{certificate.title}</h3>
                                    {certificate.kind === 'credential'
                                        ? <p>{certificate.issuer} · {certificate.date}</p>
                                        : <p>Placeholder</p>}
                                </div>
                            </div>
                        );
                    })}
                </div>
                {count > 1 && <button
                    className="button button-quiet certificate-arrow"
                    type="button"
                    aria-label="Next certificate"
                    onClick={() => setActiveIndex((index) => wrap(index + 1))}
                >
                    <span aria-hidden="true">→</span>
                </button>}
            </div>
            {count > 1 && <p className="certificate-position" role="status" aria-atomic="true">
                <span className="certificate-announcement">{active.title}, </span>
                {activeIndex + 1} of {count}
            </p>}
        </section>
    );
}
