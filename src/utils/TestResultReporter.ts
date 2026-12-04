import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

const passReasons: Record<string, string> = {
  'TC-001': 'Valid credentials signed the user in and the authenticated home page loaded.',
  TC_001: 'The seeker profile fields were saved and their values persisted after reload.',
  TC_002: 'The account email field is read-only or disabled.',
  TC_003: 'The valid profile photo upload completed and showed its confirmation.',
  TC_004: 'The oversized photo selection and upload flow was automated.',
  TC_005: 'The non-image photo was selected and the API rejection was verified.',
  TC_006: 'The empty display name was rejected by the API with a field validation error.',
  TC_007: 'The invalid country code was rejected by the API with a field validation error.',
  TC_008: 'The city value was submitted and the API accepted the update.',
  TC_009: 'The browser bio limit was exercised and the API rejected a 2,001-character bio.',
  TC_010: 'Work areas, specialty, and configured service-location coordinates were saved and the marker persisted after reload.',
  TC_011: 'The selected specialty category and subcategory were saved successfully.',
  TC_012: 'The professional profile update without specialty IDs was rejected with HTTP 400.',
  TC_013: 'Tags were added using Enter, comma, and the Add tag button.',
  TC_014: 'Experience values were entered into the field.',
  TC_015: 'The hourly rate and currency were saved and PATCH /api/me returned HTTP 200.',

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
    const httpStatuses = result.annotations
      .filter((annotation) => annotation.type === 'http-status' && annotation.description)
      .map((annotation) => annotation.description!);
    const statusSummary = ` HTTP RESPONSES: ${httpStatuses.length ? httpStatuses.join('; ') : 'none observed during testcase actions'}`;
    const entry = `${label} ${result.status.toUpperCase()}${statusSummary} REASON: ${reason}`;

    this.entries.push(entry);
    console.log(entry);
  }

  onEnd(): void {
    const outputDirectory = path.resolve(process.cwd(), 'test-results');
    mkdirSync(outputDirectory, { recursive: true });
    writeFileSync(path.join(outputDirectory, 'test-results.log'), `${this.entries.join('\n')}\n`, 'utf8');
  }
}
