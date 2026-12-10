import { renderToString } from 'react-dom/server';
import { App } from './App';

export function renderPortfolio(year: number) {
    return renderToString(<App initialYear={year} />);
}
