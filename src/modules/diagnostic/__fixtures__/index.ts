import { DiagnosticListResponseSchema, DiagnosticPreviewResponseSchema, type DiagnosticPreview, type DiagnosticSummary } from '../types';
import list from './diagnostics.json';
import preview from './preview.json';

/** Answers of the real PrepFio app (`GET /api/v1/diagnostics` and `/diagnostics/{program}`), captured from it. */
export const REAL_DIAGNOSTICS: DiagnosticSummary[] = DiagnosticListResponseSchema.parse(list).data;

export const REAL_PREVIEW: DiagnosticPreview = DiagnosticPreviewResponseSchema.parse(preview).data;
