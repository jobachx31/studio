'use server';

/**
 * @fileOverview An AI-powered motivation flow that generates personalized motivation prompts, goal-setting tips, and accountability strategies.
 *
 * - getMotivation - A function that returns a personalized motivation message.
 * - MotivationInput - The input type for the getMotivation function.
 * - MotivationOutput - The return type for the getMotivation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationInputSchema = z.object({
  userGoals: z
    .string()
    .describe('The user goals.'),
  userActivity: z
    .string()
    .describe('The recent user activity.'),
  motivationType: z
    .string()
    .describe('The type of motivation required.'),
});
export type MotivationInput = z.infer<typeof MotivationInputSchema>;

const MotivationOutputSchema = z.object({
  motivationMessage: z.string().describe('The personalized motivation message.'),
});
export type MotivationOutput = z.infer<typeof MotivationOutputSchema>;

export async function getMotivation(input: MotivationInput): Promise<MotivationOutput> {
  return motivationFlow(input);
}

const motivationPrompt = ai.definePrompt({
  name: 'motivationPrompt',
  input: {schema: MotivationInputSchema},
  output: {schema: MotivationOutputSchema},
  prompt: `You are a personal motivation assistant.

You will generate a personalized motivation message based on the user's goals, recent activity, and the type of motivation they need.

User Goals: {{{userGoals}}}
User Activity: {{{userActivity}}}
Motivation Type: {{{motivationType}}}

Motivation Message:`,
});

const motivationFlow = ai.defineFlow(
  {
    name: 'motivationFlow',
    inputSchema: MotivationInputSchema,
    outputSchema: MotivationOutputSchema,
  },
  async input => {
    const {output} = await motivationPrompt(input);
    return output!;
  }
);
