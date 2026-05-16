import { z } from 'zod';
import type { OcrPayload } from './provider';
export const parserProfileSchema = z.object({ fcTitle: z.string(), screenType: z.enum(['squad_overview','player_bio','contract','youth_academy','fixture_table']), parserVersion: z.string(), fieldMap: z.record(z.string()) });
export const parsedScanFieldSchema = z.object({ fieldKey: z.string(), rawText: z.string(), parsedValue: z.unknown(), confidence: z.number().min(0).max(1), needsReview: z.boolean() });
export type ParserProfile = z.infer<typeof parserProfileSchema>;
export type ParsedScanField = z.infer<typeof parsedScanFieldSchema>;
export interface ScanParseResult { profile: ParserProfile; fields: ParsedScanField[]; rawPayload: OcrPayload; }
export function parseSquadOverview(payload: OcrPayload, profile: ParserProfile): ScanParseResult {
  const fields = payload.blocks.map((block, index) => ({ fieldKey: `unmapped_${index}`, rawText: block.text, parsedValue: block.text, confidence: block.confidence, needsReview: block.confidence < 0.9 }));
  return { profile, fields, rawPayload: payload };
}
