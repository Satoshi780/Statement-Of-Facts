'use server';

import { extractEventsFromDocument } from '@/ai/flows/extract-events-from-document';
import type { ExtractEventsFromDocumentInput } from '@/ai/flows/extract-events-from-document';

export async function getExtractedEvents(input: ExtractEventsFromDocumentInput) {
  try {
    const result = await extractEventsFromDocument(input);
    if (!result || !result.events) {
       return { success: false, error: 'AI model returned an invalid response.' };
    }
    return { success: true, data: result };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to extract events: ${errorMessage}` };
  }
}
