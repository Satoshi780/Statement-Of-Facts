'use server';

/**
 * @fileOverview Extracts events (start/end dates/times, descriptions) from uploaded documents using AI.
 *
 * - extractEventsFromDocument - A function that handles the event extraction process.
 * - ExtractEventsFromDocumentInput - The input type for the extractEventsFromDocument function.
 * - ExtractEventsFromDocumentOutput - The return type for the extractEventsFromDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {summarizeDocument} from '@/ai/flows/summarize-large-documents';

const ExtractEventsFromDocumentInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A document (PDF, DOCX) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractEventsFromDocumentInput = z.infer<typeof ExtractEventsFromDocumentInputSchema>;

const ExtractedEventSchema = z.object({
  startDate: z.string().describe("The start date of the event (YYYY-MM-DD)."),
  startTime: z.string().describe("The start time of the event (HH:MM)."),
  endDate: z.string().describe("The end date of the event (YYYY-MM-DD)."),
  endTime: z.string().describe("The end time of the event (HH:MM)."),
  description: z.string().describe('A detailed description of the event.'),
});

const ExtractEventsFromDocumentOutputSchema = z.object({
  events: z
    .array(ExtractedEventSchema)
    .describe(
      'A list of all extracted events. If no events are found, return an empty array.'
    ),
});
export type ExtractEventsFromDocumentOutput = z.infer<
  typeof ExtractEventsFromDocumentOutputSchema
>;

export async function extractEventsFromDocument(
  input: ExtractEventsFromDocumentInput
): Promise<ExtractEventsFromDocumentOutput> {
  return extractEventsFromDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractEventsFromDocumentPrompt',
  input: {schema: z.object({documentContent: z.string()})},
  output: {schema: ExtractEventsFromDocumentOutputSchema},
  prompt: `You are an AI assistant tasked with meticulously extracting all events from a document summary.

You will be provided with a comprehensive summary of a document. Your task is to extract every single event mentioned. For each event, you must provide the start date, start time, end date, end time, and a detailed description.

Follow these rules strictly:
- Dates must be in YYYY-MM-DD format. If a date is not specified, use "N/A".
- Times must be in 24-hour HH:MM format. Convert all times (e.g., 2 PM should be 14:00). If a time is not specified, use "N/A".
- The description must be comprehensive and capture all relevant details about the event.
- It is critical that you extract all events. If no events are found in the summary, you must return an empty array for the "events" field.

Document Summary:
{{{documentContent}}}

Return the extracted events in the specified JSON format.`,
});

const extractEventsFromDocumentFlow = ai.defineFlow(
  {
    name: 'extractEventsFromDocumentFlow',
    inputSchema: ExtractEventsFromDocumentInputSchema,
    outputSchema: ExtractEventsFromDocumentOutputSchema,
  },
  async input => {
    // Step 1: Summarize the document to handle large content and complex structures
    const summaryResult = await summarizeDocument({
      documentDataUri: input.documentDataUri,
    });

    // Step 2: Extract events from the summary
    const {output} = await prompt({documentContent: summaryResult.summary});

    if (!output) {
      // If the model returns no output, gracefully return an empty events array.
      return {events: []};
    }

    return output;
  }
);
