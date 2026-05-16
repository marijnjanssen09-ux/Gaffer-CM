# Career Mode Command Center Agent Instructions

## Product identity
Career Mode Command Center is an unofficial, premium, mobile-first companion app for FC 26 and future football career titles. It is a local-first command center for a user's own manually-confirmed career save: squad state, contracts, match history, youth academy, transfers, realism rules, AI advice, scanner review state, and narrative history.

## Legal and brand constraints
- Always describe the app as: "Unofficial companion app. Not affiliated with EA."
- Do not use EA logos, official EA branding, club crests, copyrighted game art, copied UI assets, or language implying endorsement.
- Do not reverse engineer save files.
- Do not scrape EA services.
- Only use manual user input, user-supplied screenshots/photos, optional documented public reference data, and app-confirmed save state.

## Strategy
- Manual-first MVP is the product foundation.
- Scanner/OCR is a later beta and must never silently overwrite confirmed data.
- AI features are server-mediated and may only reason over confirmed structured save data.

## Coding standards
- TypeScript first. Avoid `any`; if unavoidable, isolate and document it.
- Use Zod for external/input validation and API contracts.
- Prefer small feature modules, typed repositories, and service functions over global state.
- Never put try/catch blocks around imports.
- Keep UI components mobile-first, accessible, and performant.
- Large lists must be virtualized.

## Architecture rules
- Monorepo packages: `apps/mobile`, `packages/domain`, `packages/ui`, `packages/api-types`, `packages/utils`, `packages/config`, `supabase`, `docs`.
- Local data is the immediate source of truth for core workflows; cloud sync is backup/eventual consistency.
- Keep generic player reference data separate from save-specific squad state.
- Keep raw OCR payloads separate from confirmed save state.
- Keep AI output separate from factual save state.
- Version parser profiles, prompts, schemas, and API contracts.

## Local-first rules
- Save creation, squad editing, match logging, youth updates, and settings must work offline.
- Writes should be immediate locally and queued for safe retry.
- Conflict handling must be explicit and must not silently clobber confirmed user data.

## AI safety rules
- No direct OpenAI/provider calls from mobile clients.
- Never hardcode provider secrets in client code.
- AI outputs must include structured data first, then UI rendering.
- If save data is missing, return `insufficient_data` instead of guessing.
- Ask My Save answers must include supporting facts, suggested actions, confidence, and limitations.

## Scanner rules
- Flow is always import/capture -> preprocess -> OCR -> parse -> confidence -> review -> confirm write.
- Highlight uncertain fields.
- Store raw OCR payloads for future reprocessing.
- Never auto-overwrite confirmed data.

## Done criteria
- App compiles and navigates for core screens.
- Phase 1 manual flows are real, typed, and locally persistent or repository-backed.
- Tests cover critical domain logic.
- Supabase schema/functions are RLS-friendly scaffolds.
- Docs and `docs/BUILD_LOG.md` are updated after major checkpoints.
- Legal/privacy constraints remain visible in product and docs.

## Checkpoint behavior
After each major checkpoint, update `docs/BUILD_LOG.md` with date, scope, decisions, risks, and next steps. If a technical choice is ambiguous, make a strong engineering decision and record an ADR under `docs/ADRS/`.

## Documentation requirements
Keep product, architecture, database, OCR, AI, legal/privacy, monetization, QA, roadmap, and competitive docs aligned with code. Do not claim unfinished phases are complete; mark Phase 2/3 scaffolds clearly as scaffolds.
