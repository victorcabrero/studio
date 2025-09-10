'use server';

import { assessFlightRisk, AssessFlightRiskOutput } from '@/ai/flows/ai-risk-assessment';
import { z } from 'zod';

const formSchema = z.object({
  location: z.string().min(1, 'La ubicación es requerida.'),
  weatherConditions: z.string().min(1, 'Las condiciones climáticas son requeridas.'),
  droneType: z.string().min(1, 'El tipo de drone es requerido.'),
  flightPurpose: z.string().min(1, 'El propósito del vuelo es requerido.'),
});

type State = {
  success: boolean;
  data: AssessFlightRiskOutput | null;
  error: string | null;
};

export async function getRiskAssessment(
  values: z.infer<typeof formSchema>
): Promise<State> {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    const errorMessage = validatedFields.error.issues.map((issue) => issue.message).join(', ');
    return { success: false, data: null, error: errorMessage };
  }
  
  try {
    const result = await assessFlightRisk(validatedFields.data);
    return { success: true, data: result, error: null };
  } catch (e) {
    console.error('La evaluación de riesgos de IA falló:', e);
    // This provides a more user-friendly error message.
    return { success: false, data: null, error: 'El modelo de IA no pudo generar una respuesta. Por favor, inténtalo de nuevo más tarde.' };
  }
}
