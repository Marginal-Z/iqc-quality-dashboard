export function settingsView(path) {
  if (path === '/settings') return 'general';
  if (['/reminders', '/settings/employees'].includes(path)) return 'qc';
  const match = /^\/settings\/(qc|warehouse|notifications|history|connection)$/.exec(path);
  return match?.[1] || null;
}
export function createSettingsRouter({ win = window, root, change, canLeave = () => true, allowed = () => true }) {
  let current = win.location.pathname + win.location.hash, index = 0, restoring = false;
  win.history.replaceState({ ...win.history.state, iqcSettingsIndex: index }, '', current);
  function navigate(url, { replace = false } = {}) {
    const target = new URL(url, win.location.href), view = settingsView(target.pathname);
    if (target.origin !== win.location.origin || !view || !allowed(view)) return false;
    const path = target.pathname + target.hash;
    if (path === current) return true;
    if (!canLeave()) return true;
    if (!replace) index++;
    win.history[replace ? 'replaceState' : 'pushState']({ iqcSettingsIndex: index }, '', path);
    current = path; change(view, target.hash); return true;
  }
  root.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
    const target = new URL(link.href, win.location.href);
    if (target.origin === win.location.origin && settingsView(target.pathname) && allowed(settingsView(target.pathname))) {
      event.preventDefault(); navigate(target.href);
    }
  });
  win.addEventListener('popstate', event => {
    if (restoring) { restoring = false; return; }
    const next = event.state?.iqcSettingsIndex, view = settingsView(win.location.pathname);
    if (!view || !allowed(view)) { win.location.reload(); return; }
    if (!canLeave()) {
      if (Number.isInteger(next) && next !== index) { restoring = true; win.history.go(index - next); }
      else win.history.replaceState({ iqcSettingsIndex: index }, '', current);
      return;
    }
    index = Number.isInteger(next) ? next : index; current = win.location.pathname + win.location.hash; change(view, win.location.hash);
  });
  return { navigate };
}
