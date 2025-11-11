'use server';

import { getMotivation, MotivationInput } from '@/ai/flows/ai-powered-motivation';
import { z } from 'zod';

const MotivationActionSchema = z.object({
  userGoals: z.string().min(1, { message: 'Goals are required.' }),
  userActivity: z.string().min(1, { message: 'Activity is required.' }),
  motivationType: z.string(),
});

export async function getMotivationAction(values: z.infer<typeof MotivationActionSchema>) {
  const validatedFields = MotivationActionSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      error: 'Invalid input.',
    };
  }

  try {
    const result = await getMotivation(validatedFields.data as MotivationInput);
    return { success: result.motivationMessage };
  } catch (error) {
    return {
      error: 'Failed to get motivation. Please try again.',
    };
  }
}
