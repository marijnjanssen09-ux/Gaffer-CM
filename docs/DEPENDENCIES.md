# Dependency Plan

## Mobile app
- Expo, React Native, React, expo-router for cross-platform mobile navigation.
- Expo SQLite for local persistence; Drizzle ORM is included for the typed local data layer implementation path.
- React Hook Form for fast manual-entry forms where validation complexity grows.
- Zod for runtime validation and typed contracts.
- Expo Secure Store for auth token storage when account upgrade is enabled.

## Packages
- `@cmc/domain`: entities, repository contracts, realism logic, OCR and AI contracts.
- `@cmc/ui`: reusable mobile UI primitives and design tokens.
- `@cmc/api-types`: shared API request/response schemas.
- `@cmc/config`: app identity and legal constants.
- `@cmc/utils`: shared utility helpers.

## Backend
- Supabase Auth, Postgres, Storage, Realtime, and Edge Functions.
- OpenAI Responses API via server-side Edge Functions only.
- RevenueCat is planned for subscription entitlement checks in Phase 2.

## Deferred integrations
- PowerSync compatibility is preserved through repository boundaries, but PowerSync is not required for day one.
- OCR providers are abstract interfaces in Phase 1; ML Kit, Apple Vision, and cloud PaddleOCR fallback are Phase 3 implementations.
