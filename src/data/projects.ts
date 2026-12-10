type Project = {
    id: string;
    title: string;
    summary: string;
    decision: string;
    stack: string[];
    featured: boolean;
    tryIt: string;
    live: string;
    repo: string;
    image: { path: string; width: number; height: number; alt: string };
};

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

];
