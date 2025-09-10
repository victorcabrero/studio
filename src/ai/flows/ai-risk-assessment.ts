'use server';

/**
 * @fileOverview Herramienta de evaluación de riesgos impulsada por IA para operaciones con drones.
 *
 * - assessFlightRisk - Una función que evalúa el riesgo de vuelo basándose en la ubicación y las condiciones climáticas.
 * - AssessFlightRiskInput - El tipo de entrada para la función assessFlightRisk.
 * - AssessFlightRiskOutput - El tipo de retorno para la función assessFlightRisk.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessFlightRiskInputSchema = z.object({
  location: z.string().describe('La ubicación del vuelo del drone.'),
  weatherConditions: z.string().describe('Las condiciones climáticas actuales en la ubicación.'),
  droneType: z.string().describe('El tipo de drone que se utiliza.'),
  flightPurpose: z.string().describe('El propósito del vuelo del drone.'),
});
export type AssessFlightRiskInput = z.infer<typeof AssessFlightRiskInputSchema>;

const AssessFlightRiskOutputSchema = z.object({
  recommendation: z.enum(['Proceder', 'No Proceder']).describe('La recomendación para el vuelo del drone.'),
  riskAssessment: z.string().describe('Una evaluación de riesgos detallada basada en los datos de entrada.'),
});
export type AssessFlightRiskOutput = z.infer<typeof AssessFlightRiskOutputSchema>;

export async function assessFlightRisk(input: AssessFlightRiskInput): Promise<AssessFlightRiskOutput> {
  return assessFlightRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessFlightRiskPrompt',
  input: {schema: AssessFlightRiskInputSchema},
  output: {schema: AssessFlightRiskOutputSchema},
  prompt: `Eres una herramienta de evaluación de riesgos impulsada por IA para operaciones con drones. Analiza la ubicación y las condiciones climáticas proporcionadas para dar una recomendación de vuelo ('Proceder' o 'No Proceder') y una evaluación de riesgos detallada.

Ubicación: {{{location}}}
Condiciones Climáticas: {{{weatherConditions}}}
Tipo de Drone: {{{droneType}}}
Propósito del Vuelo: {{{flightPurpose}}}

Basado en esta información, proporciona una recomendación y una evaluación de riesgos detallada.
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
