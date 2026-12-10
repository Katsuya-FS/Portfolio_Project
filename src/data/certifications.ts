type Certification = {
    id: string;
    title: string;
    image?: { path: string; alt: string; width: number; height: number };
};

export const certifications: readonly Certification[] = [
    { id: 'certificate-1', title: 'Certificate 1' },
    { id: 'certificate-2', title: 'Certificate 2' },
    { id: 'certificate-3', title: 'Certificate 3' },
    { id: 'certificate-4', title: 'Certificate 4' },
    { id: 'certificate-5', title: 'Certificate 5' },
];
