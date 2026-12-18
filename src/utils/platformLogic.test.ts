import test from 'node:test';
import assert from 'node:assert/strict';
import { PLATFORM_SPECS } from '../data/downloadData';
import { LEGAL_DOCUMENTS } from '../data/legalData';
import {
  calculateInstallProgressPercent,
  getLegalDocument,
  getPlatformDownloadSpec,
} from './platformLogic';

test('only Windows and Android platforms are supported', () => {
  assert.deepEqual(Object.keys(PLATFORM_SPECS).sort(), ['android', 'windows']);
  const win = getPlatformDownloadSpec('windows');
  const android = getPlatformDownloadSpec('android');
  assert.equal(win.label, 'Windows (64-bit)');
  assert.equal(android.label, 'Android');
});

test('all five Jin Sonic legal documents exist and have content', () => {
  const ids = LEGAL_DOCUMENTS.map((d) => d.id);
  assert.deepEqual(ids, ['legal', 'privacy-center', 'privacy-policy', 'cookies', 'about-ads']);
  for (const id of ids) {
    const doc = getLegalDocument(id);
    assert.equal(doc.id, id);
    assert.ok(doc.sections.length >= 3);
  }
});

test('calculateInstallProgressPercent computes clamped percentage', () => {
  assert.equal(calculateInstallProgressPercent(1, 4), 25);
  assert.equal(calculateInstallProgressPercent(4, 4), 100);
  assert.equal(calculateInstallProgressPercent(6, 4), 100);
});
