# ADR 0002: Repository boundary before PowerSync

## Status
Accepted

## Context
PowerSync may be valuable later, but day-one dependency would increase setup and product risk.

## Decision
Use typed repository interfaces and local schema now. Keep data shapes compatible with SQLite and Supabase so a PowerSync integration can replace the repository implementation later.

## Consequences
Screens do not depend on sync vendor details. We must implement robust SQLite/Drizzle and sync queue integration before production beta.
