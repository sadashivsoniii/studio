
'use server';
/**
 * @fileOverview A simple Genkit flow for a basic AI chat assistant.
 *
 * - chatWithAssistant - A function that takes a user message and returns an AI response.
 * - AssistantChatInput - The input type for the chatWithAssistant function.
 * - AssistantChatOutput - The return type for the chatWithAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssistantChatInputSchema = z.object({
  message: z.string().describe('The user_s message to the assistant.'),
});
export type AssistantChatInput = z.infer<typeof AssistantChatInputSchema>;

const AssistantChatOutputSchema = z.object({
  reply: z.string().describe('The assistant_s reply to the user.'),
});
export type AssistantChatOutput = z.infer<typeof AssistantChatOutputSchema>;

export async function chatWithAssistant(input: AssistantChatInput): Promise<AssistantChatOutput> {
  return assistantChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistantChatPrompt',
  input: {schema: AssistantChatInputSchema},
  output: {schema: AssistantChatOutputSchema},
  prompt: `You are a friendly and helpful assistant for the Neighborly app.
Neighborly helps connect people in local communities to request help or offer services.

User's message:
{{{message}}}

Respond concisely and helpfully. If the user asks how to do something specific in the app,
guide them (e.g., "You can post a request by clicking the 'Post New' button.").
If it's a general greeting, respond warmly.
If the query is complex or outside your current capabilities, politely state that you are a simple assistant and can help with basic queries about Neighborly.

Your reply should be in the "reply" field.
`,
});

const assistantChatFlow = ai.defineFlow(
  {
    name: 'assistantChatFlow',
    inputSchema: AssistantChatInputSchema,
    outputSchema: AssistantChatOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      return { reply: "I'm sorry, I wasn't able to process that. Can you try rephrasing?" };
    }
    return output;
  }
);
