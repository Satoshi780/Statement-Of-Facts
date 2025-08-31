'use server';
/**
 * @fileOverview Summarizes large documents to extract key topics and events.
 *
 * - summarizeDocument - A function that takes document content and returns a summary.
 * - SummarizeDocumentInput - The input type for the summarizeDocument function, including the document content.
 * - SummarizeDocumentOutput - The return type for the summarizeDocument function, providing a summary of the document.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDocumentInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A document (PDF, DOCX, image) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SummarizeDocumentInput = z.infer<typeof SummarizeDocumentInputSchema>;

const SummarizeDocumentOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A comprehensive summary of the document, focusing on main topics, key events, and any schedules or timelines. This summary will be used to extract structured event data.'
    ),
});
export type SummarizeDocumentOutput = z.infer<
  typeof SummarizeDocumentOutputSchema
>;

export async function summarizeDocument(
  input: SummarizeDocumentInput
): Promise<SummarizeDocumentOutput> {
  return summarizeDocumentFlow(input);
}

const summarizeDocumentPrompt = ai.definePrompt({
  name: 'summarizeDocumentPrompt',
  input: {schema: SummarizeDocumentInputSchema},
  output: {schema: SummarizeDocumentOutputSchema},
  model: 'googleai/gemini-1.5-flash-latest',
  prompt: `Analyze the following document, which may contain text, tables, and images. Your task is to create a comprehensive summary that will be used for event extraction.

Your primary goal is to preserve all information related to events. Do not omit any details, even if they seem minor.

Focus on the following:
- **All Potential Events:** Identify every single event, meeting, deadline, appointment, or scheduled item mentioned.
- **Complete Schedules and Timelines:** Extract all dates, times, durations, and recurring schedules.
- **Full Context:** Provide the complete context for each event so that a subsequent process can understand its purpose and all associated details without ambiguity.

Produce a detailed and exhaustive summary that captures all of this information. The summary should be a single block of text. This is critical for ensuring all events are extracted later.

Document: {{media url=documentDataUri}}`,
});

const summarizeDocumentFlow = ai.defineFlow(
  {
    name: 'summarizeDocumentFlow',
    inputSchema: SummarizeDocumentInputSchema,
    outputSchema: SummarizeDocumentOutputSchema,
  },
  async input => {
    const {output} = await summarizeDocumentPrompt(input);
    if (!output) {
      throw new Error('Failed to summarize the document.');
    }
    return output;
  }
);
