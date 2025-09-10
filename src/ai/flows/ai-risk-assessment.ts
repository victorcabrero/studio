'use server';

/**
 * @fileOverview An AI-powered risk assessment tool for drone operations.
 *
 * - assessFlightRisk - A function that assesses the flight risk based on location and weather conditions.
 * - AssessFlightRiskInput - The input type for the assessFlightRisk function.
 * - AssessFlightRiskOutput - The return type for the assessFlightRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessFlightRiskInputSchema = z.object({
  location: z.string().describe('The location of the drone flight.'),
  weatherConditions: z.string().describe('The current weather conditions at the location.'),
  droneType: z.string().describe('The type of drone being used.'),
  flightPurpose: z.string().describe('The purpose of the drone flight.'),
});
export type AssessFlightRiskInput = z.infer<typeof AssessFlightRiskInputSchema>;

const AssessFlightRiskOutputSchema = z.object({
  recommendation: z.enum(['Go', 'No Go']).describe('The recommendation for the drone flight.'),
  riskAssessment: z.string().describe('A detailed risk assessment based on the input data.'),
});
export type AssessFlightRiskOutput = z.infer<typeof AssessFlightRiskOutputSchema>;

export async function assessFlightRisk(input: AssessFlightRiskInput): Promise<AssessFlightRiskOutput> {
  return assessFlightRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessFlightRiskPrompt',
  input: {schema: AssessFlightRiskInputSchema},
  output: {schema: AssessFlightRiskOutputSchema},
  prompt: `You are an AI-powered risk assessment tool for drone operations. Analyze the provided location and weather conditions to provide a flight recommendation ('Go' or 'No Go') and a detailed risk assessment.

Location: {{{location}}}
Weather Conditions: {{{weatherConditions}}}
Drone Type: {{{droneType}}}
Flight Purpose: {{{flightPurpose}}}

Based on this information, provide a recommendation and a detailed risk assessment.
`,  
});

const assessFlightRiskFlow = ai.defineFlow(
  {
    name: 'assessFlightRiskFlow',
    inputSchema: AssessFlightRiskInputSchema,
    outputSchema: AssessFlightRiskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
