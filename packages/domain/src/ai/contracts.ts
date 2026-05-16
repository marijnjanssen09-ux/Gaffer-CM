import { z } from 'zod';
export const supportingFactSchema = z.object({ label: z.string(), value: z.string(), sourceEntityType: z.enum(['save','squad_player','match','youth_player','transfer_target','setting']), sourceEntityId: z.string().optional() });
export const askMySaveResponseSchema = z.object({ direct_answer: z.string(), supporting_facts: z.array(supportingFactSchema), suggested_actions: z.array(z.string()), confidence: z.number().min(0).max(1), limitations: z.array(z.string()) });
export const managerBriefSchema = z.object({ status: z.enum(['ok','insufficient_data']), headline: z.string(), priorities: z.array(z.object({ title: z.string(), rationale: z.string(), severity: z.enum(['low','medium','high']) })), supporting_facts: z.array(supportingFactSchema), limitations: z.array(z.string()) });
export type AskMySaveResponse = z.infer<typeof askMySaveResponseSchema>;
export type ManagerBrief = z.infer<typeof managerBriefSchema>;
export const AI_PROMPT_VERSIONS = { managerBrief: 'manager-brief.v1', askMySave: 'ask-my-save.v1', storyRecap: 'story-recap.v1' } as const;
