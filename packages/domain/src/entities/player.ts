import { z } from 'zod';
import { currencySchema, isoDateSchema, normalizeName } from './common';

export const positionSchema = z.enum(['GK','RB','RWB','CB','LB','LWB','CDM','CM','CAM','RM','LM','RW','LW','CF','ST']);
export const moraleSchema = z.enum(['very_low','low','neutral','high','very_high']);
export const formSchema = z.enum(['poor','average','good','excellent']);
export const playerRoleSchema = z.enum(['prospect','rotation','important','crucial','sporadic']);
export const injuryStatusSchema = z.enum(['fit','minor','major','suspended']);

export const playerReferenceSchema = z.object({
  id: z.string(),
  source: z.enum(['manual','public_reference']).default('manual'),
  name: z.string().min(1),
  normalizedName: z.string().min(1),
  nationality: z.string().optional(),
  primaryPositions: z.array(positionSchema).min(1),
  preferredFoot: z.enum(['left','right','unknown']).default('unknown'),
  referenceMeta: z.record(z.unknown()).default({})
});

export const squadPlayerSchema = z.object({
  id: z.string(),
  saveId: z.string(),
  playerId: z.string(),
  name: z.string().min(1),
  normalizedName: z.string().min(1),
  age: z.number().int().min(15).max(55),
  nationality: z.string().optional(),
  positions: z.array(positionSchema).min(1),
  overall: z.number().int().min(1).max(99),
  potential: z.number().int().min(1).max(99).optional(),
  wage: currencySchema.optional(),
  value: currencySchema.optional(),
  contractUntilSeason: z.number().int().min(2025).max(2045).optional(),
  morale: moraleSchema.default('neutral'),
  form: formSchema.default('average'),
  role: playerRoleSchema.default('rotation'),
  developmentPlan: z.string().optional(),
  injuryStatus: injuryStatusSchema.default('fit'),
  isProspect: z.boolean().default(false),
  isTransferListed: z.boolean().default(false),
  isLoanListed: z.boolean().default(false),
  isConfirmed: z.boolean().default(true),
  createdAt: isoDateSchema,
  updatedAt: isoDateSchema
});

export type Position = z.infer<typeof positionSchema>;
export type PlayerReference = z.infer<typeof playerReferenceSchema>;
export type SquadPlayer = z.infer<typeof squadPlayerSchema>;

export function buildSquadPlayer(input: Omit<SquadPlayer, 'normalizedName'>): SquadPlayer {
  return squadPlayerSchema.parse({ ...input, normalizedName: normalizeName(input.name) });
}

export function getContractRisk(player: SquadPlayer, currentSeason: number): 'expired' | 'urgent' | 'watch' | 'safe' | 'unknown' {
  if (!player.contractUntilSeason) return 'unknown';
  if (player.contractUntilSeason <= currentSeason) return 'expired';
  if (player.contractUntilSeason === currentSeason + 1) return 'urgent';
  if (player.contractUntilSeason === currentSeason + 2) return 'watch';
  return 'safe';
}

export function getAgingRisk(player: SquadPlayer): 'high' | 'medium' | 'low' {
  if (player.age >= 33) return 'high';
  if (player.age >= 30) return 'medium';
  return 'low';
}
