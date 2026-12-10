type Project = {
    id: string;
    title: string;
    summary: string;
    decision: string;
    stack: string[];
    image: { path: string; width: number; height: number; alt: string };
    featured: boolean;
} & (
    | { sample?: false; tryIt: string; live: string; repo: string }
    | { sample: true; tryIt?: never; live?: never; repo?: never }
);

const sampleImage = { path: 'img/project-placeholder.svg', width: 1200, height: 900, alt: '' };

export const projects: Project[] = [
    {
        id: 'azureplay',
        featured: true,
        title: 'AzurePlay',
        summary: 'A frontend storefront demo for a fictional Philippine gaming retailer.',
        decision: 'The cart and wishlist use browser storage so visitors can try the storefront without setting up an account or connecting to a server. The demo state stays in that browser.',
        tryIt: 'Use Quick add on a product, reload the page, and check that the item is still in your cart.',
        stack: ['React', 'TypeScript', 'Vite', 'React Router', 'CSS Modules'],
        image: { path: 'img/azureplay-cart.webp', width: 1120, height: 660, alt: 'AzurePlay cart with a selected product, quantity controls, and the order subtotal' },
        live: 'https://azureplayecommerce.vercel.app/',
        repo: 'https://github.com/Katsuya-FS/AzurePlay_Ecommerce',
    },
    {
        id: 'convenience-store',
        featured: false,
        title: 'My Little Convenience Store',
        summary: 'A peso-counting game for young learners, with shopping and quiz modes.',
        decision: 'The shopping mode gives learners a familiar setting for using peso bills and coins. A separate quiz lets them practice counting money on its own.',
        tryIt: 'Open the money quiz, choose how many questions to answer, and count the pesos shown.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        image: { path: 'img/convenience-store-quiz.webp', width: 1120, height: 660, alt: 'An active Philippine peso question in the Money Quiz' },
        live: 'https://katsuya-fs.github.io/ConvenienceStoreSimulation/',
        repo: 'https://github.com/Katsuya-FS/ConvenienceStoreSimulation',
    },
    {
        id: 'campus-event-finder',
        featured: false,
        sample: true,
        title: 'Campus Event Finder',
        summary: 'A concept for browsing campus events by date, venue, and student organization.',
        decision: 'Group events by date so students can scan what is happening this week.',
        stack: ['React', 'TypeScript', 'Vite'],
        image: sampleImage,
    },
    {
        id: 'inventory-tracker',
        featured: false,
        sample: true,
        title: 'Inventory Tracker',
        summary: 'A concept for tracking stock levels and inventory changes in a small store.',
        decision: 'Keep a history of stock adjustments so staff can explain changes in quantity.',
        stack: ['React', 'Node.js', 'PostgreSQL'],
        image: sampleImage,
    },
    {
        id: 'study-planner',
        featured: false,
        sample: true,
        title: 'Study Planner',
        summary: 'A concept for organizing assignments, deadlines, and study sessions.',
        decision: 'Show upcoming deadlines in one list so students can prioritize across subjects.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        image: sampleImage,
    },
];
