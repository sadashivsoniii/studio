'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting local needs based on the user's location.
 *
 * - suggestLocalNeeds - A function that takes a postal code as input and returns a list of suggested needs.
 * - SuggestLocalNeedsInput - The input type for the suggestLocalNeeds function (postal code).
 * - SuggestLocalNeedsOutput - The return type for the suggestLocalNeeds function (list of suggested needs).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLocalNeedsInputSchema = z.object({
  postalCode: z
    .string()
    .describe('The postal code of the user, e.g., 90210.'),
});
export type SuggestLocalNeedsInput = z.infer<typeof SuggestLocalNeedsInputSchema>;

const SuggestLocalNeedsOutputSchema = z.array(z.string()).describe('A list of suggested needs based on the postal code.');
export type SuggestLocalNeedsOutput = z.infer<typeof SuggestLocalNeedsOutputSchema>;

export async function suggestLocalNeeds(input: SuggestLocalNeedsInput): Promise<SuggestLocalNeedsOutput> {
  return suggestLocalNeedsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLocalNeedsPrompt',
  input: {schema: SuggestLocalNeedsInputSchema},
  output: {schema: SuggestLocalNeedsOutputSchema},
  prompt: `You are a helpful assistant that suggests common needs in a specific geographic area.

  Given the postal code: {{{postalCode}}}, what are some common needs that people in this area might have?
  Return a list of 5-10 items.  Do not include the postal code in your response.
  Do not generate any personally identifiable information.
  The output MUST be a JSON array of strings.

  Example output:
  ["Grocery pickup", "Math tutoring", "Ceiling fan repair", "Tool lending", "Dog walking", "Gardening", "House cleaning", "Minor home repairs"]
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
