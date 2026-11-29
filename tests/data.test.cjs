const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('assets/dashboard.js', 'utf8');
function app(savedLocale) {
  const elements = new Map();
  const store = new Map(savedLocale ? [['iqc_locale', savedLocale]] : []);
  const ctx = vm.createContext({ URL, URLSearchParams, AbortController, setTimeout, clearTimeout, Intl,
    console: { error() {} }, window: { location: { hash: '' } },
    document: { body: {dataset:{}}, querySelector(s) { if (!elements.has(s)) elements.set(s, { dataset: {}, style: {}, setAttribute(key,value){this[key]=value;}, classList: { toggle() {}, remove() {} } }); return elements.get(s); }, querySelectorAll() { return []; } },
    localStorage: { getItem(k) { return store.get(k) || null; }, setItem(k, v) { store.set(k, v); } }
  });
  vm.runInContext(fs.readFileSync('assets/factory-brand.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('assets/ui-i18n.js', 'utf8'), ctx);
  vm.runInContext(source.slice(0, source.lastIndexOf('    applyLocale();')), ctx);
  vm.runInContext('const originalRenderSbBoard = renderSbBoard;', ctx);
  vm.runInContext('renderAll = () => {}; renderSbBoard = () => {}; renderSbTrendChart = () => {}; showToast = () => {}; sleep = async () => {};', ctx);
  return { ctx, store, elements, run: (s) => vm.runInContext(s, ctx) };
}

function appClock(a) {
  let now = Date.now();
  a.ctx.Date = class extends Date {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return now; }
  };
  return { start: now, set(value) { now = value; } };
}

function mockLiveRendering(a) {
  for (const name of ['renderKpis', 'renderInspectors', 'renderAlerts', 'renderTableRows']) a.ctx[name] = () => {};
}
test('solid donut segments retain proportions, omit zero categories and show neutral empty states', () => {
  const a = app();
  const markup = a.run("donutSegments([3, 0, 1], ['green', 'amber', 'red'])");
  assert.equal((markup.match(/<circle /g) || []).length, 2);
  assert.match(markup, /stroke="green"[^>]*stroke-dasharray="75 25"[^>]*stroke-dashoffset="0"/);
  assert.match(markup, /stroke="red"[^>]*stroke-dasharray="25 75"[^>]*stroke-dashoffset="-75"/);
  const empty = a.run("donutSegments([0, 0, 0], ['green', 'amber', 'red'])");
  assert.match(empty, /stroke="#e4eaf2"/);
  assert.doesNotMatch(empty, /NaN|stroke-dasharray/);
  assert.match(a.run("donutSegments([1], ['green'])"), /stroke-dasharray="100 0"/);
});

test('inspector totals include everyone when more than five inspectors have pending tasks', () => {
  const a = app();
  const result = a.run("computeInspectors([...Array.from({length: 7}, (_, i) => ({inspectorName: `Inspector ${i}`})), {inspectorName: 'Inspector 6'}, {}])");
  assert.equal(result.length, 8);
  assert.equal(result.reduce((sum, item) => sum + item.count, 0), 9);
  assert.equal(result[0].name, 'Inspector 6');
  assert.equal(result[0].count, 2);
  assert.ok(result.some(item => item.name === '未分配'));
});

test('pagination respects server total even when server caps page size', async () => {
  const a = app(); let calls = 0;
  a.ctx.qmsRequest = async () => ({ data: { total: 3, resultData: calls++ === 0 ? [{ id: 1 }, { id: 2 }] : [{ id: 3 }] } });
  assert.equal((await a.run('qmsSelectAll({}, 5000)')).length, 3);
  assert.equal(calls, 2);
});
test('malformed and prematurely empty pages fail instead of publishing partial data', async () => {
  for (const data of [{}, { total: 2, resultData: [] }]) {
    const a = app(); a.ctx.qmsRequest = async () => ({ data });
    await assert.rejects(a.run('qmsSelectAll({})'), /QMS/);
  }
});
test('repeated pages fail without looping indefinitely', async () => {
  const a = app(); a.ctx.qmsRequest = async () => ({ data: { total: 5, resultData: [{ id: 1 }] } });
  await assert.rejects(a.run('qmsSelectAll({})'), /不完整/);
});
test('numeric and string success statuses are accepted', async () => {
  for (const status of [200, '200']) {
    const a = app(); a.ctx.fetch = async () => ({ ok: true, status: 200, json: async () => ({ status }) });
    assert.equal((await a.run("qmsRequest('https://qms.sharetronic.com/qmsData/test')")).status, status);
  }
});
test('HTTP authorization failure is never accepted or retried', async () => {
  const a = app(); let calls = 0;
  a.ctx.fetch = async () => { calls++; return { ok: false, status: 401 }; };
  await assert.rejects(a.run("qmsRequest('https://qms.sharetronic.com/qmsData/test')"), /401/);
  assert.equal(calls, 1);
});
test('request timeouts abort and exhaust bounded retries', async () => {
  const a = app(); let calls = 0;
  a.ctx.setTimeout = (fn) => setTimeout(fn, 1);
  a.ctx.fetch = (_url, opts) => new Promise((_resolve, reject) => { calls++; opts.signal.addEventListener('abort', () => reject(new Error('aborted'))); });
  await assert.rejects(a.run("qmsRequest('https://qms.sharetronic.com/qmsData/test')"), /aborted/);
  assert.equal(calls, 3);
});
test('partial dashboard failure preserves previous data and cache', async () => {
  const a = app(); a.run("DASH.records = [{orderNumber:'previous'}]");
  a.ctx.qmsSelectAll = async (q) => { if (q.inspectionStatus === '2') throw new Error('offline'); return []; };
  assert.equal(await a.run('loadDashboardData(true)'), false);
  assert.equal(a.run('DASH.records[0].orderNumber'), 'previous');
  assert.equal(a.store.has('qms_dash_cache'), false);
  assert.equal(a.ctx.document.body.dataset.syncState,'error','failed sync must stop the loading indicator');
});
test('cache rejects wrong factories, expired snapshots, and legacy payloads', () => {
  const a = app();
  for (const extra of [{ factoryCode: 'OTHER' }, { ts: Date.now() - 3600000 }, { version: 1 }]) {
    a.store.set('qms_dash_cache', JSON.stringify({ version: 2, factoryCode: 'STTH', ts: Date.now(), records: [], active: [], prevMonth: [], ...extra }));
    assert.equal(a.run('loadCachedDash()'), false);
  }
});
test('complete empty snapshot is valid and preserves prior-month statistics', () => {
  const a = app();
  a.store.set('qms_dash_cache', JSON.stringify({ version: 2, factoryCode: 'STTH', ts: Date.now(), records: [], active: [], prevMonth: [{ supplierName: 'fixture', syncInspectionResultName: '合格' }], overdueTotal: 0 }));
  assert.equal(a.run('loadCachedDash()'), true);
  assert.equal(a.run('DASH.prevPassRate'), 100);
});
test('late historical-month response cannot overwrite the latest month', async () => {
  const a = app(); const pending = [];
  a.ctx.qmsSelectAll = () => new Promise(resolve => pending.push(resolve));
  const older = a.run('setSbMonth(-1)'); const newer = a.run('setSbMonth(-2)');
  pending[1]([{ supplierName: 'newer', syncInspectionResultName: '合格' }]); await newer;
  pending[0]([{ supplierName: 'older', syncInspectionResultName: '退货' }]); await older;
  assert.equal(a.run('sbSuppliersData[0].code'), 'newer');
});
test('board orchestration starts only one pending trend request', () => {
  const a = app(); let requests = 0;
  for (const name of ['renderSbKpis', 'renderSbMatrixChart', 'renderSbTop10Chart', 'renderSbPareto', 'renderSbRiskList', 'renderSbAlerts', 'renderSbFilters', 'renderSbFilterTags']) a.ctx[name] = () => {};
  a.ctx.qmsCount = () => { requests++; return new Promise(() => {}); };
  a.run('originalRenderSbBoard();');assert.equal(requests,0,'hidden supplier history must not compete with overview tasks');
  a.run("currentPage='suppliers'; originalRenderSbBoard(); originalRenderSbBoard();");
  assert.equal(requests, 12);
  assert.equal(a.run('sbTrendLoading'), true);
});

test('initial task rows appear while complete monthly statistics are still pending',async()=>{
  const a=app(),pending=[];let painted=0,settled=false;mockLiveRendering(a);a.ctx.renderPendingKpis=()=>painted++;
  a.ctx.qmsSelectAll=async query=>query.inspectionStatus?query.inspectionStatus==='0'?[{orderNumber:'READY',inspectionStatus:'0'}]:[]:new Promise(resolve=>pending.push(resolve));
  const loading=a.run('loadDashboardData()').then(value=>{settled=true;return value;});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(settled,false);assert.equal(a.run('DASH.liveTasks[0].orderNumber'),'READY');assert.equal(painted,1);assert.equal(a.elements.has('#kpiPassrate'),false);
  pending.forEach(resolve=>resolve([]));assert.equal(await loading,true);
});

test('unchanged live and full snapshots do not repaint, but displayed field changes do',async()=>{
  const a=app();mockLiveRendering(a);let table=0,full=0;let rows=[{orderNumber:'SAME',inspectionStatus:'0',materialName:'Original'}];
  a.ctx.renderTableRows=()=>table++;a.ctx.renderAll=()=>full++;
  a.ctx.qmsSelectAll=async query=>query.inspectionStatus==='0'?rows:[];
  await a.run('loadDashboardData()');await a.run('loadDashboardData(true)');assert.equal(full,1);
  await a.run('refreshLiveTaskData()');assert.equal(table,0);
  rows=[{...rows[0],materialName:'Changed'}];await a.run('refreshLiveTaskData()');assert.equal(table,1);
  await a.run('loadDashboardData(true)');assert.equal(full,2);
});

test('switching factory aborts an obsolete request without retrying it',async()=>{
  const a=app();let calls=0;a.ctx.fetch=(_url,init)=>{calls++;return new Promise((resolve,reject)=>init.signal.addEventListener('abort',()=>reject(Object.assign(new Error('aborted'),{name:'AbortError'}))));};
  const request=a.run("qmsRequest('https://qms.sharetronic.com/qmsData/test')");a.run('factoryRequests.abort();factoryRequests=new AbortController()');
  await assert.rejects(request,{name:'AbortError'});assert.equal(calls,1);
});
test('switching factory while old trend is pending still loads new factory', async () => {
  const a = app(); let finishOld;
  a.ctx.qmsCount = (query) => query.factoryCode === 'STTH' ? new Promise(r => { finishOld = r; }) : Promise.resolve(0);
  a.run('fetchSbTrend()');
  a.run("QMS_CONFIG.factoryCode = 'OTHER'");
  assert.equal(await a.run('fetchSbTrend()'), true);
  assert.equal(a.run('sbTrend12.length'), 12);
  assert.equal(a.run('sbTrendLoading'), false);
  finishOld(0);
});

test('historical trend reuses its snapshot but expires on time, factory and calendar month', async () => {
  const a = app(); const clock = appClock(a); let requests = 0;
  a.ctx.qmsCount = async () => { requests++; return 0; };
  assert.equal(await a.run('fetchSbTrend()'), true);
  assert.equal(requests, 48);
  clock.set(clock.start + 30000);
  assert.equal(await a.run('fetchSbTrend()'), true);
  assert.equal(requests, 48);
  clock.set(clock.start + 300001);
  await a.run('fetchSbTrend()');
  assert.equal(requests, 96);
  a.run("QMS_CONFIG.factoryCode = 'OTHER'");
  await a.run('fetchSbTrend()');
  assert.equal(requests, 144);
  const date = new Date(clock.start + 300001);
  clock.set(new Date(date.getFullYear(), date.getMonth() + 1, 1).getTime());
  await a.run('fetchSbTrend()');
  assert.equal(requests, 192);
});

test('fresh statistics update recent trend points while retaining old history and pending batches', async () => {
  const a = app(); const today = a.run('todayStr()'); const previous = a.run("monthPrefix(-1) + '-01'");
  a.ctx.fetchSbTrend = async () => true;
  a.run("sbTrend12 = [{month:'2000-01',batches:99}, {month:monthPrefix(-1)}, {month:monthPrefix(0)}]");
  a.ctx.qmsSelectAll = async (query) => {
    if (query.inspectionStatus) return [];
    return query.createDateStart === previous
      ? [{ orderNumber: 'prev', createDate: previous, syncInspectionResultName: '退货' }]
      : [{ orderNumber: 'pass', createDate: today, syncInspectionResultName: '合格' },
        { orderNumber: 'pending', createDate: today, inspectionStatus: '0' }];
  };
  assert.equal(await a.run('loadDashboardData(true)'), true);
  assert.deepEqual(JSON.parse(a.run('JSON.stringify(sbTrend12)')), [
    { month: '2000-01', batches: 99 },
    { month: previous.slice(0, 7), batches: 1, pass: 0, fail: 1, special: 0, passRate: 0, nonconforming: 1 },
    { month: today.slice(0, 7), batches: 2, pass: 1, fail: 0, special: 0, passRate: 100, nonconforming: 0 }
  ]);
});
test('complete refresh populates previous-month statistics and cache', async () => {
  const a = app();
  a.ctx.fetchSbTrend = async () => true;
  a.ctx.qmsSelectAll = async (q) => q.createDateStart && !q.createDateStart.startsWith(a.run('monthPrefix(0)')) ? [{ supplierName: 'fixture', syncInspectionResultName: '合格' }] : [];
  assert.equal(await a.run('loadDashboardData()'), true);
  assert.equal(a.run('DASH.prevPassRate'), 100);
  assert.equal(JSON.parse(a.store.get('qms_dash_cache')).prevMonth.length, 1);
});
test('fast live refresh updates active and overdue tasks without loading monthly datasets', async () => {
  const a = app(); const queries = [];
  a.run("DASH.records = [{orderNumber:'old-active',inspectionStatus:'0'},{orderNumber:'active-1',inspectionStatus:'0',inspectorName:'Old'}]");
  a.ctx.qmsSelectAll = async (query) => {
    queries.push(query);
    if (query.inspectionStatus === '0') return [{ orderNumber: 'active-1', inspectionStatus: '0', inspectorName: 'Alice', taskName: '组长确认' }, { orderNumber: 'new-active', inspectionStatus: '0', inspectorName: 'Alice' }];
    return [{ orderNumber: 'overdue-1', inspectionStatus: '2', inspectorName: 'Bob', totalTime: '1天' }];
  };
  for (const name of ['renderKpis', 'renderInspectors', 'renderAlerts', 'renderTableRows']) a.ctx[name] = () => {};
  assert.equal(await a.run('refreshLiveTaskData()'), true);
  assert.equal(queries.length, 2);
  assert.deepEqual(queries.map(q => q.inspectionStatus), ['0', '2']);
  assert.ok(queries.every(q => q.factoryCode === 'STTH' && !q.createDateStart));
  assert.equal(a.run('DASH.pendingTotal'), 2);
  assert.equal(a.run('DASH.overdueTotal'), 1);
  assert.equal(a.run('DASH.liveTasks.length'), 3);
  assert.equal(a.run("DASH.inspectors.find(i => i.name === 'Alice').count"), 2);
  assert.equal(a.run("DASH.records.find(r => r.orderNumber === 'old-active').inspectionStatus"), '1');
  assert.equal(a.run("DASH.records.find(r => r.orderNumber === 'new-active').inspectionStatus"), '0');
});
test('failed fast live refresh preserves the last usable task snapshot', async () => {
  const a = app();
  a.run("DASH.liveTasks = [{orderNumber:'cached',inspectionStatus:'0'}]; DASH.pendingTotal = 1");
  a.ctx.qmsSelectAll = async () => { throw new Error('offline'); };
  assert.equal(await a.run('refreshLiveTaskData()'), false);
  assert.equal(a.run('DASH.liveTasks[0].orderNumber'), 'cached');
  assert.equal(a.run('DASH.pendingTotal'), 1);
});
test('fast live refresh skips QMS requests while the page is hidden', async () => {
  const a = app(); let requests = 0;
  a.ctx.document.visibilityState = 'hidden';
  a.ctx.qmsSelectAll = async () => { requests++; return []; };
  assert.equal(await a.run('refreshLiveTaskData()'), false);
  assert.equal(requests, 0);
});

test('visible scheduler refreshes tasks at ten seconds and statistics at thirty without duplicate requests', async () => {
  const a = app(); const clock = appClock(a); const queries = [];
  mockLiveRendering(a);
  a.ctx.fetchSbTrend = async () => true;
  a.ctx.qmsSelectAll = async (query) => { queries.push(query); return []; };
  a.run(`lastLiveTaskRefreshAt = ${clock.start}; nextStatisticsRefreshAt = ${clock.start + 30000}`);
  clock.set(clock.start + 9999); await a.run('refreshVisibleDashboard()');
  assert.equal(queries.length, 0);
  clock.set(clock.start + 10000); await a.run('refreshVisibleDashboard()');
  assert.equal(queries.length, 2);
  clock.set(clock.start + 20000); await a.run('refreshVisibleDashboard()');
  assert.equal(queries.length, 4);
  clock.set(clock.start + 30000); await a.run('refreshVisibleDashboard()');
  assert.equal(queries.length, 8);
  assert.deepEqual(queries.slice(4).map(q => !!q.createDateStart), [false, false, true, true]);
});

test('scheduler skips hidden pages and coalesces an overdue refresh while its requests are pending', async () => {
  const a = app(); const pending = [];
  a.ctx.fetchSbTrend = async () => true;
  a.ctx.qmsSelectAll = () => new Promise(resolve => pending.push(resolve));
  a.ctx.document.visibilityState = 'hidden';
  await a.run('refreshVisibleDashboard()');
  assert.equal(pending.length, 0);
  a.ctx.document.visibilityState = 'visible';
  const loading = a.run('refreshVisibleDashboard()');
  a.run('refreshVisibleDashboard(); refreshVisibleDashboard()');
  assert.equal(pending.length, 4);
  pending.forEach(resolve => resolve([]));
  assert.equal(await loading, true);
  a.run('refreshVisibleDashboard()');
  assert.equal(pending.length, 4);
});

test('monthly failure leaves a retry gap and lets live tasks refresh before statistics retry', async () => {
  const a = app(); const clock = appClock(a); const queries = [];
  mockLiveRendering(a);
  a.ctx.qmsSelectAll = async (query) => {
    queries.push(query);
    if (query.createDateStart) throw new Error('monthly offline');
    return [];
  };
  assert.equal(await a.run('refreshVisibleDashboard()'), false);
  assert.equal(queries.length, 4);
  clock.set(clock.start + 1000); await a.run('refreshVisibleDashboard()');
  assert.equal(queries.length, 4);
  clock.set(clock.start + 10000); assert.equal(await a.run('refreshVisibleDashboard()'), true);
  assert.equal(queries.length, 6);
  assert.ok(queries.slice(4).every(q => !q.createDateStart));
  clock.set(clock.start + 30000); assert.equal(await a.run('refreshVisibleDashboard()'), false);
  assert.equal(queries.length, 10);
});

test('failed task polling cannot retry on every scheduler tick', async () => {
  const a = app(); const clock = appClock(a); let requests = 0;
  a.run(`nextStatisticsRefreshAt = ${clock.start + 60000}`);
  a.ctx.qmsSelectAll = async () => { requests++; throw new Error('offline'); };
  assert.equal(await a.run('refreshVisibleDashboard()'), false);
  assert.equal(requests, 2);
  clock.set(clock.start + 1000); await a.run('refreshVisibleDashboard()');
  assert.equal(requests, 2);
  clock.set(clock.start + 10000); await a.run('refreshVisibleDashboard()');
  assert.equal(requests, 4);
});
test('chart recovers after empty-state markup replaced its canvas', () => {
  const a = app(); let disposed = false, cleared = false, created = 0;
  a.ctx.oldChart = { dispose() { disposed = true; } };
  a.ctx.chartElement = { querySelector() { return !cleared; }, replaceChildren() { cleared = true; } };
  a.ctx.echarts = { init() { created++; return { current: true }; } };
  a.run("sbCharts.top10 = oldChart; ensureSbChart('top10', chartElement); ensureSbChart('top10', chartElement)");
  assert.equal(disposed, true); assert.equal(cleared, true); assert.equal(created, 1);
});

function rankingCharts(a, selector) {
  let markup = '', root = null;
  const charts = [], host = {
    clientWidth: 500, clientHeight: 260,
    get firstElementChild() { return root; },
    get innerHTML() { return markup; },
    set innerHTML(value) { markup = value; root = null; },
    replaceChildren() { markup = ''; root = null; },
    contains(node) { return node === root; },
    querySelector(query) { return ['sb-empty', 'wallboard-rank-empty'].some(name => query.includes('.' + name) && markup.includes(name)) ? {} : null; }
  };
  const library = { init(element) {
    root = {}; markup = ''; const canvas = root;
    const chart = { disposed: false, painted: false, option: null,
      isDisposed() { return this.disposed; }, getDom() { return element; },
      setOption(value) { this.option = value; this.painted = element.contains(canvas); },
      clear() { this.painted = false; }, dispose() { this.disposed = true; this.painted = false; if (element.contains(canvas)) element.replaceChildren(); },
      on() {}, off() {}
    }; charts.push(chart); return chart;
  } };
  a.elements.set(selector, host); a.ctx.echarts = library; a.ctx.window.echarts = library; a.ctx.scheduleChartResize = () => {};
  return { host, charts, library };
}
test('wallboard ranking renders again after top to empty bottom to top switching', () => {
  const a = app(), h = rankingCharts(a, '#supplierRankChart');
  a.run("DASH.suppliers = computeSuppliers([{supplierName:'Example',syncInspectionResultName:'合格'}]); supplierMode='top'; renderSupplierRankings()");
  assert.equal(h.charts.at(-1).painted, true);
  a.run("supplierMode='bottom'; renderSupplierRankings()");
  assert.match(h.host.innerHTML, /暂无不合格批次/);
  assert.equal(h.charts[0].disposed, true);
  a.run("supplierMode='top'; renderSupplierRankings()");
  assert.equal(h.charts.length, 2); assert.equal(h.charts.at(-1).painted, true); assert.equal(h.host.innerHTML, '');
  a.run('renderSupplierRankings()'); assert.equal(h.charts.length, 2, 'ordinary data updates reuse the live canvas');
});
test('both ranking views recover after populated, empty and populated refreshes', () => {
  for (const [selector, populate, empty, render] of [
    ['#supplierRankChart', "DASH.suppliers=computeSuppliers([{supplierName:'Example',syncInspectionResultName:'退货'}])", 'DASH.suppliers=[]', 'renderSupplierRankings()'],
    ['#sbTop10Chart', "sbSuppliersData=computeSbSuppliers([{supplierName:'Example',syncInspectionResultName:'退货'}])", 'sbSuppliersData=[]', 'renderSbTop10Chart()']
  ]) {
    const a = app(), h = rankingCharts(a, selector);
    a.run(populate + ';' + render); assert.equal(h.charts.at(-1).painted, true);
    a.run(empty + ';' + render); assert.match(h.host.innerHTML, /暂无供应商质量数据/); assert.equal(h.charts[0].disposed, true);
    a.run(populate + ';' + render); assert.equal(h.charts.at(-1).painted, true); assert.equal(h.charts.length, 2);
  }
});
test('a detached or disposed chart is recreated without retaining a dead canvas', () => {
  const a = app(), h = rankingCharts(a, '#supplierRankChart');
  a.run("DASH.suppliers=computeSuppliers([{supplierName:'Example',syncInspectionResultName:'退货'}]); renderSupplierRankings()");
  h.host.replaceChildren(); a.run('renderSupplierRankings()'); assert.equal(h.charts.length, 2); assert.equal(h.charts.at(-1).painted, true);
  h.charts.at(-1).dispose(); a.run('renderSupplierRankings()'); assert.equal(h.charts.length, 3); assert.equal(h.charts.at(-1).painted, true);
});
test('chart containers are observed once so showing or resizing a hidden board schedules recovery', () => {
  const a = app(), h = rankingCharts(a, '#supplierRankChart'), observed = [];
  let callback, scheduled = 0;
  a.ctx.scheduleChartResize = () => { scheduled++; };
  a.ctx.ResizeObserver = class { constructor(fn) { callback = fn; } observe(element) { observed.push(element); } };
  a.run("DASH.suppliers=computeSuppliers([{supplierName:'Example',syncInspectionResultName:'退货'}]); renderSupplierRankings(); renderSupplierRankings()");
  assert.equal(observed.length, 1); assert.equal(observed[0], h.host);
  h.host.clientWidth = 0; callback(); h.host.clientWidth = 500; callback();
  assert.equal(scheduled, 4); // Two renders and two native size notifications.
  assert.equal(h.charts.length, 1);
});
test('all added interface messages provide English and Thai with matching placeholders', () => {
  const a = app();
  for (const [source, translations] of Object.entries(a.run('UI_TEXT'))) {
    const placeholders = text => [...text.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
    for (const translated of translations) {
      assert.ok(translated.trim(), source);
      assert.deepEqual(placeholders(translated), placeholders(source), source);
      assert.doesNotMatch(translated, /[\u4e00-\u9fff]/, source);
    }
  }
});
test('risk reasons update on language change without changing numeric risk classification', () => {
  const a = app();
  a.run("sbSuppliersData = computeSbSuppliers(Array.from({length: 6}, () => ({supplierName:'Example',syncInspectionResultName:'退货'})))");
  const level = a.run('sbSuppliersData[0].risk.level');
  a.run("locale = 'en'");
  const en = a.run('sbRiskInfo(sbSuppliersData[0])');
  assert.equal(en.level, level); assert.match(en.reasons[0], /Pass rate/);
  a.run("locale = 'th'");
  assert.match(a.run('sbRiskInfo(sbSuppliersData[0]).reasons[0]'), /อัตราผ่าน/);
  a.run("locale = 'mix'");
  assert.match(a.run("ui('质量预警')"), /质量预警 · /);
});
test('wallboard cycles the full filtered list and overview retains pagination', () => {
  const a = app(); let options;
  a.ctx.createLoopingTableScroller = (_, value) => { options = value; return { stop() {} }; };
  a.ctx.computeTableRows = () => Array.from({length: 1500}, (_, id) => ({ id }));
  a.ctx.rowHtml = r => `<tr data-row="${r.id}"></tr>`;
  a.run('wallboardMode = true; renderTableRows()');
  assert.equal(options.count, 1500); assert.equal(options.speed, 48);
  assert.equal(a.elements.get('#tablePagination').style.display, 'none');
  options.renderWindow(1499, 3);
  assert.match(a.elements.get('#iqcTableBody').innerHTML, /data-row="1499".*data-row="0".*data-row="1"/);
  a.run('wallboardMode = false; gotoPage(75)');
  assert.match(a.elements.get('#iqcTableBody').innerHTML, /data-row="1499"/);
  assert.equal((a.elements.get('#iqcTableBody').innerHTML.match(/data-row=/g) || []).length, 20);
  assert.equal(a.elements.get('#pageInfo').textContent, '75 / 75');
  assert.equal(a.elements.get('#tablePagination').style.display, 'flex');
});

test('legacy tasks route resolves to overview', () => {
  const a = app(); let hash;
  a.ctx.history = { replaceState(_, __, value) { hash = value; } };
  a.ctx.scheduleChartResize = () => {}; a.ctx.updatePageUi = () => {};
  a.run("setPage('tasks', false)");
  assert.equal(a.run('currentPage'), 'overview'); assert.equal(hash, '#overview');
});

test('refresh retains the current task after insertion; explicit filtering resets the loop', () => {
  const a = app(); let options;
  a.ctx.createLoopingTableScroller = (_, value) => {
    options = value; return { position: () => ({ index: 2, offset: 12 }), stop() {} };
  };
  let rows = ['A', 'B', 'C', 'D'].map(orderNumber => ({ orderNumber }));
  a.ctx.computeTableRows = () => rows; a.ctx.rowHtml = r => `<tr>${r.orderNumber}</tr>`;
  a.run('wallboardMode = true; renderTableRows()');
  rows = [{ orderNumber: 'NEW' }, ...rows]; a.run('renderTableRows()');
  assert.equal(options.initialIndex, 3); assert.equal(options.initialOffset, 12);
  a.run('applyFilters()'); assert.equal(options.initialIndex, undefined);
});

test('wallboard source-key labels, units and month captions follow English, Thai and mixed locale', () => {
  const a = app();
  for (const [lang,caption,unit] of [['en','Inspections today','lots'],['th','งานตรวจวันนี้','ล็อต'],['mix','当日检验任务 · งานตรวจวันนี้','批 · ล็อต'],['en-th','Inspections today · งานตรวจวันนี้','lots · ล็อต']]) {
    a.run(`locale=${JSON.stringify(lang)}; wallboardMode=true; DASH.records=[{inspectionStatus:'1'}]; setFlowRange('today'); renderResultStats(); renderSupplierRankings();`);
    assert.equal(a.elements.get('.donut-core span').textContent,caption);
    assert.match(a.elements.get('#wallboardProgress').textContent,new RegExp(unit+'$'));
    const month=a.elements.get('#wallboardResultMonth').textContent;
    assert.equal(month,a.elements.get('#supplierRankSubtitle').textContent);
    if(lang==='en') assert.doesNotMatch(month,/[\u4e00-\u9fff\u0e00-\u0e7f]/);
    if(lang==='th') { assert.match(month,/[\u0e00-\u0e7f]/); assert.doesNotMatch(month,/[\u4e00-\u9fff]/); }
    if(lang==='en-th') { assert.match(month,/[A-Za-z]+.* · .*?[\u0e00-\u0e7f]/); assert.doesNotMatch(month,/[\u4e00-\u9fff]/); }
    assert.ok(month.includes(String(new Date().getFullYear())));
  }
});

test('English + Thai restores a distinct saved locale and combines keyed and source translations', () => {
  const a = app('en-th');
  assert.equal(a.run('locale'),'en-th');
  assert.equal(a.run("t('col_id')"),'Inspection no. · เลขที่');
  assert.equal(a.run("ui('{count} 位检验员',{count:7})"),'7 inspectors · 7 ผู้ตรวจ');
  assert.equal(a.run("factoryDisplayName('STTH','泰国协创')"),'SHARETRONIC Thailand');
  assert.equal(a.run("ui('未映射物料原文')"),'未映射物料原文');
  for (const key of Array.from(a.run('Object.keys(I18N.zh)'))) {
    const label = a.run(`t(${JSON.stringify(key)})`);
    assert.ok(label.includes(' · '),key);
    assert.doesNotMatch(label,/[\u4e00-\u9fff]/,key);
  }
  a.run('renderResultStats()');
  const markup = a.elements.get('#wallboardResultBars').innerHTML;
  assert.match(markup,/>Special acceptance<\/tspan><tspan[^>]*>ยอมรับพิเศษ<\/tspan>/);
  a.run("locale='mix'"); assert.equal(a.run("ui('当日检验任务')"),'当日检验任务 · งานตรวจวันนี้');
});

test('all factory brands stay consistent across locales without changing QMS identity or source names', () => {
  const a = app();
  for(const lang of ['zh','en','th','mix','en-th']) {
    a.run(`locale=${JSON.stringify(lang)}; currentFactory={code:'STTH',name:'泰国协创'}; applyFactory();`);
    for(const selector of ['#plantName','#wallboardFactory','#wallboardFlowPlant']) assert.equal(a.elements.get(selector).textContent,'SHARETRONIC Thailand');
    assert.equal(a.run('QMS_CONFIG.factoryName'),'泰国协创'); assert.equal(a.run('QMS_CONFIG.factoryCode'),'STTH');
    for(const [code,location] of [['TXXC','Tangxia'],['STTH','Thailand'],['YTXC','Yantian'],['BSXC','Bonded Zone'],['AHXC','Anhui'],['PHXC','PH'],['DGXC','Dongguan']]){
      assert.equal(a.run(`factoryDisplayName('${code}','原始工厂名称')`),'SHARETRONIC '+location);
      a.run(`FACTORIES=[{code:'${code}',name:'原始工厂名称'}];renderFactoryList()`);
      assert.ok(a.elements.get('#factoryList').innerHTML.includes('factory-item-name factory-brand'));
      assert.ok(a.elements.get('#factoryList').innerHTML.includes(`data-code="${code}"`));
    }
    assert.equal(a.run("factoryDisplayName('CUSTOM','未映射企业原名')"),'未映射企业原名');
  }
});

test('translated task labels preserve material names, people, supplier identities and raw filtering values', () => {
  const a = app(); a.run("locale='en'; QMS_CONFIG.factoryCode='STTH'; QMS_CONFIG.factoryName='泰国协创';");
  const markup=a.run("rowHtml({orderNumber:'DEMO-001',materialNumber:'PART-001',materialName:'业务物料原名',materialCategory:'结构件',supplierName:'业务供应商原名',supplierCode:'S001',inspectorName:'检验员原名',taskName:'已同步',inspectionStatus:'1'})");
  for(const value of ['DEMO-001','PART-001','业务物料原名','业务供应商原名','检验员原名','Structural parts','Synced','SHARETRONIC Thailand','factory-brand']) assert.ok(markup.includes(value),value);
  a.run("FACTORIES=[{code:'STTH',name:'泰国协创'}]; sbSuppliersData=[{name:'业务供应商原名',categories:['结构件']}]; renderSbFilters();");
  assert.match(a.elements.get('#sbCategoryFilter').innerHTML,/value="结构件">Structural parts/);
  assert.match(a.elements.get('#sbFactoryFilter').innerHTML,/value="STTH">SHARETRONIC Thailand/);
  assert.equal(a.run("durationDisplay('1天2时30分')"),'1 d 2 h 30 min');
  a.run("locale='th'"); assert.equal(a.run("ui('已同步')"),'ซิงค์แล้ว'); assert.equal(a.run("ui('结构件')"),'ชิ้นส่วนโครงสร้าง');
  a.run("locale='zh'"); assert.equal(a.run("durationDisplay('1天2时30分')"),'1天2时30分');
});

test('QMS category catalog translates labels in both languages while preserving every filter value', () => {
  const a = app();
  const categories = ['PCB','Test阶半成品','五金件类','包装材料','变压器','处理器芯片','天线及馈线','射频器件','开关','振荡器','接插件','晶体管','模拟/混合/保护芯片','电声器件','电容器','电感器','电池','电源模组和适配器','电源管理芯片','电阻器','线缆','结构件','辅料类','通信电路芯片','配件类','非五金件类'];
  for (const lang of ['en','th','en-th']) {
    a.run(`locale=${JSON.stringify(lang)}; sbSuppliersData=[{name:'Catalog fixture',categories:${JSON.stringify(categories)}}]; renderSbFilters();`);
    const markup = a.elements.get('#sbCategoryFilter').innerHTML;
    for (const category of categories) {
      const label = a.run(`ui(${JSON.stringify(category)})`);
      assert.doesNotMatch(label,/[\u4e00-\u9fff]/,`${lang}: ${category}`);
      assert.ok(markup.includes(`value="${category}">${label}</option>`),`${lang}: raw filter value retained for ${category}`);
    }
    assert.equal(a.run("ui('客户自定义分类原文')"),'客户自定义分类原文');
  }
});

test('every source-key translation call and declared HTML label has an English and Thai mapping', () => {
  const a=app(); const missing=[];
  const keys=[...source.matchAll(/\bt\(['"]([^'"]*[\u4e00-\u9fff][^'"]*)['"]/g)].map(m=>m[1]);
  for(const key of keys) if(!a.run(`Boolean(UI_TEXT[${JSON.stringify(key)}] || (I18N.en[${JSON.stringify(key)}] && I18N.th[${JSON.stringify(key)}]))`)) missing.push(key);
  assert.deepEqual(missing,[]);
  for(const lang of ['en','th']) assert.deepEqual(Array.from(a.run(`Object.keys(I18N.zh).filter(key=>!I18N.${lang}[key])`)),[]);
  const html=fs.readFileSync('index.html','utf8');
  for(const [,key] of html.matchAll(/data-ui(?:-title|-aria-label)?="([^"]+)"/g)) assert.ok(a.run(`Boolean(UI_TEXT[${JSON.stringify(key)}])`),key);
});
test('authenticated dashboards read cloud snapshots without querying QMS or saving inspection records in the browser',async()=>{
  const a=app();a.ctx.window.IQC_RUNTIME={authentication:true,cloudSync:true};let upstream=0,cloud=0;
  a.ctx.qmsSelectAll=()=>{upstream++;throw Error('Browser QMS should not run');};a.ctx.qmsCount=a.ctx.qmsSelectAll;
  const time=Date.now(),today=a.run('todayStr()'),payload={factoryCode:'STTH',liveAt:time,statisticsAt:time,active:[{orderNumber:'CLOUD',inspectionStatus:'0',createDate:today}],overdue:[],month:[{orderNumber:'DONE',syncInspectionResultName:'合格',createDate:today}],prevMonth:[],errors:{}};
  a.ctx.fetch=async url=>{cloud++;assert.match(url,/^\/api\/dashboard\//);return {ok:true,status:200,json:async()=>structuredClone(payload)};};
  assert.equal(await a.run('loadDashboardData()'),true);assert.equal(a.run('DASH.pendingTotal'),1);assert.equal(a.run('DASH.resultStats.pass'),1);assert.equal(cloud,1);assert.equal(upstream,0);assert.equal(a.store.has('qms_dash_cache'),false);
  await a.run('refreshLiveTaskData()');assert.equal(cloud,2);assert.equal(upstream,0);
  payload.errors.live='QMS_HTTP_ERROR';await a.run('refreshLiveTaskData()');assert.equal(a.run('syncState.mode'),'cloud-stale');
});

test('older cloud live snapshots cannot overwrite newer task data when full statistics finish later',async()=>{
  const a=app();a.ctx.window.IQC_RUNTIME={authentication:true,cloudSync:true};const time=Date.now(),today=a.run('todayStr()');
  let payload={factoryCode:'STTH',liveAt:time-10000,statisticsAt:time-20000,active:[{orderNumber:'OLD',inspectionStatus:'0',createDate:today}],overdue:[],month:[],prevMonth:[],errors:{}};
  a.ctx.fetch=async()=>({ok:true,status:200,json:async()=>structuredClone(payload)});await a.run('loadDashboardData()');
  payload={...payload,liveAt:time,active:[{orderNumber:'NEW',inspectionStatus:'0',createDate:today}]};await a.run('refreshLiveTaskData()');
  payload={...payload,liveAt:time-10000,statisticsAt:time+1,active:[{orderNumber:'OLD',inspectionStatus:'0',createDate:today}]};await a.run('loadDashboardData(true)');assert.equal(a.run('DASH.liveTasks[0].orderNumber'),'NEW');
  payload.factoryCode='DGXC';assert.equal(await a.run('loadDashboardData(true)'),false);assert.equal(a.run('DASH.liveTasks[0].orderNumber'),'NEW');
});

test('a cloud service quota failure falls back to authenticated QMS reads without browser record persistence',async()=>{
  const a=app();a.ctx.window.IQC_RUNTIME={authentication:true,cloudSync:true};const today=a.run('todayStr()');let queries=0;
  a.ctx.fetch=async()=>({ok:false,status:503,json:async()=>({error:'SERVICE_UNAVAILABLE'})});
  a.ctx.qmsSelectAll=async filter=>{queries++;return filter.inspectionStatus==='0'?[{orderNumber:'RECOVERED',inspectionStatus:'0',createDate:today}]:[];};
  a.ctx.qmsRequest=async()=>({data:[{code:'STTH',name:'泰国协创'}]});
  assert.equal(await a.run('loadDashboardData()'),true);assert.equal(a.run('DASH.pendingTotal'),1);assert.equal(a.run('syncState.mode'),'direct');assert.equal(a.run('cloudEnabled()'),false);assert.equal(queries,4);assert.equal(a.store.has('qms_dash_cache'),false);
  await a.run('loadFactories()');assert.equal(a.run('FACTORIES[0].code'),'STTH');
});

test('cloud warming and factory cancellation do not turn off independent cloud reads',async()=>{
  const a=app();a.ctx.window.IQC_RUNTIME={authentication:true,cloudSync:true};a.ctx.fetch=async()=>({ok:false,status:503,json:async()=>({error:'SNAPSHOT_WARMING'})});
  assert.equal(await a.run('loadDashboardData()'),false);assert.equal(a.run('cloudEnabled()'),true);
  a.run('factoryRequests.abort()');await assert.rejects(a.run("cloudRead('full')"),{name:'AbortError'});assert.equal(a.run('cloudEnabled()'),true);
});

test('non-JSON gateway failures recover but malformed successful snapshots remain rejected',async()=>{
  const a=app();a.ctx.window.IQC_RUNTIME={authentication:true,cloudSync:true};
  a.ctx.fetch=async()=>({ok:false,status:502,json:async()=>{throw new SyntaxError('gateway HTML');}});
  await assert.rejects(a.run("cloudRead('full')"),error=>error.cloudUnavailable===true);
  a.ctx.fetch=async()=>({ok:true,status:200,json:async()=>{throw new SyntaxError('malformed snapshot');}});
  await assert.rejects(a.run("cloudRead('full')"),error=>!error.cloudUnavailable);
});
