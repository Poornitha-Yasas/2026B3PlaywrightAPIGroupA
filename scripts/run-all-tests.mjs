import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

// Allure appends result files, so remove results from earlier runs once before
// collecting the UI and API suites into the same report.
for (const directory of ['allure-results', 'allure-api-results']) {
  rmSync(directory, { recursive: true, force: true });
}

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const suites = [
  ['UI', 'test:ui'],
  ['API', 'test:api'],
];

let failed = false;

for (const [name, script] of suites) {
  console.log(`\n=== Running ${name} test suite ===\n`);
  const result = spawnSync(npmCommand, ['run', script], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  if (result.error) {
    console.error(`Could not start the ${name} test suite:`, result.error.message);
    failed = true;
  } else if (result.status !== 0) {
    failed = true;
  }
}

if (failed) {
  process.exitCode = 1;
}
