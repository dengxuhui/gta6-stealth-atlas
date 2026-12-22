/**
 * 检查英文词典有没有跟上攻略数据：pnpm i18n:check
 * 列出还没翻译、已经没人用，以及数字（密码、金额、编号）和中文对不上的条目。
 * 加 --prune 会顺手删掉没人用的条目。
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const dictPath = `${root}src/i18n/content/en.json`;
const dict = JSON.parse(readFileSync(dictPath, 'utf8'));

const vite = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
});

/** 中文原文 → 出现在哪个据点。取法要和界面里调用 t() 的地方一致 */
const used = new Map();
try {
  const { SEED_LOCATIONS } = await vite.ssrLoadModule('/src/data/locations.ts');
  const { shotsFor } = await vite.ssrLoadModule('/src/data/shots.ts');
  const { stripParens, zoneName, parseSafe, enemyNumber } = await vite.ssrLoadModule('/src/lib/text.ts');

  for (const loc of SEED_LOCATIONS) {
    const add = (text) => {
      if (text && /[\u4e00-\u9fff]/.test(text) && !used.has(text)) used.set(text, loc.id);
    };
    add(stripParens(loc.faction));
    add(parseSafe(loc.safeCode)?.hint);
    loc.rewards.forEach(add);
    loc.floors.forEach((f) => f.zones.forEach((z) => add(zoneName(z.label))));
    loc.pois.forEach((p) => add(stripParens(p.label)));
    // 带编号的敌人在图上只显示编号
    loc.enemies.forEach((e) => enemyNumber(e.label) || add(stripParens(e.label)));
    for (const route of loc.routes) {
      add(stripParens(route.title));
      route.requiredGear.forEach(add);
      route.steps.forEach((step, i) => {
        add(step.title);
        add(step.tip);
        shotsFor(route.id, i).forEach((shot) => add(shot.caption));
      });
    }
  }
} finally {
  await vite.close();
}

const missing = [...used].filter(([zh]) => !dict[zh]);
const unused = Object.keys(dict).filter((zh) => !used.has(zh));

/** 四位以上的数字多半是密码或金额，译文里必须原样出现 */
const bigNumbers = (text) => text.replaceAll(',', '').match(/\d{4,}/g) ?? [];
const mismatched = [...used].filter(([zh]) => {
  const en = dict[zh]?.replaceAll(',', '');
  return en && bigNumbers(zh).some((n) => !en.includes(n));
});

const report = (title, rows) => {
  if (!rows.length) return;
  console.log(`\n${title}（${rows.length}）`);
  rows.forEach((row) => console.log(`  ${row}`));
};
report('还没翻译', missing.map(([zh, id]) => `[${id}] ${zh}`));
report('数字和中文对不上', mismatched.map(([zh, id]) => `[${id}] ${zh}\n    → ${dict[zh]}`));
report('已经没人用', unused);

if (unused.length && process.argv.includes('--prune')) {
  for (const zh of unused) delete dict[zh];
  writeFileSync(dictPath, `${JSON.stringify(dict, null, 2)}\n`);
  console.log('\n已删掉没人用的条目');
}

if (missing.length || mismatched.length) process.exitCode = 1;
else console.log(`\n英文词典完整：${used.size} 条`);
