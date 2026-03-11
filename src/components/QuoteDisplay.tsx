"use client";

import { useState, useEffect } from 'react';
import { RefreshCcw, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getRandomQuote, type Quote } from '@/lib/quotes';
import { motivationalQuoteInterpretation } from '@/ai/flows/motivational-quote-interpretation-flow';
import { cn } from '@/lib/utils';

export function QuoteDisplay() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);
  const [isChangingQuote, setIsChangingQuote] = useState(false);

  useEffect(() => {
    setQuote(getRandomQuote());
  }, []);

  const handleNewQuote = () => {
    setIsChangingQuote(true);
    setInterpretation(null);
    setTimeout(() => {
      setQuote(getRandomQuote());
      setIsChangingQuote(false);
    }, 300);
  };

  const handleGetInsight = async () => {
    if (!quote) return;
    setIsLoadingInsight(true);
    try {
      const result = await motivationalQuoteInterpretation({
        quote: quote.text,
        author: quote.author
      });
      setInterpretation(result.interpretation);
    } catch (error) {
      console.error("Failed to get AI insight:", error);
    } finally {
      setIsLoadingInsight(false);
    }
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

        <Button 
          onClick={handleGetInsight}
          disabled={isLoadingInsight || !!interpretation}
          variant="outline"
          size="lg"
          className="border-primary/20 text-primary hover:bg-primary/5 rounded-full px-8 py-6 h-auto text-lg font-bold shadow-sm transition-all"
        >
          {isLoadingInsight ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-5 w-5" />
          )}
          {interpretation ? "Analisi AI Completata" : "Approfondimento AI"}
        </Button>
      </div>

      {interpretation && (
        <Card className="w-full mt-12 overflow-hidden border-none shadow-xl bg-white/60 backdrop-blur-sm animate-fade-in">
          <CardContent className="p-8 text-left space-y-4">
            <div className="flex items-center gap-2 text-accent font-bold uppercase tracking-tighter text-sm">
              <Sparkles className="h-4 w-4" />
              Riflessione dell'Esperto
            </div>
            <p className="font-body text-lg leading-relaxed text-primary/90 italic border-l-4 border-accent pl-6">
              {interpretation}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}