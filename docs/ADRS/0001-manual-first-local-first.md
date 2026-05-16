# ADR 0001: Manual-first local-first MVP

## Status
Accepted

## Context
OCR and AI are high-value but fragile if the app lacks a trustworthy confirmed save model.

## Decision
Build Phase 1 around manual input, local persistence boundaries, seed data, and fast core screens. OCR and AI are scaffolded behind contracts and server boundaries but not marketed as complete.

## Consequences
The app can deliver value without scanner risk. Future OCR/AI writes must pass through review and confirmation.
