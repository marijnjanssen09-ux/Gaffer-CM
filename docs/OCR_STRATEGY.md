# OCR Strategy

Scanner is Phase 3 beta, not Phase 1. The mandatory write flow is screenshot/camera import -> preprocessing -> OCR -> field parsing -> confidence scoring -> review -> confirm write.

## Providers
- Android default: ML Kit provider.
- iOS default: Apple Vision/VisionKit provider where practical.
- Cloud fallback: PaddleOCR for difficult scans with explicit user-aware handling.
- Tesseract: last resort only.
- Vision LLM fallback: optional for hardest cases, never a silent source of truth.

## Data handling
Raw OCR payloads are preserved for reprocessing. Parsed fields are candidates. Confirmed save data is changed only after user confirmation.

## Regression harness
Add fixtures per screen type: squad overview, player bio, contract, youth academy, and later fixture/table if justified.
