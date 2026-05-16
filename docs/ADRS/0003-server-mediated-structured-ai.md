# ADR 0003: Server-mediated structured AI

## Status
Accepted

## Context
Ask My Save and Manager Brief need trust, no hallucinated save facts, and no client-side provider secrets.

## Decision
All AI calls go through Supabase Edge Functions, use confirmed snapshots only, and return structured outputs validated against versioned contracts.

## Consequences
Mobile clients remain safe. AI can fail closed with insufficient data and store metadata in `ai_jobs`.
