'use server';
/**
 * @fileOverview A Genkit flow for providing interpretations of motivational quotes.
 *
 * - motivationalQuoteInterpretation - A function that handles the interpretation process.
 * - MotivationalQuoteInterpretationInput - The input type for the motivationalQuoteInterpretation function.
 * - MotivationalQuoteInterpretationOutput - The return type for the motivationalQuoteInterpretation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationalQuoteInterpretationInputSchema = z.object({
  quote: z.string().describe('The motivational quote to be interpreted.'),
  author: z.string().describe('The author of the motivational quote.'),
});
export type MotivationalQuoteInterpretationInput = z.infer<typeof MotivationalQuoteInterpretationInputSchema>;

const MotivationalQuoteInterpretationOutputSchema = z.object({
  interpretation: z
    .string()
    .describe(
      'A brief reflection or contextual interpretation of the motivational quote in Italian.'
    ),
});
export type MotivationalQuoteInterpretationOutput = z.infer<typeof MotivationalQuoteInterpretationOutputSchema>;

export async function motivationalQuoteInterpretation(
  input: MotivationalQuoteInterpretationInput
): Promise<MotivationalQuoteInterpretationOutput> {
  return motivationalQuoteInterpretationFlow(input);
}

const motivationalQuoteInterpretationPrompt = ai.definePrompt({
  name: 'motivationalQuoteInterpretationPrompt',
  input: {schema: MotivationalQuoteInterpretationInputSchema},
  output: {schema: MotivationalQuoteInterpretationOutputSchema},
  prompt: `Sei un esperto di storia e filosofia, specializzato nell'interpretazione di citazioni famose.

Fornisci una breve riflessione o un'interpretazione contestuale della seguente citazione motivazionale, tenendo conto del suo autore e del periodo storico, in italiano. Assicurati che l'interpretazione sia concisa e pertinente per migliorare la comprensione e la rilevanza personale per l'utente.

Citazione: "{{{quote}}}"
Autore: {{{author}}}`,
});

const motivationalQuoteInterpretationFlow = ai.defineFlow(
  {
    name: 'motivationalQuoteInterpretationFlow',
    inputSchema: MotivationalQuoteInterpretationInputSchema,
    outputSchema: MotivationalQuoteInterpretationOutputSchema,
  },
  async input => {
    const {output} = await motivationalQuoteInterpretationPrompt(input);
    return output!;
  }
);
