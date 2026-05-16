import { z } from 'zod';
import { isoDateSchema } from './common';

export const matchResultSchema = z.enum(['win','draw','loss']);
export const matchSchema = z.object({
  id: z.string(), saveId: z.string(), playedAt: isoDateSchema, competition: z.string().min(1), opponent: z.string().min(1), venue: z.enum(['home','away','neutral']),
  goalsFor: z.number().int().min(0).max(30), goalsAgainst: z.number().int().min(0).max(30), result: matchResultSchema,
  cleanSheet: z.boolean().default(false), captainSquadPlayerId: z.string().optional(), manOfTheMatchSquadPlayerId: z.string().optional(), possessionPercent: z.number().int().min(0).max(100).optional(), xgFor: z.number().min(0).max(20).optional(), xgAgainst: z.number().min(0).max(20).optional(), notes: z.string().optional(), createdAt: isoDateSchema, updatedAt: isoDateSchema
});
export const matchEventSchema = z.object({
  id: z.string(), matchId: z.string(), saveId: z.string(), minute: z.number().int().min(1).max(130).optional(), type: z.enum(['goal','assist','yellow_card','red_card','injury','substitution','rating']), squadPlayerId: z.string().optional(), relatedSquadPlayerId: z.string().optional(), value: z.string().optional(), createdAt: isoDateSchema
});
export type Match = z.infer<typeof matchSchema>;
export type MatchEvent = z.infer<typeof matchEventSchema>;
export function inferResult(goalsFor: number, goalsAgainst: number): z.infer<typeof matchResultSchema> { return goalsFor > goalsAgainst ? 'win' : goalsFor < goalsAgainst ? 'loss' : 'draw'; }
