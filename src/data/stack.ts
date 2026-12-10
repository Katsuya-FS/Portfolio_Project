type SkillGroup = {
    category: string;
    technologies: readonly { name: string; icon: string }[];
    status?: 'Learning' | 'AI-assisted development';
};

export const stack: readonly SkillGroup[] = [
    {
        category: 'Frontend',
        technologies: [
            { name: 'React', icon: 'react' },
            { name: 'TypeScript', icon: 'typescript' },
            { name: 'JavaScript', icon: 'javascript' },
            { name: 'HTML', icon: 'html5' },
            { name: 'CSS', icon: 'css3' },
        ],
    },
    {
        category: 'Backend',
        technologies: [{ name: 'Node.js', icon: 'nodejs' }, { name: 'Express', icon: 'express' }],
        status: 'Learning',
    },
    {
        category: 'Database',
        technologies: [{ name: 'SQL', icon: 'sql' }, { name: 'PostgreSQL', icon: 'postgresql' }],
        status: 'Learning',
    },
    {
        category: 'Build and deployment',
        technologies: [
            { name: 'Vite', icon: 'vitejs' },
            { name: 'Vercel', icon: 'vercel' },
            { name: 'GitHub Pages', icon: 'github' },
        ],
    },
    {
        category: 'AI Agents',
        technologies: [{ name: 'Codex', icon: 'codex' }],
        status: 'AI-assisted development',
    },
];
