// Implemented AI triage chatbot flow using Genkit for initial symptom guidance.

'use server';

/**
 * @fileOverview AI-powered triage chatbot for initial symptom guidance.
 *
 * - aiTriageChatbot - A function that provides symptom guidance and triage information.
 * - AITriageChatbotInput - The input type for the aiTriageChatbot function.
 * - AITriageChatbotOutput - The return type for the aiTriageChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AITriageChatbotInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A description of the symptoms the user is experiencing.'),
});

export type AITriageChatbotInput = z.infer<typeof AITriageChatbotInputSchema>;

const AITriageChatbotOutputSchema = z.object({
  guidance: z.string().describe('Guidance and triage information based on the symptoms.'),
});

export type AITriageChatbotOutput = z.infer<typeof AITriageChatbotOutputSchema>;

export async function aiTriageChatbot(input: AITriageChatbotInput): Promise<AITriageChatbotOutput> {
  return aiTriageChatbotFlow(input);
}

const aiTriageChatbotPrompt = ai.definePrompt({
  name: 'aiTriageChatbotPrompt',
  input: {schema: AITriageChatbotInputSchema},
  output: {schema: AITriageChatbotOutputSchema},
  prompt: `You are an AI-powered chatbot designed to provide initial symptom guidance and triage information to users.
  Based on the user's description of their symptoms, provide guidance and information about the potential urgency of their condition and suggest appropriate next steps.
  Symptoms: {{{symptoms}}}
  `,
});

const aiTriageChatbotFlow = ai.defineFlow(
  {
    name: 'aiTriageChatbotFlow',
    inputSchema: AITriageChatbotInputSchema,
    outputSchema: AITriageChatbotOutputSchema,
  },
  async input => {
    const {output} = await aiTriageChatbotPrompt(input);
    return output!;
  }
);
