'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing environmental reports.
 *
 * - summarizeReport - A function that takes an environmental report as input and returns a concise summary.
 * - SummarizeReportInput - The input type for the summarizeReport function, containing the report text.
 * - SummarizeReportOutput - The return type for the summarizeReport function, containing the summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeReportInputSchema = z.object({
  reportText: z
    .string() .describe('The text of the environmental report to summarize.'),
});
export type SummarizeReportInput = z.infer<typeof SummarizeReportInputSchema>;

const SummarizeReportOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the environmental report.'),
});
export type SummarizeReportOutput = z.infer<typeof SummarizeReportOutputSchema>;

export async function summarizeReport(input: SummarizeReportInput): Promise<SummarizeReportOutput> {
  return summarizeReportFlow(input);
}

const summarizeReportPrompt = ai.definePrompt({
  name: 'summarizeReportPrompt',
  input: {schema: SummarizeReportInputSchema},
  output: {schema: SummarizeReportOutputSchema},
  prompt: `Summarize the following environmental report. Focus on key findings and important details:\n\n{{{reportText}}}`,  
});

const summarizeReportFlow = ai.defineFlow(
  {
    name: 'summarizeReportFlow',
    inputSchema: SummarizeReportInputSchema,
    outputSchema: SummarizeReportOutputSchema,
  },
  async input => {
    const {output} = await summarizeReportPrompt(input);
    return output!;
  }
);
