declare const __CONTACT_SETTINGS__: {
    email: string;
    github: string;
    linkedin: string;
    facebook: string;
};

const { email, github, linkedin, facebook } = __CONTACT_SETTINGS__;

export const contactEmail = email || 'alcordo.cyronejames11@gmail.com';

export const socialLinks = [
    { type: 'GitHub', label: 'View my projects', url: github || 'https://github.com/Katsuya-FS' },
    { type: 'LinkedIn', label: 'Connect with me', url: linkedin },
    { type: 'Facebook', label: 'View my profile', url: facebook || 'https://web.facebook.com/alcordo.cyronejames' },
];

export function assetUrl(path: string) {
    return `${import.meta.env.BASE_URL}assets/${path}`;
}
