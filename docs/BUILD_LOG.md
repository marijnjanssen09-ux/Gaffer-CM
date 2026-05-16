# Build Log

## 2026-05-16 — Checkpoint A: foundation
- Inspected repository; it contained only a README and git metadata.
- Created root AGENTS.md, pnpm workspace, TypeScript config, package boundaries, docs, ADRs, Supabase schema, and local schema.
- Decision: use repository abstraction with an Expo SQLite implementation for mobile runtime and an in-memory adapter for deterministic tests.

## 2026-05-16 — Checkpoint B: Phase 1 screens
- Implemented mobile navigation scaffolding and manual-first screens: dashboard, save creation, squad, player detail, match logger, youth, transfers, settings.
- Added premium dark UI primitives and legal disclaimer surfaces.
- Added seeded guest save data and domain tests.

## 2026-05-16 — Checkpoint C: Supabase and backend scaffolds
- Added RLS-enabled Supabase migration with save-state, scans, and AI job separation.
- Added Edge Function scaffolds for manager brief, Ask My Save, and story recap using server-side structured AI calls.
- Added AI/OCR contracts and docs marking Phase 2/3 as scaffolded rather than complete.
