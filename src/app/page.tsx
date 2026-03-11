import { QuoteDisplay } from '@/components/QuoteDisplay';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center selection:bg-accent/30">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[0%] right-[0%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full" />
      </div>

      <header className="absolute top-0 w-full p-8 text-center sm:text-left">
        <h1 className="font-body text-sm font-bold tracking-[0.2em] text-primary/40 uppercase">
          Motivazione Italia
        </h1>
      </header>

      <QuoteDisplay />

      <footer className="absolute bottom-0 w-full p-8 text-center">
        <p className="font-body text-xs text-primary/30 uppercase tracking-widest">
          Saggezza dai Grandi Personaggi Storici
        </p>
      </footer>
    </main>
  );
}