'use server';

/**
 * @fileOverview Analyzes code for potential bugs and vulnerabilities.
 *
 * - analyzeCodeForBugs - Analyzes the code in the editor, providing feedback, identifying bugs, and suggesting improvements using a generative AI tool.
 * - AnalyzeCodeForBugsInput - The input type for the analyzeCodeForBugs function.
 * - AnalyzeCodeForBugsOutput - The return type for the analyzeCodeForBugs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCodeForBugsInputSchema = z.object({
  code: z.string().describe('The code to be analyzed.'),
  language: z.string().describe('The programming language of the code.'),
});
export type AnalyzeCodeForBugsInput = z.infer<typeof AnalyzeCodeForBugsInputSchema>;

const AnalyzeCodeForBugsOutputSchema = z.object({
  analysis: z.string().describe('The analysis of the code, including potential bugs and vulnerabilities.'),
});
export type AnalyzeCodeForBugsOutput = z.infer<typeof AnalyzeCodeForBugsOutputSchema>;

export async function analyzeCodeForBugs(input: AnalyzeCodeForBugsInput): Promise<AnalyzeCodeForBugsOutput> {
  return analyzeCodeForBugsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCodeForBugsPrompt',
  input: {schema: AnalyzeCodeForBugsInputSchema},
  output: {schema: AnalyzeCodeForBugsOutputSchema},
  prompt: `You are an AI code analysis tool. Analyze the following code for potential bugs and vulnerabilities. Provide detailed feedback and suggestions for improvement.\n\nLanguage: {{{language}}}\nCode:\n{{{code}}}`,
});

const analyzeCodeForBugsFlow = ai.defineFlow(
  {
    name: 'analyzeCodeForBugsFlow',
    inputSchema: AnalyzeCodeForBugsInputSchema,
    outputSchema: AnalyzeCodeForBugsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
