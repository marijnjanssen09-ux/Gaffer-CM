# AI Strategy

## Principles
- Server-mediated only.
- No provider secrets in clients.
- Reads only confirmed structured save data.
- Returns structured JSON first.
- Fails safely with `insufficient_data` instead of guessing.

## OpenAI Responses API
Edge Functions call the OpenAI Responses API and request Structured Outputs through JSON schema response formatting. Official OpenAI docs describe Responses as the endpoint for text/JSON outputs and document that JSON schema formatting enables Structured Outputs.

## Versioned prompts
Prompt versions live in `packages/domain/src/ai/prompts.ts` and contracts in `packages/domain/src/ai/contracts.ts`.

## Required metadata
AI jobs store model name, latency, estimated cost, input snapshot hash, timestamp, prompt version, and output.

## Ask My Save contract
`direct_answer`, `supporting_facts`, `suggested_actions`, `confidence`, and `limitations`.
