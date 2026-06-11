import { z } from 'zod';

// Matches Ethiopian phone numbers starting with +251 9... or +251 7... or 09... or 07...
const ethiopianPhoneRegex = /^(?:\+251|0)[97]\d{8}$/;

export const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  phone: z.string().refine((val) => ethiopianPhoneRegex.test(val.trim().replace(/\s+/g, '')), {
    message: 'Please enter a valid Ethiopian phone card number (starting with +251 or 09 / 07, followed by 8 digits).',
  }),
  whatsapp: z.string().optional().or(z.literal('')),
  email: z.string().email({ message: 'Please enter a valid email address.' }).optional().or(z.literal('')),
  destination: z.string().min(1, { message: 'Please select a desired destination.' }),
  jobCategory: z.string().min(1, { message: 'Please select a job category.' }),
  experience: z.string().min(1, { message: 'Please select your work experience.' }),
  message: z.string().optional().or(z.literal('')),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
