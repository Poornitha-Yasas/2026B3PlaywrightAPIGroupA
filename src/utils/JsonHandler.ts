import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { TestCaseRecord } from '../models/TestData';

export function readJson<T>(fileName: string): T {
  const fullPath = path.resolve(process.cwd(), fileName);
  try {
    return JSON.parse(readFileSync(fullPath, 'utf8').replace(/^\uFEFF/, '')) as T;
  } catch (error) {
    throw new Error(`Unable to read JSON data file: ${fullPath}`, { cause: error });
  }
}

export function getTestDataListById<T>(fileName: string, testCaseId: string): T[] {
  const cases = readJson<TestCaseRecord<T>[]>(fileName);
  const testCase = cases.find((item) =>
    (item.test_id ?? item.tc_id ?? item.tcId) === testCaseId
  );
  if (!testCase) throw new Error(`Test case '${testCaseId}' was not found in ${fileName}`);
  if (!Array.isArray(testCase.data)) throw new Error(`Test case '${testCaseId}' has no data array`);
  return testCase.data;
}
