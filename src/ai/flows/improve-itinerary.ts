// src/ai/flows/improve-itinerary.ts
'use server';
/**
 * @fileOverview A flow that improves an existing itinerary based on user feedback.
 *
 * - improveItinerary - A function that takes an existing itinerary and improvement instructions and returns an improved itinerary.
 * - ImproveItineraryInput - The input type for the improveItinerary function.
 * - ImproveItineraryOutput - The return type for the improveItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveItineraryInputSchema = z.object({
  itinerary: z.string().describe('The existing itinerary to improve.'),
  improvementInstructions: z.string().describe('Instructions on how to improve the itinerary.'),
});
export type ImproveItineraryInput = z.infer<typeof ImproveItineraryInputSchema>;

const ImproveItineraryOutputSchema = z.string().describe('The improved itinerary.');
export type ImproveItineraryOutput = z.infer<typeof ImproveItineraryOutputSchema>;

export async function improveItinerary(input: ImproveItineraryInput): Promise<ImproveItineraryOutput> {
  return improveItineraryFlow(input);
}

const improveItineraryPrompt = ai.definePrompt({
  name: 'improveItineraryPrompt',
  input: {schema: ImproveItineraryInputSchema},
  output: {schema: ImproveItineraryOutputSchema},
  prompt: `You are an expert travel assistant. A user has provided you with an existing itinerary and instructions on how to improve it.

Existing Itinerary:
{{itinerary}}

Improvement Instructions:
{{improvementInstructions}}

Please generate an improved itinerary based on these instructions. The improved itinerary should be well-formatted and easy to read, and should make specific improvements based on the instructions.  Do not include any conversational text, only the improved itinerary itself.
`,
});

const improveItineraryFlow = ai.defineFlow(
  {
    name: 'improveItineraryFlow',
    inputSchema: ImproveItineraryInputSchema,
    outputSchema: ImproveItineraryOutputSchema,
  },
  async input => {
    const {output} = await improveItineraryPrompt(input);
    return output!;
  }
);
