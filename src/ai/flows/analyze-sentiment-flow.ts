
'use server';
/**
 * @fileOverview A Genkit flow for analyzing the sentiment of a given text.
 *
 * - analyzeSentiment - A function that takes a text string and returns its sentiment.
 * - AnalyzeSentimentInput - The input type for the analyzeSentiment function.
 * - AnalyzeSentimentOutput - The return type for the analyzeSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSentimentInputSchema = z.object({
  text: z.string().describe('The text content to be analyzed for sentiment.'),
});
export type AnalyzeSentimentInput = z.infer<typeof AnalyzeSentimentInputSchema>;

const SentimentSchema = z.enum(['positive', 'negative', 'neutral']);
export type Sentiment = z.infer<typeof SentimentSchema>;

const AnalyzeSentimentOutputSchema = z.object({
  sentiment: SentimentSchema.describe('The overall sentiment of the text: positive, negative, or neutral.'),
  confidence: z.number().min(0).max(1).optional().describe('A confidence score for the sentiment, between 0 and 1 (if available).')
});
export type AnalyzeSentimentOutput = z.infer<typeof AnalyzeSentimentOutputSchema>;

export async function analyzeSentiment(input: AnalyzeSentimentInput): Promise<AnalyzeSentimentOutput> {
  return analyzeSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSentimentPrompt',
  input: {schema: AnalyzeSentimentInputSchema},
  output: {schema: AnalyzeSentimentOutputSchema},
  prompt: `Analyze the sentiment of the following text. Classify it as 'positive', 'negative', or 'neutral'.
If possible, also provide a confidence score for your classification.

Text to analyze:
{{{text}}}

Return the output in JSON format with "sentiment" and optionally "confidence" fields.
Example for positive sentiment: {"sentiment": "positive", "confidence": 0.9}
Example for neutral sentiment: {"sentiment": "neutral"}
`,
});

const analyzeSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeSentimentFlow',
    inputSchema: AnalyzeSentimentInputSchema,
    outputSchema: AnalyzeSentimentOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      // Fallback or error handling if the LLM doesn't return valid structured output
      // For simplicity, we'll try to infer a basic sentiment if direct parsing fails.
      const lowerText = input.text.toLowerCase();
      if (lowerText.includes('not good') || lowerText.includes('bad') || lowerText.includes('terrible') || lowerText.includes('horrible')) {
        return { sentiment: 'negative' };
      }
      if (lowerText.includes('great') || lowerText.includes('good') || lowerText.includes('excellent') || lowerText.includes('love')) {
        return { sentiment: 'positive' };
      }
      return { sentiment: 'neutral' };
    }
    return output;
  }
);
