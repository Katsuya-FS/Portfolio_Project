type Certification = {
    id: string;
    title: string;
    image?: { path: string; alt: string; width: number; height: number };
} & (
    | { kind: 'placeholder' }
    | { kind: 'credential'; issuer: string; date: string }
);

export const certifications: readonly Certification[] = [
    { kind: 'placeholder', id: 'certificate-1', title: 'Certificate 1' },
    { kind: 'placeholder', id: 'certificate-2', title: 'Certificate 2' },
    { kind: 'placeholder', id: 'certificate-3', title: 'Certificate 3' },
    { kind: 'placeholder', id: 'certificate-4', title: 'Certificate 4' },
    { kind: 'placeholder', id: 'certificate-5', title: 'Certificate 5' },
];

const credentials = certifications.filter((certificate) => certificate.kind === 'credential');

export const visibleCertifications = import.meta.env.DEV || credentials.length === 0
    ? certifications
    : credentials;
