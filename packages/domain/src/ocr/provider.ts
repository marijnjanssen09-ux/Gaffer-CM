export type OcrProviderName = 'mlkit' | 'apple_vision' | 'paddleocr_fallback' | 'tesseract_fallback' | 'vision_llm_fallback';
export interface OcrTextBlock { text: string; confidence: number; boundingBox?: { x: number; y: number; width: number; height: number }; }
export interface OcrPayload { provider: OcrProviderName; providerVersion: string; capturedAt: string; blocks: OcrTextBlock[]; raw: unknown; }
export interface OcrTextProvider { readonly name: OcrProviderName; recognizeText(imageUri: string): Promise<OcrPayload>; }
export interface ImagePreprocessOptions { crop?: { x: number; y: number; width: number; height: number }; rotateDegrees?: number; resizeWidth?: number; increaseContrast?: boolean; perspectiveCorrection?: boolean; }
export interface ImagePreprocessor { preprocess(imageUri: string, options: ImagePreprocessOptions): Promise<string>; }
