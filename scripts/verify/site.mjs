// Behavioural checks of the running site in headless Chrome.
// Usage: npm run verify [-- --only name1,name2]   (BASE_URL defaults to http://localhost:3000)
import { openPage } from './cdp.mjs';
import { checks } from './checks.mjs';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const onlyArg = process.argv.indexOf('--only');
const only = onlyArg > -1 ? process.argv[onlyArg + 1].split(',') : null;

let failed = 0;
for (const c of checks) {
  if (only && !only.includes(c.name)) continue;
  const page = await openPage(BASE, c.opts || {});
  let result;
  try {
    result = await c.run(page);
    const errors = page.logs.filter((l) => !(c.allowLogs || []).some((re) => re.test(l)));
    if (result === true && errors.length) result = 'console: ' + errors.join(' | ');
  } catch (e) {
    result = 'threw: ' + e.message;
  } finally {
    await page.close();
  }
  if (result === true) console.log(`PASS ${c.name}`);
  else { failed++; console.log(`FAIL ${c.name} — ${result}`); }
}
console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
process.exit(failed ? 1 : 0);
