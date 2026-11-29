import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
for (const path of ['assets/dashboard.js', 'assets/ui-i18n.js', 'assets/wallboard.js', 'assets/runtime-config.js', 'assets/account.js', 'assets/urgent.js', 'auth/client.js', 'auth/login.js', 'auth/setup.js', 'auth/accounts.js', 'server/worker.mjs', 'scripts/build.mjs', 'scripts/build-auth.mjs', 'scripts/serve.mjs', 'scripts/serve-auth.mjs']) {
  execFileSync(process.execPath, ['--check', path], { stdio: 'inherit' });
}
const html = readFileSync('index.html', 'utf8');
execFileSync(process.execPath,['--check','assets/factory-brand.js'],{stdio:'inherit'});
if(!html.includes('assets/factory-brand.js'))throw new Error('Missing shared factory display catalog');
for(const path of ['server/sync/runtime.mjs','server/sync/snapshots.mjs','server/sync/storage.mjs','server/sync/budget.mjs'])execFileSync(process.execPath,['--check',path],{stdio:'inherit'});
if (!html.includes('assets/interface-motion.css')) throw new Error('Missing interface motion stylesheet');
readFileSync('assets/interface-motion.css');
for (const path of ['scripts/pages-retention.mjs', 'scripts/release-pages.mjs']) execFileSync(process.execPath, ['--check', path], { stdio: 'inherit' });
for (const path of ['server/capability.mjs', 'server/quality.mjs', 'server/reminders/warehouse.mjs', 'server/reminders/employees.mjs', 'server/reminders/directory.mjs', 'server/reminders/runtime.mjs', 'server/directory-scheduler.mjs', 'auth/employee-settings.js', 'auth/read-cache.js', 'auth/settings-router.js', 'auth/cpk.js', 'auth/cpk-i18n.js', 'auth/settings-nav.js', 'auth/settings-i18n.js']) execFileSync(process.execPath, ['--check', path], { stdio: 'inherit' });
execFileSync(process.execPath, ['--check', 'auth/errors.js'], { stdio: 'inherit' });
for (const path of ['auth/reminders.js', 'auth/reminder-i18n.js', 'auth/reminder-card-preview.js', 'server/pending-inspections.mjs', 'server/reminders/worker.mjs', 'server/reminders/store.mjs', 'server/reminders/feishu.mjs', 'server/reminders/message.mjs', 'server/reminders/delivery.mjs', 'server/reminders/scheduler.mjs', 'server/reminders/urgent.mjs', 'scripts/provision-reminders.mjs']) execFileSync(process.execPath, ['--check', path], { stdio: 'inherit' });
for (const path of ['assets/dashboard.js', 'assets/dashboard.css', 'assets/ui-i18n.js', 'assets/wallboard.js', 'assets/settings.css', 'assets/incoming-wallboard.css', 'assets/tablet.css', 'assets/enterprise-ui.css', 'assets/favicon.svg', 'assets/runtime-config.js', 'assets/account.js', 'assets/urgent.js', 'echarts.min.js']) {
  if (!html.includes(path)) throw new Error(`Missing asset reference: ${path}`);
  readFileSync(path);
}
const js = readFileSync('assets/dashboard.js', 'utf8');
if (/(?:password|basicAuth|username)\s*:\s*['"][^'"]+['"]/i.test(js)) throw new Error('Literal credentials found in frontend');
console.log('Asset references and frontend credential check passed');
