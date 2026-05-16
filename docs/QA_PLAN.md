# QA Plan

## Automated tests
- Domain unit tests for contracts, youth recommendations, transfer realism, and seeded repositories.
- Repository integration tests for SQLite and sync queue.
- Screen tests for dashboard, squad, match logger, youth, transfers, settings.
- AI schema safety tests for insufficient data and no invented facts.
- OCR regression fixtures for parser versions.

## Device matrix
- iPhone SE-class small screen.
- Current iPhone standard and Pro Max.
- Mid-tier Android phone with 4-6GB RAM.
- Android large screen/foldable smoke test.

## Performance checks
Squad initial render under 1.5 seconds with seeded data, Match Logger open under 800ms, local writes immediate, lists virtualized.
