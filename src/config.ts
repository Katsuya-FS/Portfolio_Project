declare const __CONTACT_SETTINGS__: {
    email: string;
    linkedin: string;
    resume: string;
};

const { email, linkedin, resume } = __CONTACT_SETTINGS__;
export const contactEmail = email || 'alcordo.cyronejames11@gmail.com';

function publicHttpsUrl(value: string) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch {
        return '';
    }
}

export const resumeUrl = publicHttpsUrl(resume);
export const linkedinUrl = publicHttpsUrl(linkedin);

export function assetUrl(path: string) {
    return `${import.meta.env.BASE_URL}assets/${path}`;
}
