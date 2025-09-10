'use server';

import { assessFlightRisk, AssessFlightRiskOutput } from '@/ai/flows/ai-risk-assessment';
import { z } from 'zod';

const formSchema = z.object({
  location: z.string().min(1, 'Location is required.'),
  weatherConditions: z.string().min(1, 'Weather conditions are required.'),
  droneType: z.string().min(1, 'Drone type is required.'),
  flightPurpose: z.string().min(1, 'Flight purpose is required.'),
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
    console.error('AI Risk Assessment Failed:', e);
    // This provides a more user-friendly error message.
    return { success: false, data: null, error: 'The AI model failed to generate a response. Please try again later.' };
  }
}
