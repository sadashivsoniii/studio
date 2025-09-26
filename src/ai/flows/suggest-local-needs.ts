
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting local needs based on the user's location.
 *
 * - suggestLocalNeeds - A function that takes a postal code as input and returns a list of suggested needs with categories.
 * - SuggestLocalNeedsInput - The input type for the suggestLocalNeeds function (postal code).
 * - SuggestLocalNeedsOutput - The return type for the suggestLocalNeeds function (list of suggested needs with categories).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { categories, type Category } from '@/types';

const SuggestLocalNeedsInputSchema = z.object({
  postalCode: z
    .string()
    .describe('The postal code of the user, e.g., 90210.'),
});
export type SuggestLocalNeedsInput = z.infer<typeof SuggestLocalNeedsInputSchema>;

const SuggestedItemSchema = z.object({
  title: z.string().describe('The suggested need or service, e.g., "Math tutoring for grade 10".'),
  category: z.enum(categories.map(c => c.name) as [string, ...string[]]).optional().describe('The most relevant category for the suggestion from the provided list.'),
});

const SuggestLocalNeedsOutputSchema = z.array(SuggestedItemSchema).describe('A list of suggested needs based on the postal code, each with a title and an optional category.');
export type SuggestLocalNeedsOutput = z.infer<typeof SuggestLocalNeedsOutputSchema>;

export async function suggestLocalNeeds(input: SuggestLocalNeedsInput): Promise<SuggestLocalNeedsOutput> {
  return suggestLocalNeedsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLocalNeedsPrompt',
  input: {schema: SuggestLocalNeedsInputSchema},
  output: {schema: SuggestLocalNeedsOutputSchema},
  prompt: `You are a helpful assistant that suggests common needs in a specific geographic area.
  Available categories are: ${categories.map(c=>c.name).join(', ')}.

  Given the postal code: {{{postalCode}}}, what are some common needs that people in this area might have?
  Return a list of 5-10 items. For each item, provide a 'title' for the need and optionally a 'category' from the available categories list if one fits well.
  Do not include the postal code in your response.
  Do not generate any personally identifiable information.
  The output MUST be a JSON array of objects, where each object has a "title" (string) and an optional "category" (string from the provided list).

  Example output:
  [
    {"title": "Grocery pickup for elderly", "category": "Errands"},
    {"title": "Math tutoring for high school", "category": "Tutoring"},
    {"title": "Ceiling fan repair", "category": "Repairs"},
    {"title": "Borrow a ladder"},
    {"title": "Dog walking services", "category": "Pet Care"}
  ]
  `,
});

const suggestLocalNeedsFlow = ai.defineFlow(
  {
    name: 'suggestLocalNeedsFlow',
    inputSchema: SuggestLocalNeedsInputSchema,
    outputSchema: SuggestLocalNeedsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
