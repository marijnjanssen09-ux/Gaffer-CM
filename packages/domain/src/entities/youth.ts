import { z } from 'zod';
import { isoDateSchema } from './common';
import { positionSchema } from './player';
export const youthPlayerSchema = z.object({
  id: z.string(), saveId: z.string(), name: z.string().min(1), scoutRegion: z.string().optional(), country: z.string().optional(), playerType: z.string().optional(), overallRange: z.tuple([z.number().int().min(1).max(99), z.number().int().min(1).max(99)]), potentialRange: z.tuple([z.number().int().min(1).max(99), z.number().int().min(1).max(99)]), bestPosition: positionSchema.optional(), weakFoot: z.number().int().min(1).max(5).optional(), skillMoves: z.number().int().min(1).max(5).optional(), academyStatus: z.enum(['scouted','academy','promoted','released','loaned']).default('academy'), decisionDeadline: isoDateSchema.optional(), promotionReadiness: z.enum(['not_ready','monitor','ready']).default('monitor'), notes: z.string().optional(), createdAt: isoDateSchema, updatedAt: isoDateSchema
});
export type YouthPlayer = z.infer<typeof youthPlayerSchema>;
export function recommendYouthAction(player: YouthPlayer): 'promote' | 'loan' | 'keep' | 'release_watch' {
  const [minPot, maxPot] = player.potentialRange;
  const [minOvr] = player.overallRange;
  if (player.promotionReadiness === 'ready' && maxPot >= 80) return 'promote';
  if (minOvr >= 62 && maxPot >= 75) return 'loan';
  if (maxPot < 70 || minPot < 55) return 'release_watch';
  return 'keep';
}
