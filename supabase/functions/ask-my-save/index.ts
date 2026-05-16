import { createStructuredResponse } from '../_shared/ai.ts';

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const apiKey = Deno.env.get('OPENAI_API_KEY');
  if (!apiKey) return Response.json({ error: 'AI provider not configured' }, { status: 503 });
  const body = await req.json();
  const schema = body.responseSchema ?? { type: 'object', additionalProperties: true };
  const result = await createStructuredResponse({ apiKey, model: Deno.env.get('OPENAI_MODEL') ?? 'gpt-5', input: body, schemaName: 'career_mode_command_center_response', schema, prompt: 'Use only confirmed structured save data. Return insufficient_data instead of guessing.' });
  return Response.json({ providerResponse: result.json, latencyMs: result.latencyMs });
});
