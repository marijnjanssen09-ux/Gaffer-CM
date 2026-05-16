# Database Schema

## Local SQLite
`apps/mobile/src/data/localSchema.ts` defines the Phase 1 local schema for saves, settings, squad players, matches, events, youth, transfer targets, scans, scan fields, and sync queue.

## Supabase Postgres
`supabase/migrations/202605160001_initial_schema.sql` creates production-minded tables for users, saves, settings, players, squad players, matches, match events, transfer shortlists, transfer targets, youth players, scans, scan fields, and AI jobs.

## Search and matching
Postgres enables `pg_trgm` and stores normalized generated name columns for fuzzy name matching. SQLite stores normalized names for local lookup.

## Separation guarantees
Raw OCR payloads live in scan tables. AI output lives in `ai_jobs`. Confirmed state lives in save/squad/match/youth/transfer tables.
