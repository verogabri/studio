export interface Quote {
  text: string;
  author: string;
}

export const quotes: Quote[] = [
  {
    text: "Sì come una giornata bene spesa dà lieto dormire, così una vita bene usata dà lieto morire.",
    author: "Leonardo da Vinci"
  },
  {
    text: "Considerate la vostra semenza: fatti non foste a viver come bruti, ma per seguir virtute e canoscenza.",
    author: "Dante Alighieri"
  },
  {
    text: "Tutte le verità sono facili da capire una volta che sono state scoperte; il punto è scoprirle.",
    author: "Galileo Galilei"
  },
  {
    text: "La felicità della tua vita dipende dalla qualità dei tuoi pensieri.",
    author: "Marco Aurelio"
  },
  {
    text: "Dove la disponibilità è grande, le difficoltà non possono essere grandi.",
    author: "Niccolò Machiavelli"
  },
  {
    text: "Non è perché le cose sono difficili che non osiamo, è perché non osiamo che sono difficili.",
    author: "Seneca"
  },
  {
    text: "L'azione è la parola del pensiero.",
    author: "Giuseppe Mazzini"
  },
  {
    text: "Meglio aggiungere vita ai giorni che giorni alla vita.",
    author: "Rita Levi-Montalcini"
  },
  {
    text: "Sii il cambiamento che vuoi vedere nel mondo.",
    author: "Mahatma Gandhi"
  },
  {
    text: "La saggezza inizia con la meraviglia.",
    author: "Socrate"
  },
  {
    text: "Colui che non è abbastanza coraggioso da correre rischi non compirà nulla nella vita.",
    author: "Muhammad Ali"
  },
  {
    text: "La vita è per il 10% cosa ti accade e per il 90% come reagisci.",
    author: "Charles R. Swindoll"
  },
  {
    text: "L'unico modo per fare un ottimo lavoro è amare quello che fai.",
    author: "Steve Jobs"
  },
  {
    text: "Non importa quanto lentamente vai, finché non ti fermi.",
    author: "Confucio"
  },
  {
    text: "Tutto ciò che abbiamo sempre desiderato è dall'altra parte della paura.",
    author: "George Addair"
  },
  {
    text: "Si dovrebbe pensare più a far bene che a star bene: e così si finirebbe anche a star meglio.",
    author: "Alessandro Manzoni"
  }
];

export function getRandomQuote(): Quote {
  return quotes[Math.floor(Math.random() * quotes.length)];
}
