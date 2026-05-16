# Architecture

## Decision summary
- Expo + React Native + TypeScript + expo-router for mobile.
- pnpm monorepo for clean package boundaries.
- Domain package owns entities, Zod validation, repositories, realism logic, AI/OCR contracts.
- Mobile app uses a repository boundary so Expo SQLite/Drizzle can replace the current in-memory development adapter without screen rewrites.
- Supabase provides Auth, Postgres, Storage, Realtime, and Edge Functions.
- Architecture remains compatible with future PowerSync but does not require it on day one.

## Data boundaries
- `players`: generic/manual/public reference records.
- `squad_players`: save-specific confirmed state.
- `scans` and `scan_fields`: raw OCR and parsed candidates only.
- `ai_jobs`: AI inputs/outputs and metadata only; AI never mutates factual state directly.

## Mobile runtime
Core flows read/write local repositories first. Sync queue retries cloud writes later. Conflict strategy is explicit: confirmed local data is never overwritten without user review.

## AI
All provider calls happen in Supabase Edge Functions. The mobile client sends confirmed snapshots only and receives structured JSON contracts. OpenAI Responses API structured outputs are used via `text.format` JSON schema, following official OpenAI documentation for the Responses endpoint and Structured Outputs.

## OCR
OCR providers are abstracted behind `OcrTextProvider`. The flow is import/capture, preprocess, OCR, parse, confidence, review, confirm.
