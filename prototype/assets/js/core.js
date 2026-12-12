/* =========================================================
   Fasl prototype — core runtime
   - App.state   : persisted mock state (localStorage)
   - tt(ar,en)   : inline bilingual string
   - t(key)      : shared dictionary string
   - L(obj)      : pick {ar,en} by current language
   - App.route   : register a hash route
   - App.action  : register a click handler for [data-action]
   - App.submit  : register a form handler for form[data-submit]
   - App.change  : register an input/change handler for [data-change]
   ========================================================= */
(function () {
  const KEY = 'fasl_state', LKEY = 'fasl_lang';
  const App = window.App = { routes: [], actions: {}, submits: {}, changes: {}, state: null, lang: 'ar', layouts: {}, _last: null, _scroll: {} };

  // ---------------- i18n ----------------
  window.I18N = { ar: {}, en: {}, add(d) { Object.assign(this.ar, d.ar || {}); Object.assign(this.en, d.en || {}); } };
  window.t = (k, vars) => {
    let s = (I18N[App.lang] && I18N[App.lang][k]) ?? I18N.ar[k] ?? k;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, v) => (vars[v] ?? m));
    return s;
  };
  window.tt = (ar, en) => App.lang === 'en' ? (en ?? ar) : ar;
  window.L = (v) => (v && typeof v === 'object' && ('ar' in v || 'en' in v)) ? (v[App.lang] ?? v.ar) : (v ?? '');

  // ---------------- state ----------------
  App.load = () => {
    App.lang = localStorage.getItem(LKEY) || 'ar';
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      App.state = parsed && parsed.version === MOCK.version ? parsed : JSON.parse(JSON.stringify(MOCK));
      // view files may add new MOCK keys after a state was saved → backfill them
      Object.keys(MOCK).forEach(k => { if (!(k in App.state)) App.state[k] = JSON.parse(JSON.stringify(MOCK[k])); });
    } catch (e) { App.state = JSON.parse(JSON.stringify(MOCK)); }
  };
  App.save = () => { try { localStorage.setItem(KEY, JSON.stringify(App.state)); } catch (e) { } };
  App.reset = () => { localStorage.removeItem(KEY); App.state = JSON.parse(JSON.stringify(MOCK)); App.save(); };
  App.setLang = (l) => { App.lang = l; localStorage.setItem(LKEY, l); App.applyLang(); App.rerender(); };
  App.applyLang = () => { document.documentElement.lang = App.lang; document.documentElement.dir = App.lang === 'ar' ? 'rtl' : 'ltr'; };

  // ---------------- formatting ----------------
  const locale = () => App.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
  App.num = (n) => Number(n || 0).toLocaleString('en-US');
  App.money = (n) => { const s = Math.round(Number(n || 0)).toLocaleString('en-US'); return App.lang === 'ar' ? s + ' ج.م' : 'EGP ' + s; };
  App.pct = (n) => (n == null ? '—' : Math.round(n) + '%');
  const toDate = (iso) => new Date(iso.length <= 10 ? iso + 'T00:00:00' : iso);
  App.date = (iso, opts) => iso ? toDate(iso).toLocaleDateString(locale(), opts || { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  App.dateShort = (iso) => App.date(iso, { day: 'numeric', month: 'short' });
  App.weekday = (iso, long) => toDate(iso).toLocaleDateString(locale(), { weekday: long ? 'long' : 'short' });
  App.time = (hhmmOrIso) => {
    const hhmm = hhmmOrIso.length > 5 ? hhmmOrIso.slice(11, 16) : hhmmOrIso;
    let [h, m] = hhmm.split(':').map(Number); const pm = h >= 12; const h12 = ((h + 11) % 12) + 1;
    return App.lang === 'ar' ? `${h12}:${String(m).padStart(2, '0')} ${pm ? 'م' : 'ص'}` : `${h12}:${String(m).padStart(2, '0')} ${pm ? 'PM' : 'AM'}`;
  };
  App.datetime = (iso) => iso ? App.dateShort(iso) + ' · ' + App.time(iso) : '—';
  App.ago = (iso) => {
    const now = new Date(App.state.today + 'T12:00:00'); const d = toDate(iso); const diff = Math.round((now - d) / 60000);
    if (diff < 60 && diff >= -60) return tt('من شوية', 'just now');
    if (diff < 60 * 24 && diff > 0) { const h = Math.round(diff / 60); return tt(`من ${h} ساعة`, `${h}h ago`); }
    const days = Math.round(diff / 1440);
    if (days === 1) return tt('امبارح', 'yesterday');
    if (days > 0 && days < 30) return tt(`من ${days} يوم`, `${days}d ago`);
    return App.dateShort(iso);
  };
  App.esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  App.initials = (name) => { const p = String(L(name)).trim().split(/\s+/); return (p[0] || '?')[0] + (p[1] ? p[1][0] : ''); };
  App.phoneMask = (p) => p ? p.slice(0, 3) + '••••' + p.slice(-3) : '';

  // ---------------- router ----------------
  /** App.route('/t/students/:id', handler, { layout:'teacher', nav:'students' })
   *  handler(ctx) -> string | { html, layout?, title?, after?(root,ctx), theme?, nav? }
   *  ctx = { params, query, path } */
  App.route = (pattern, handler, opts = {}) => {
    const keys = [];
    const re = new RegExp('^' + pattern.replace(/\/:(\w+)/g, (m, k) => { keys.push(k); return '/([^/]+)'; }) + '/?$');
    App.routes.push({ pattern, re, keys, handler, opts });
  };
  App.parse = () => {
    const h = decodeURI(location.hash.slice(1)) || '/';
    const [path, qs] = h.split('?');
    return { path: path || '/', query: Object.fromEntries(new URLSearchParams(qs || '')) };
  };
  App.go = (hash) => { location.hash = hash.startsWith('#') ? hash.slice(1) : hash; };
  /** set/replace query params on current route */
  App.setQuery = (patch) => { const { path, query } = App.parse(); const q = Object.assign({}, query, patch); Object.keys(q).forEach(k => (q[k] == null || q[k] === '') && delete q[k]); const qs = new URLSearchParams(q).toString(); App.go(path + (qs ? '?' + qs : '')); };
  App.match = (path) => {
    for (const r of App.routes) { const m = path.match(r.re); if (m) { const params = {}; r.keys.forEach((k, i) => params[k] = decodeURIComponent(m[i + 1])); return { r, params }; } }
    return null;
  };

  App.render = (opts = {}) => {
    const { path, query } = App.parse();
    const root = document.getElementById('app');
    const found = App.match(path);
    const ctx = { params: found ? found.params : {}, query, path };
    if (!found) { root.innerHTML = UI.notFound(); App._last = path; return; }
    const pathChanged = App._last !== path;
    // ---- simulated network latency → Loading state on real navigation
    if (pathChanged && !opts.instant && !found.r.opts.noLoading && (found.r.opts.layout || 'bare') !== 'site') {
      App._last = path;
      const layout = found.r.opts.layout || 'bare';
      try { root.innerHTML = (App.layouts[layout] || App.layouts.bare)({ html: UI.skeletonPage(), nav: found.r.opts.nav }, ctx); } catch (e) { root.innerHTML = UI.skeletonPage(); }
      clearTimeout(App._t);
      App._t = setTimeout(() => App.render({ instant: true }), 180);
      window.scrollTo(0, 0);
      return;
    }
    App._last = path;
    let out;
    try { out = found.r.handler(ctx); }
    catch (e) { console.error(e); out = { html: UI.errorState(e) }; }
    if (typeof out === 'string') out = { html: out };
    out.nav = out.nav || found.r.opts.nav;
    const layout = out.layout || found.r.opts.layout || 'bare';
    const scrollY = window.scrollY;
    root.innerHTML = (App.layouts[layout] || App.layouts.bare)(out, ctx);
    document.title = (out.title ? out.title + ' · ' : '') + L(App.state.platform.name);
    document.body.classList.remove('sb-open');
    if (out.after) { try { out.after(root, ctx); } catch (e) { console.error(e); } }
    if (opts.keepScroll) window.scrollTo(0, scrollY);
  };
  App.rerender = () => App.render({ instant: true, keepScroll: true });

  // ---------------- events ----------------
  App.action = (name, fn) => { App.actions[name] = fn; };
  App.submit = (name, fn) => { App.submits[name] = fn; };
  App.change = (name, fn) => { App.changes[name] = fn; };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (el && !el.disabled) {
      const fn = App.actions[el.dataset.action];
      if (fn) { e.preventDefault(); if (el.closest('.dropdown')) UI.closeDropdowns(); fn(el, e, el.dataset); return; }
      console.warn('No action registered:', el.dataset.action);
    }
    // close dropdowns on outside click
    if (!e.target.closest('.dropdown') && !e.target.closest('[data-dd]')) UI.closeDropdowns();
    // modal backdrop click
    if (e.target.classList && e.target.classList.contains('modal-backdrop')) UI.closeModal();
  });
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('form[data-submit]');
    if (!f) return;
    e.preventDefault();
    const data = {}; new FormData(f).forEach((v, k) => { if (k in data) { data[k] = [].concat(data[k], v); } else data[k] = v; });
    const fn = App.submits[f.dataset.submit];
    if (fn) fn(data, f, e); else console.warn('No submit registered:', f.dataset.submit);
  });
  const onChange = (e) => {
    const el = e.target.closest('[data-change]');
    if (!el) return;
    const fn = App.changes[el.dataset.change];
    if (fn) fn(el, e, el.dataset);
  };
  document.addEventListener('input', onChange);
  // 'input' already fires for text, select, checkbox and radio; only file inputs need 'change'
  document.addEventListener('change', (e) => { if (e.target.type === 'file') onChange(e); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { UI.closeModal(); UI.closeDropdowns(); }
    // [data-enter="name"] → App.actions[name](el) on Enter
    if (e.key === 'Enter') { const el = e.target.closest && e.target.closest('[data-enter]'); if (el && App.actions[el.dataset.enter]) { e.preventDefault(); App.actions[el.dataset.enter](el, e, el.dataset); } }
  });
  App.action('global-search', (el) => { const q = (el.value || '').trim(); App.go('#/t/students' + (q ? '?q=' + encodeURIComponent(q) : '')); });

  // tooltip for any [data-tip]
  let tipEl = null;
  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest('[data-tip]'); if (!el) return;
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'tip'; document.body.appendChild(tipEl); }
    tipEl.innerHTML = el.getAttribute('data-tip'); tipEl.style.display = 'block';
    const r = el.getBoundingClientRect(); tipEl.style.left = (r.left + r.width / 2) + 'px'; tipEl.style.top = r.top + 'px';
  });
  document.addEventListener('mouseout', (e) => { if (tipEl && e.target.closest('[data-tip]')) tipEl.style.display = 'none'; });

  // ---------------- built-in actions ----------------
  App.action('lang', () => App.setLang(App.lang === 'ar' ? 'en' : 'ar'));
  App.action('reset-demo', () => UI.confirm({ title: tt('إعادة ضبط بيانات العرض؟', 'Reset demo data?'), body: tt('كل التعديلات اللي عملتها أثناء العرض هتتمسح وترجع البيانات الأصلية.', 'All changes made during the demo will be cleared and the original data restored.'), ok: tt('إعادة الضبط', 'Reset'), danger: true, onOk: () => { App.reset(); UI.toast(tt('تمت إعادة ضبط البيانات', 'Demo data reset'), 'success'); App.go('#/demo'); App.rerender(); } }));
  App.action('close-modal', () => UI.closeModal());
  App.action('toggle-sidebar', () => document.body.classList.toggle('sb-open'));
  App.action('toast', (el) => UI.toast(el.dataset.msg || tt('تم', 'Done'), el.dataset.type || 'info'));
  App.action('go', (el) => App.go(el.dataset.href));
  App.action('back', () => history.back());
  App.action('copy', (el) => { navigator.clipboard && navigator.clipboard.writeText(el.dataset.text || ''); UI.toast(tt('تم النسخ', 'Copied'), 'success'); });
  App.action('dd', (el) => UI.toggleDropdown(el));
  App.action('switch-student', (el) => { App.state.session.studentId = el.dataset.id; App.save(); UI.toast(tt('تم تبديل الطالب: ', 'Switched student: ') + L(DB.student(el.dataset.id).name), 'success'); App.rerender(); });
  App.action('set-place', (el) => { App.state.session.placeFilter = el.dataset.place || el.value; App.save(); App.rerender(); });
  App.change('set-place', (el) => { App.state.session.placeFilter = el.value; App.save(); App.rerender(); });
  App.action('mark-all-read', () => { App.state.notifications.forEach(n => n.read = true); App.save(); UI.toast(tt('كل الإشعارات اتعلمت كمقروءة', 'All notifications marked as read'), 'success'); App.rerender(); });
  App.action('open-notif', (el) => { const n = App.state.notifications.find(x => x.id === el.dataset.id); if (n) { n.read = true; App.save(); } UI.closeDropdowns(); App.go(el.dataset.href); });
  App.action('export', (el) => { UI.toast(tt('جاري تجهيز الملف…', 'Preparing file…'), 'info'); setTimeout(() => UI.toast(tt('الملف جاهز (تصوّر — لا يتم تنزيل ملف فعلي)', 'File ready (prototype — no real download)'), 'success'), 1100); });

  // shared dictionary
  I18N.add({
    ar: { 'common.system': 'النظام', 'common.student': 'الطالب', 'common.save': 'حفظ', 'common.cancel': 'إلغاء', 'common.search': 'بحث…', 'common.all': 'الكل', 'common.view': 'عرض', 'common.edit': 'تعديل', 'common.delete': 'حذف', 'common.back': 'رجوع', 'common.next': 'التالي', 'common.prev': 'السابق', 'common.close': 'إغلاق', 'common.confirm': 'تأكيد', 'common.actions': 'إجراءات', 'common.status': 'الحالة', 'common.date': 'التاريخ', 'common.amount': 'المبلغ', 'common.noResults': 'مفيش نتائج', 'common.noResultsText': 'جرّب تغيّر البحث أو الفلاتر.' },
    en: { 'common.system': 'System', 'common.student': 'Student', 'common.save': 'Save', 'common.cancel': 'Cancel', 'common.search': 'Search…', 'common.all': 'All', 'common.view': 'View', 'common.edit': 'Edit', 'common.delete': 'Delete', 'common.back': 'Back', 'common.next': 'Next', 'common.prev': 'Previous', 'common.close': 'Close', 'common.confirm': 'Confirm', 'common.actions': 'Actions', 'common.status': 'Status', 'common.date': 'Date', 'common.amount': 'Amount', 'common.noResults': 'No results', 'common.noResultsText': 'Try changing the search or filters.' },
  });

  // ---------------- boot ----------------
  App.boot = () => {
    App.load(); App.applyLang();
    window.addEventListener('hashchange', () => { UI.closeModal(); UI.closeDropdowns(); App.render(); });
    App.render();
  };
})();
