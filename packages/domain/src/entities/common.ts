import { z } from 'zod';

export const uuidSchema = z.string().uuid();
export const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}/, 'Expected ISO date string');
export const currencySchema = z.object({
  amount: z.number().int().nonnegative(),
  currency: z.string().min(3).max(3).default('EUR')
});
export const timestampFields = {
  createdAt: isoDateSchema,
  updatedAt: isoDateSchema
};
export type Currency = z.infer<typeof currencySchema>;

export function normalizeName(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function createId(prefix = 'cmc'): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now().toString(36)}_${random}`;
}
