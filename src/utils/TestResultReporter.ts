import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

const passReasons: Record<string, string> = {
  'TC-001': 'Valid credentials signed the user in and the authenticated home page loaded.',
  TC_001: 'The seeker profile fields were saved and their values persisted after reload.',
  TC_002: 'The account email field is read-only or disabled.',
  TC_003: 'The valid profile photo upload completed and showed its confirmation.',
  TC_004: 'The oversized photo showed a size-limit error and the original photo remained after refresh.',
  TC_005: 'The non-image profile file was rejected with an image-format message.',
  TC_006: 'The browser rejected an empty display name as a required field.',
  TC_007: 'The invalid country code showed a country-code-specific format message.',
  TC_008: 'The invalid city showed a format message and was not saved.',
  TC_009: 'The 500-character bio limit restricted input or displayed a warning, and an over-limit bio was not saved.',
  TC_010: 'Work areas, specialty, and configured service-location coordinates were saved and the marker persisted after reload.',
  TC_011: 'The selected category enabled its subcategory and the specialty was added.',
  TC_012: 'Saving a professional profile without a specialty showed the required-specialty message.',
  TC_013: 'Tags were added using Enter, comma, and the Add tag button.',
  TC_014: 'Invalid experience values were rejected by the field validation.',
  TC_015: 'The hourly rate and currency were saved and the rate persisted after reload.',
  TC_016: 'Invalid service-radius boundary values were rejected by field validation.',
  TC_017: 'The service-location pin was placed on the map and could be dragged.',
  TC_018: 'The map placed a service pin using the browser geolocation.',
  TC_019: 'The Clear pin action removed the service-location marker.',
  TC_020: 'A last-work entry with an image was added and the profile save succeeded.',
  TC_021: 'A third last-work entry was blocked by the two-entry limit.',
  TC_022: 'The browser rejected a last-work entry with an empty title.',
  TC_023: 'The last-work image uploader stopped at three images.',
  TC_024: 'A last-work entry was removed and the remaining work list was verified.',
  TC_025: 'A preferred-work entry was added and the profile save succeeded.',
  TC_026: 'A third preferred-work entry was blocked by the two-entry limit.',
  TC_027: 'The browser rejected a preferred-work entry with an empty title.',
  TC_028: 'The preferred-work image uploader stopped at three images.',
  TC_029: 'Exactly one preferred-work entry existed before removal and the empty state appeared afterward.',
};

function caseId(test: TestCase): string | undefined {
  const match = [...test.titlePath()].reverse().join(' ').match(/\bTC[_-]\d{3}\b/i);
  return match?.[0];
}

function failureReason(result: TestResult): string {
  const error = result.error ?? result.errors[0];
  if (!error?.message) {
    if (result.status === 'skipped') return 'The test was skipped by a test condition or project configuration.';
    return `The test ended with status '${result.status}' without an error message.`;
  }

  const details = error.message
    .replace(/\u001b\[[0-9;]*m/g, '')
    .replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[email redacted]')
    .replace(/(password\s*[:=]\s*)\S+/gi, '$1[redacted]')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 3)
    .join(' | ');

  return result.status === 'timedOut' ? `Timed out: ${details}` : details;
}

export default class TestResultReporter implements Reporter {
  private readonly entries: string[] = [];

  onTestEnd(test: TestCase, result: TestResult): void {
    const id = caseId(test);
    const label = id ? `[${id}]` : `[${test.title}]`;
    const explicitReason = test.annotations.find((annotation) => annotation.type === 'pass-reason')?.description;
    const reason = result.status === 'passed'
      ? explicitReason ?? (id ? passReasons[id] : undefined) ?? `All assertions passed for: ${test.title}.`
      : failureReason(result);
    const entry = `${label} ${result.status.toUpperCase()} REASON: ${reason}`;

    this.entries.push(entry);
    console.log(entry);
  }

  onEnd(): void {
    const outputDirectory = path.resolve(process.cwd(), 'test-results');
    mkdirSync(outputDirectory, { recursive: true });
    writeFileSync(path.join(outputDirectory, 'test-results.log'), `${this.entries.join('\n')}\n`, 'utf8');
  }
}
