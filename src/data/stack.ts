type SkillGroup = {
    category: string;
    technologies: readonly string[];
    status?: 'Learning' | 'AI-assisted development';
};

export const stack: readonly SkillGroup[] = [
    { category: 'Frontend', technologies: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { category: 'Backend', technologies: ['Node.js', 'Express'], status: 'Learning' },
    { category: 'Database', technologies: ['SQL', 'PostgreSQL'], status: 'Learning' },
    { category: 'Build and deployment', technologies: ['Vite', 'Vercel', 'GitHub Pages'] },
    { category: 'AI Agents', technologies: ['Codex'], status: 'AI-assisted development' },
];
