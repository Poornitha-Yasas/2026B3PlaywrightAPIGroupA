import { rmSync } from 'node:fs';

for (const directory of ['allure-results', 'allure-api-results']) {
  rmSync(directory, { recursive: true, force: true });
}
