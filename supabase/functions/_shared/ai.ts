export const OPENAI_RESPONSES_URL = 'https://api.openai.com/v1/responses';
export async function createStructuredResponse({ apiKey, model, input, schemaName, schema, prompt }: { apiKey: string; model: string; input: unknown; schemaName: string; schema: Record<string, unknown>; prompt: string }) {
  const started = Date.now();
  const response = await fetch(OPENAI_RESPONSES_URL, { method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model, input: [{ role: 'system', content: prompt }, { role: 'user', content: JSON.stringify(input) }], text: { format: { type: 'json_schema', name: schemaName, strict: true, schema } } }) });
  const json = await response.json();
  return { json, latencyMs: Date.now() - started };
}
export function insufficientDataResponse(message: string) { return { direct_answer: message, supporting_facts: [], suggested_actions: [], confidence: 0, limitations: ['insufficient_data'] }; }
