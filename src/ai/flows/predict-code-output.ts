'use server';

/**
 * @fileOverview Predicts the output of a given code snippet.
 *
 * - predictCodeOutput - Predicts the output of a code snippet using a generative AI tool.
 * - PredictCodeOutputInput - The input type for the predictCodeOutput function.
 * - PredictCodeOutputOutput - The return type for the predictCodeOutput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictCodeOutputInputSchema = z.object({
  code: z.string().describe('The code to be executed.'),
  language: z.string().describe('The programming language of the code.'),
});
export type PredictCodeOutputInput = z.infer<typeof PredictCodeOutputInputSchema>;

const PredictCodeOutputOutputSchema = z.object({
  output: z.string().describe('The predicted output of the code.'),
});
export type PredictCodeOutputOutput = z.infer<typeof PredictCodeOutputOutputSchema>;

export async function predictCodeOutput(input: PredictCodeOutputInput): Promise<PredictCodeOutputOutput> {
  return predictCodeOutputFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictCodeOutputPrompt',
  input: {schema: PredictCodeOutputInputSchema},
  output: {schema: PredictCodeOutputOutputSchema},
  prompt: `You are a machine code interpreter. Your task is to execute the following code and return ONLY the raw text output. Do not include any explanations, pleasantries, or formatting like markdown.

Language: {{{language}}}
Code:
\`\`\`{{{language}}}
{{{code}}}
\`\`\``,
});

const predictCodeOutputFlow = ai.defineFlow(
  {
    name: 'predictCodeOutputFlow',
    inputSchema: PredictCodeOutputInputSchema,
    outputSchema: PredictCodeOutputOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
