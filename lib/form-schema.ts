import { z } from 'zod';

export const auditFormSchema = z.object({
  tool: z.string().min(1, 'Please select an AI tool'),
  planType: z.string().min(1, 'Please select a plan type'),
  monthlySpend: z.coerce
    .number()
    .min(0, 'Monthly spend must be positive')
    .max(100000, 'Monthly spend seems too high'),
  seats: z.coerce
    .number()
    .min(1, 'At least one seat is required')
    .max(10000, 'Too many seats'),
  teamSize: z.coerce
    .number()
    .min(1, 'Team size must be at least 1')
    .max(10000, 'Team size seems too large'),
  useCase: z.string().min(1, 'Please select a use case'),
});

export const leadFormSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  company: z.string().optional(),
  role: z.string().optional(),
  teamSize: z.coerce.number().optional(),
  auditId: z.string().optional(),
});

export type AuditFormInput = z.infer<typeof auditFormSchema>;
export type LeadFormInput = z.infer<typeof leadFormSchema>;
