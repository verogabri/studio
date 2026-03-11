import quotesData from './quotes.json';

export interface Quote {
  text: string;
  author: string;
  language: string;
}

export const quotes: Quote[] = quotesData as Quote[];

export function getRandomQuote(): Quote {
  return quotes[Math.floor(Math.random() * quotes.length)];
}
