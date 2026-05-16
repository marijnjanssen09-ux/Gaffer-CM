import { z } from 'zod';
import { currencySchema, isoDateSchema } from './common';
import { positionSchema } from './player';
export const transferShortlistSchema = z.object({ id: z.string(), saveId: z.string(), name: z.string().min(1), description: z.string().optional(), createdAt: isoDateSchema, updatedAt: isoDateSchema });
export const transferTargetSchema = z.object({ id: z.string(), saveId: z.string(), shortlistId: z.string().optional(), name: z.string().min(1), age: z.number().int().min(15).max(55).optional(), positions: z.array(positionSchema).default([]), league: z.string().optional(), nationality: z.string().optional(), overall: z.number().int().min(1).max(99).optional(), potential: z.number().int().min(1).max(99).optional(), wage: currencySchema.optional(), value: currencySchema.optional(), contractUntilSeason: z.number().int().optional(), preferredFoot: z.enum(['left','right','unknown']).default('unknown'), fitScore: z.number().min(0).max(100).optional(), fitReasons: z.array(z.string()).default([]), status: z.enum(['scouted','shortlisted','approached','signed','rejected','archived']).default('scouted'), createdAt: isoDateSchema, updatedAt: isoDateSchema });
export type TransferShortlist = z.infer<typeof transferShortlistSchema>;
export type TransferTarget = z.infer<typeof transferTargetSchema>;
