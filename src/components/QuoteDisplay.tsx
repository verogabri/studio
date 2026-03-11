"use client";

import { useState, useEffect } from 'react';
import { RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getRandomQuote, type Quote } from '@/lib/quotes';
import { cn } from '@/lib/utils';

export function QuoteDisplay() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isChangingQuote, setIsChangingQuote] = useState(false);

  useEffect(() => {
    setQuote(getRandomQuote());
  }, []);

  const handleNewQuote = () => {
    setIsChangingQuote(true);
    setTimeout(() => {
      setQuote(getRandomQuote());
      setIsChangingQuote(false);
    }, 300);
  };

  if (!quote) return null;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl px-4 py-12 mx-auto text-center space-y-8">
      <div className={cn(
        "transition-all duration-500 transform",
        isChangingQuote ? "opacity-0 scale-95" : "opacity-100 scale-100"
      )}>
        <blockquote className="space-y-6">
          <p className="font-headline text-3xl md:text-5xl lg:text-6xl text-primary leading-tight italic">
            &ldquo;{quote.text}&rdquo;
          </p>
          <footer className="flex flex-col items-center">
            <div className="w-12 h-1 bg-accent/40 rounded-full mb-4" />
            <cite className="font-body text-lg md:text-xl font-bold not-italic tracking-wide text-primary/80 uppercase">
              {quote.author}
            </cite>
          </footer>
        </blockquote>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-12 animate-fade-in">
        <Button 
          onClick={handleNewQuote}
          size="lg"
          className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 py-6 h-auto text-lg font-bold shadow-lg transition-all hover:scale-105"
        >
          <RefreshCcw className={cn("mr-2 h-5 w-5", isChangingQuote && "animate-spin")} />
          Nuova Citazione
        </Button>
      </div>
    </div>
  );
}
