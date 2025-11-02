'use server';

/**
 * @fileOverview Suggests improvements to the provided code, such as better variable names,
 * refactoring opportunities, and more efficient algorithms.
 *
 * - suggestCodeImprovements - A function that suggests improvements to the code.
 * - SuggestCodeImprovementsInput - The input type for the suggestCodeImprovements function.
 * - SuggestCodeImprovementsOutput - The return type for the suggestCodeImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCodeImprovementsInputSchema = z.object({
  code: z
    .string()
    .describe('The code to analyze and suggest improvements for.'),
  language: z
    .string()
    .optional()
    .describe('The programming language of the code.'),
});
export type SuggestCodeImprovementsInput = z.infer<
  typeof SuggestCodeImprovementsInputSchema
>;

const SuggestCodeImprovementsOutputSchema = z.object({
  improvements: z
    .string()
    .describe('Suggestions for improving the code, including refactoring opportunities, better variable names, and more efficient algorithms.'),
});
export type SuggestCodeImprovementsOutput = z.infer<
  typeof SuggestCodeImprovementsOutputSchema
>;

export async function suggestCodeImprovements(
  input: SuggestCodeImprovementsInput
): Promise<SuggestCodeImprovementsOutput> {
  return suggestCodeImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCodeImprovementsPrompt',
  input: {schema: SuggestCodeImprovementsInputSchema},
  output: {schema: SuggestCodeImprovementsOutputSchema},
  prompt: `You are an AI code mentor. Analyze the following code and suggest improvements, including refactoring opportunities, better variable names, and more efficient algorithms. Be specific and provide code examples where applicable.

Language: {{language}}

Code:
{{code}}`,
});

const suggestCodeImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestCodeImprovementsFlow',
    inputSchema: SuggestCodeImprovementsInputSchema,
    outputSchema: SuggestCodeImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
