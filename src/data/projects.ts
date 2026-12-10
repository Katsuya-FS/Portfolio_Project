export const projects = [
    {
        id: 'azureplay',
        title: 'AzurePlay',
        summary: 'A frontend storefront demo for a fictional Philippine gaming retailer.',
        decision: 'The cart and wishlist use browser storage so visitors can try the storefront without setting up an account or connecting to a server. The demo state stays in that browser.',
        tryIt: 'Use Quick add on a product, reload the page, and check that the item is still in your cart.',
        stack: ['React', 'TypeScript', 'Vite', 'React Router', 'CSS Modules'],
        image: { path: 'img/azureplay.webp', width: 1120, height: 535, alt: 'AzurePlay gaming storefront home page' },
        live: 'https://azureplayecommerce.vercel.app/',
        repo: 'https://github.com/Katsuya-FS/AzurePlay_Ecommerce',
    },
    {
        id: 'convenience-store',
        title: 'My Little Convenience Store',
        summary: 'A peso-counting game for young learners, with shopping and quiz modes.',
        decision: 'The shopping mode gives learners a familiar setting for using peso bills and coins. A separate quiz lets them practice counting money on its own.',
        tryIt: 'Open the money quiz, choose how many questions to answer, and count the pesos shown.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        image: { path: 'img/convenience-store.webp', width: 1120, height: 533, alt: 'Start screen for the peso-counting game with shopping and quiz options' },
        live: 'https://katsuya-fs.github.io/ConvenienceStoreSimulation/',
        repo: 'https://github.com/Katsuya-FS/ConvenienceStoreSimulation',
    },
];
