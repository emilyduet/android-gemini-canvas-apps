// 自動測試：斷網、手機寬度 360。用法：npm i playwright && npx playwright install chromium && node tests/test_apps.js
const { chromium, devices } = require(process.env.PLAYWRIGHT || 'playwright');
const path = require('path');
const url = f => 'file:///' + path.resolve(__dirname, '..', f).replace(/\\/g, '/');
const SPLIT = process.argv[2] || 'split-bill.html';
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['Pixel 7'], viewport: { width: 360, height: 740 }, offline: true });
  const errs = [], res = [];
  const ok = (n, v, x = '') => res.push([v ? 'PASS' : 'FAIL', n, x]);
  const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.goto(url(SPLIT));
  ok('360 寬沒有左右溢出', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  const run = zero => p.evaluate(zero => {
    let bad = 0, ex = '';
    for (let k = 0; k < 200; k++) {
      const n = 1 + Math.floor(Math.random() * 8);
      friends = Array.from({ length: n }, (_, i) => ({ id: 'f' + i, name: 'F' + i }));
      dishes = Array.from({ length: 1 + Math.floor(Math.random() * 12) }, (_, i) => {
        let e = friends.filter(() => Math.random() < .6).map(f => f.id);
        if (!e.length && !zero) e = ['f0'];
        if (zero && i === 0) e = [];
        return { id: 'd' + i, name: 'D' + i, price: 1 + Math.floor(Math.random() * 3000), eaters: e };
      });
      document.getElementById('serviceChargeToggle').checked = Math.random() < .5;
      const r = calculateSplits(), s = Object.values(r.shares).reduce((a, x) => a + x, 0);
      if (s !== r.totalAmount) { bad++; ex = ex || `總額 ${r.totalAmount}、加總 ${s}`; }
    }
    return { bad, ex };
  }, zero);
  let r = await run(false); ok('隨機 200 次：每人加總＝總金額', !r.bad, `不符 ${r.bad} 次 ${r.ex}`);
  r = await run(true); ok('有一道菜沒人勾選，200 次：加總＝總金額', !r.bad, `不符 ${r.bad} 次 ${r.ex}`);
  await p.evaluate(() => resetDemo());
  await p.fill('#dishNameInput', '可樂'); await p.fill('#dishPriceInput', '90'); await p.evaluate(() => addDish());
  await p.reload(); ok('重新開啟後資料還在', (await p.textContent('body')).includes('可樂'));
  const g = await c.newPage(); g.on('pageerror', e => errs.push(e.message));
  await g.goto(url('catch-boba.html')); await g.click('#startBtn');
  let t0 = Date.now(), over = false, x = 60, d = 1;
  while (Date.now() - t0 < 120000 && !over) {
    x += d * 14; if (x > 320 || x < 40) d = -d;
    await g.mouse.move(x, 600); await g.waitForTimeout(25);
    over = await g.evaluate(() => !document.getElementById('gameOverScreen').classList.contains('hidden'));
  }
  ok('遊戲能玩到結束', over, `分數 ${await g.textContent('#finalScore')}`);
  await g.click('#restartBtn'); await g.waitForTimeout(300);
  ok('再玩一次會歸零', (await g.textContent('#scoreText')) === '0');
  ok('沒有程式錯誤', !errs.length, errs.join('; '));
  for (const [s, n, x] of res) console.log(s, n, x);
  await b.close();
  process.exit(res.some(r => r[0] === 'FAIL') ? 1 : 0);
})();
