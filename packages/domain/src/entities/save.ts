import { z } from 'zod';
import { isoDateSchema } from './common';

export const realismPresetSchema = z.enum(['strict_realism','moderate_realism','sandbox','youth_first','moneyball','rebuild']);
export const saveSchema = z.object({
  id: z.string(),
  ownerUserId: z.string().optional(),
  title: z.string().min(1),
  clubName: z.string().min(1),
  managerName: z.string().optional(),
  fcTitle: z.string().default('FC 26'),
  currentSeason: z.number().int().min(2025).max(2045),
  isGuest: z.boolean().default(true),
  createdAt: isoDateSchema,
  updatedAt: isoDateSchema
});
export const realismRulesSchema = z.object({
  preset: realismPresetSchema,
  maxIncomingTransfersPerSeason: z.number().int().min(0).max(30),
  maxOutgoingTransfersPerSeason: z.number().int().min(0).max(40),
  maxWageAmount: z.number().int().nonnegative().optional(),
  maxIncomingAge: z.number().int().min(16).max(45).optional(),
  domesticPreferencePercent: z.number().int().min(0).max(100).default(0),
  nationalityPreference: z.array(z.string()).default([]),
  mustPromoteYouthPerSeason: z.number().int().min(0).max(10).default(0),
  loanLimit: z.number().int().min(0).max(30).default(8),
  boardRestrictions: z.array(z.string()).default([]),
  squadAgeTarget: z.object({ minAverageAge: z.number(), maxAverageAge: z.number() }).optional()
});
export const saveSettingsSchema = z.object({
  id: z.string(),
  saveId: z.string(),
  realismRules: realismRulesSchema,
  privacy: z.object({ cloudBackupEnabled: z.boolean().default(false), analyticsEnabled: z.boolean().default(false), cloudOcrEnabled: z.boolean().default(false) }),
  createdAt: isoDateSchema,
  updatedAt: isoDateSchema
});
export type CareerSave = z.infer<typeof saveSchema>;
export type RealismRules = z.infer<typeof realismRulesSchema>;
export type SaveSettings = z.infer<typeof saveSettingsSchema>;

export const REALISM_PRESETS: Record<z.infer<typeof realismPresetSchema>, RealismRules> = {
  strict_realism: { preset: 'strict_realism', maxIncomingTransfersPerSeason: 3, maxOutgoingTransfersPerSeason: 6, maxIncomingAge: 29, domesticPreferencePercent: 45, nationalityPreference: [], mustPromoteYouthPerSeason: 1, loanLimit: 5, boardRestrictions: ['Keep wage ladder disciplined', 'Prefer domestic league signings'], squadAgeTarget: { minAverageAge: 23, maxAverageAge: 28 } },
  moderate_realism: { preset: 'moderate_realism', maxIncomingTransfersPerSeason: 5, maxOutgoingTransfersPerSeason: 8, maxIncomingAge: 31, domesticPreferencePercent: 25, nationalityPreference: [], mustPromoteYouthPerSeason: 1, loanLimit: 8, boardRestrictions: [], squadAgeTarget: { minAverageAge: 22, maxAverageAge: 29 } },
  sandbox: { preset: 'sandbox', maxIncomingTransfersPerSeason: 30, maxOutgoingTransfersPerSeason: 40, domesticPreferencePercent: 0, nationalityPreference: [], mustPromoteYouthPerSeason: 0, loanLimit: 30, boardRestrictions: [] },
  youth_first: { preset: 'youth_first', maxIncomingTransfersPerSeason: 3, maxOutgoingTransfersPerSeason: 10, maxIncomingAge: 26, domesticPreferencePercent: 35, nationalityPreference: [], mustPromoteYouthPerSeason: 2, loanLimit: 12, boardRestrictions: ['Prioritize academy minutes'], squadAgeTarget: { minAverageAge: 20, maxAverageAge: 26 } },
  moneyball: { preset: 'moneyball', maxIncomingTransfersPerSeason: 6, maxOutgoingTransfersPerSeason: 10, maxIncomingAge: 28, domesticPreferencePercent: 15, nationalityPreference: [], mustPromoteYouthPerSeason: 1, loanLimit: 8, boardRestrictions: ['Avoid peak-market wages', 'Sell before value decline'], squadAgeTarget: { minAverageAge: 21, maxAverageAge: 27 } },
  rebuild: { preset: 'rebuild', maxIncomingTransfersPerSeason: 8, maxOutgoingTransfersPerSeason: 12, maxIncomingAge: 30, domesticPreferencePercent: 20, nationalityPreference: [], mustPromoteYouthPerSeason: 1, loanLimit: 10, boardRestrictions: ['Clear declining contracts'], squadAgeTarget: { minAverageAge: 21, maxAverageAge: 28 } }
};
