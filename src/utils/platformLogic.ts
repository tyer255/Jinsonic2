import { PLATFORM_SPECS, type PlatformDownloadSpec, type PlatformId } from '../data/downloadData';
import { LEGAL_DOCUMENTS, type LegalDocumentPage, type LegalPageId } from '../data/legalData';

export function getPlatformDownloadSpec(platform: PlatformId): PlatformDownloadSpec {
  return PLATFORM_SPECS[platform];
}

export function getLegalDocument(pageId: LegalPageId): LegalDocumentPage {
  return LEGAL_DOCUMENTS.find((doc) => doc.id === pageId) ?? LEGAL_DOCUMENTS[0];
}

export function calculateInstallProgressPercent(stepIndex: number, totalSteps: number): number {
  if (totalSteps <= 0) return 0;
  const clamped = Math.min(Math.max(stepIndex, 1), totalSteps);
  return Math.round((clamped / totalSteps) * 100);
}
