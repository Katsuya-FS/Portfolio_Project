export interface Project {
    title: string;
    summary: string;
    aboutProject?: string;
    problem?: string;
    solution: string;
    stack: string[];
    image: string;
    alt: string;
    live: string;
    repo: string;
}

export const projects: Project[] = [
    {
        title: 'Azure Play',
        summary: 'A Ecommerce Front End Project',
        aboutProject: 'Azure Play is an e-commerce platform built with React and Node.js. It is a design for e-commerce experiences.',
        solution: 'Describe how you shaped a clear, useful solution and what changed as a result.',
        stack: ['React + Vite', 'Node.Js', 'JavaScript', 'CSS'],
        image: 'img/Project1.png',
        alt: 'Abstract project preview placeholder',
        live: 'https://azureplayecommerce.vercel.app/',
        repo: 'https://github.com/Katsuya-FS/AzurePlay_Ecommerce',
    },
    {
        title: 'Mini Convinience Store',
        summary: 'A practice project for web development.',
        aboutProject: 'This project is for myself practicing scripting and also for my niece to play with.',
        solution: 'Share your approach, contribution, and the outcome in a couple of sentences.',
        stack: ['HTML', 'CSS', 'JavaScrript'],
        image: 'img/Project2.png',
        alt: 'Abstract project preview placeholder',
        live: 'https://katsuya-fs.github.io/ConvenienceStoreSimulation/',
        repo: 'https://github.com/Katsuya-FS/ConvenienceStoreSimulation',
    },
];
