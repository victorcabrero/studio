import { z } from 'zod';

const formSchema = z.object({
  location: z.string().min(1, 'La ubicación es requerida.'),
  weatherConditions: z.string().min(1, 'Las condiciones climáticas son requeridas.'),
  droneType: z.string().min(1, 'El tipo de drone es requerido.'),
  flightPurpose: z.string().min(1, 'El propósito del vuelo es requerido.'),
});

export type AssessFlightRiskOutput = {
  recommendation: 'Proceder' | 'No Proceder';
  riskAssessment: string;
};

type State = {
  success: boolean;
  data: AssessFlightRiskOutput | null;
  error: string | null;
};

const highRiskKeywords = ['tormenta', 'lluvia', 'viento fuerte', 'noche', 'urbana densa'];

export async function getRiskAssessment(
  values: z.infer<typeof formSchema>
): Promise<State> {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    const errorMessage = validatedFields.error.issues.map((issue) => issue.message).join(', ');
    return { success: false, data: null, error: errorMessage };
  }

  const text = `${values.weatherConditions} ${values.flightPurpose}`.toLowerCase();
  const detectedRisk = highRiskKeywords.filter((keyword) => text.includes(keyword));

  const recommendation: AssessFlightRiskOutput['recommendation'] =
    detectedRisk.length > 0 ? 'No Proceder' : 'Proceder';

  const riskAssessment =
    recommendation === 'Proceder'
      ? 'No se detectaron señales críticas en la descripción. Aun así, valida NOTAM, espacio aéreo y checklist previo al vuelo.'
      : `Se detectaron factores de riesgo (${detectedRisk.join(', ')}). Se recomienda posponer el vuelo y revisar mitigaciones antes de operar.`;

  return {
    success: true,
    data: {
      recommendation,
      riskAssessment,
    },
    error: null,
  };
}
