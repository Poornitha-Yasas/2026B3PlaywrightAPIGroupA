import type { TestInfo } from '@playwright/test';

export function recordHttpStatus(
  testInfo: Pick<TestInfo, 'annotations'>,
  method: string,
  url: string,
  status: number,
): void {
  const pathname = new URL(url).pathname;
  const description = `${method.toUpperCase()} ${pathname} -> HTTP ${status}`;
  testInfo.annotations.push({ type: 'http-status', description });
}
