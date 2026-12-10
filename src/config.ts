declare const __CONTACT_SETTINGS__: {
    email: string;
    github: string;
    linkedin: string;
    facebook: string;
    resume: string;
};

const { email, github, linkedin, facebook, resume } = __CONTACT_SETTINGS__;

export const contactEmail = email || 'alcordo.cyronejames11@gmail.com';
export const githubUrl = github || 'https://github.com/Katsuya-FS';

function publicHttpsUrl(value: string) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch {
        return '';
    }
}

export const resumeUrl = publicHttpsUrl(resume);

export const socialLinks = [
    { type: 'GitHub', label: 'View my projects', url: githubUrl },
    { type: 'LinkedIn', label: 'Connect with me', url: linkedin },
    { type: 'Facebook', label: 'View my profile', url: facebook || 'https://web.facebook.com/alcordo.cyronejames' },
];

export function assetUrl(path: string) {
    return `${import.meta.env.BASE_URL}assets/${path}`;
}
