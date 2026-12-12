/* =========================================================
   Fasl prototype — Center owner dashboard (Al-Nour, c1)
   prefix: ct-
   The center only sees groups, students and money that happen INSIDE it.
   ========================================================= */
(function () {
  const esc = (s) => App.esc(s);
  const ic = (n, cls) => UI.icon(n, cls);

  // ---- extra mock data: other teachers' figures are not modelled record-by-record,
  //      so these clearly-labelled totals stand in for them (center views only).
  MOCK.centerExt = {
    monthLabel: '2026-12',
    teachers: {
      t2: { monthCollected: 38400, todayCollected: 1950, live: { g5: 29 }, codes: { batches: 1, total: 40, sold: 31, used: 29 } },
      t3: { monthCollected: 0, todayCollected: 0, live: {}, codes: null },
    },
    codesSoldNotRedeemed: { 'B-12': 6, 'B-10': 0 },
  };
  const EXT = MOCK.centerExt;

  UI.css('center-css', `
  .ctm{min-height:0!important;overflow:hidden;font-size:11px;line-height:1.35;background:var(--s-bg);text-align:start}
  .ctm-h{display:flex;align-items:center;gap:6px;padding:6px 8px;background:var(--s-header-bg);border-bottom:1px solid var(--s-border);color:var(--s-header-text)}
  .ctm[data-theme=formal] .ctm-h{background:var(--brand);color:#fff;border:0}
  .ctm-mk{width:20px;height:20px;border-radius:calc(var(--s-radius)/2.6);background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:800;font-size:10px;flex:none}
  .ctm[data-theme=formal] .ctm-mk{background:#fff;color:var(--brand)}
  .ctm-h b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:var(--s-head-font)}
  .ctm-hero{margin:7px;padding:12px;background:var(--s-hero);color:var(--s-hero-text);border-radius:var(--s-radius);font-weight:800;font-size:13px;font-family:var(--s-head-font)}
  .ctm[data-theme=formal] .ctm-hero{margin:0;border-radius:0;border-bottom:3px solid var(--brand-2)}
  .ctm[data-theme=vivid] .ctm-hero{text-align:center}
  .ctm[data-theme=dark] .ctm-hero{color:var(--s-text);border:1px solid var(--s-border)}
  .ctm-hero small{display:block;font-weight:500;opacity:.85;font-size:10.5px;margin-top:2px}
  .ctm-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:0 7px 8px}
  .ctm-cards span{height:30px;border-radius:calc(var(--s-radius)*.55);background:var(--s-surface);border:1px solid var(--s-border);box-shadow:var(--s-shadow);position:relative;overflow:hidden}
  .ctm-cards span::before{content:"";position:absolute;inset:0 0 55% 0;background:linear-gradient(135deg,var(--brand),var(--brand-2));opacity:.85}
  .ctm.lg{font-size:13px}.ctm.lg .ctm-hero{padding:22px 18px;font-size:20px}.ctm.lg .ctm-cards span{height:58px}.ctm.lg .ctm-mk{width:28px;height:28px;font-size:13px}.ctm.lg .ctm-h{padding:10px 12px}
  .ct-tcard{overflow:hidden;display:flex;flex-direction:column}
  .ct-tband{height:74px;position:relative}
  .ct-tlogo{position:absolute;bottom:-22px;inset-inline-start:18px;width:52px;height:52px;display:grid;place-items:center;color:#fff;font-weight:800;font-size:22px;border:3px solid var(--surface);box-shadow:var(--shadow)}
  .ct-tcard .body{padding:30px 18px 16px;flex:1}
  .ct-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}
  .ct-kpis div{background:var(--surface-2);border:1px solid var(--border);border-radius:10px;padding:8px 10px}
  .ct-kpis b{display:block;font-size:17px}
  .ct-kpis small{color:var(--muted);font-size:11.5px}
  .ct-chip{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;white-space:nowrap}
  .ct-chip i{width:10px;height:10px;border-radius:3px;display:inline-block;flex:none}
  .ct-room{display:grid;grid-template-columns:170px 1fr;gap:16px;padding:16px 20px;border-bottom:1px solid var(--border);align-items:center}
  .ct-room:last-child{border-bottom:0}
  .ct-room-name b{display:block}
  .ct-ses{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);border-inline-start:4px solid;flex-wrap:wrap}
  .ct-ses+.ct-ses{margin-top:8px}
  .ct-ses .grow b{display:block}
  .ct-free{display:flex;align-items:center;gap:8px;color:var(--muted);padding:10px 12px;border:1.5px dashed var(--border-2);border-radius:12px}
  .ct-free svg{width:18px;height:18px}
  .ct-livedot{width:8px;height:8px;border-radius:50%;background:var(--danger);display:inline-block;box-shadow:0 0 0 4px var(--danger-bg);animation:ctp 1.4s infinite}
  @keyframes ctp{50%{box-shadow:0 0 0 7px transparent}}
  .ct-grid-wrap{overflow-x:auto;border-radius:14px;border:1px solid var(--border);background:var(--surface)}
  .ct-grid{display:grid;grid-template-columns:120px repeat(7,minmax(118px,1fr));min-width:960px}
  .ct-grid .h{padding:10px;font-weight:700;font-size:13px;text-align:center;background:var(--surface-2);border-bottom:1px solid var(--border);border-inline-start:1px solid var(--border)}
  .ct-grid .h small{display:block;font-weight:500;color:var(--muted);font-size:11.5px}
  .ct-grid .h.today{background:var(--primary-50);color:var(--primary)}
  .ct-grid .rn{padding:12px;border-bottom:1px solid var(--border);background:var(--surface-2);font-size:13px}
  .ct-grid .rn b{display:block}
  .ct-grid .c{border-inline-start:1px solid var(--border);border-bottom:1px solid var(--border);padding:6px;min-height:92px}
  .ct-grid .c.today{background:#FAFBFF}
  .ct-grid .rlast{border-bottom:0}
  .ct-ev{display:block;width:100%;text-align:start;font:inherit;border:0;border-inline-start:3px solid;border-radius:8px;padding:6px 8px;font-size:12px;line-height:1.35;color:var(--text);margin-bottom:5px;cursor:pointer}
  .ct-ev b{display:block;font-size:12.5px}
  .ct-ev:hover{filter:brightness(.97)}
  .ct-ev.conflict{outline:2px dashed var(--danger);outline-offset:1px}
  .ct-ev.booking{background-image:repeating-linear-gradient(135deg,transparent 0 6px,rgba(15,23,42,.04) 6px 12px)}
  .ct-perm{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}
  .ct-perm label{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;font-size:13.5px;cursor:pointer;background:var(--surface)}
  .ct-banner{border-radius:18px;padding:22px;color:#fff;display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px}
  .ct-banner h1{color:#fff;font-size:24px}
  .ct-banner .ct-tlogo{position:static;border-color:rgba(255,255,255,.4)}
  .ct-banner .btn-outline{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.3)}
  .ct-site-teachers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:10px;background:var(--s-bg,#f6f7fb)}
  .ct-site-teachers>div{border-radius:10px;overflow:hidden;border:1px solid var(--border);background:#fff}
  .ct-site-teachers .cap{font-size:11px;padding:4px 6px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  @media (max-width:760px){.ct-room{grid-template-columns:1fr;gap:8px}.ct-site-teachers{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `);

  // ---------------------------------------------------------------- helpers
  const CID = 'c1';
  const NOW = '16:30'; // demo "now" for live/busy room states (today is fixed 2026-12-12)
  const DAYS = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
  const WEEK_START = '2026-12-12';
  const MONTH_FROM = '2026-12-01';
  const C = () => DB.center(CID);
  const today = () => App.state.today;
  const addDays = (iso, d) => { const x = new Date(iso + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + d); return x.toISOString().slice(0, 10); };
  const dayDate = (day) => addDays(WEEK_START, DAYS.indexOf(day));
  const dayName = (day, long) => App.weekday(dayDate(day), long);
  const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
  const endOf = (time, dur) => { const m = toMin(time) + dur; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const span = (time, dur) => `${App.time(time)} – ${App.time(endOf(time, dur))}`;
  const overlap = (a, b) => toMin(a.time) < toMin(b.time) + b.dur && toMin(b.time) < toMin(a.time) + a.dur;
  const room = (rid) => C().rooms.find(r => r.id === rid);
  const roomName = (rid) => room(rid) ? L(room(rid).name) : '—';
  const links = () => C().links;
  const activeLinks = () => links().filter(l => l.status === 'active');
  const pendingLinks = () => links().filter(l => l.status === 'pending');
  const link = (tid) => links().find(l => l.teacherId === tid);
  const cGroups = (tid) => App.state.groups.filter(g => g.place === CID && (!tid || g.teacherId === tid));
  const gCount = (g) => g.extStudents != null ? g.extStudents : DB.groupStudents(g.id).length;
  const studentsIn = (tid) => { const gs = cGroups(tid); if (gs.some(g => g.extStudents == null)) { const set = new Set(); gs.filter(g => g.extStudents == null).forEach(g => DB.groupStudents(g.id).forEach(s => set.add(s.id))); return set.size + gs.filter(g => g.extStudents != null).reduce((a, g) => a + g.extStudents, 0); } return gs.reduce((a, g) => a + gCount(g), 0); };
  const tColor = (tid) => { const t = DB.teacher(tid); return t ? t.theme.primary : '#64748B'; };
  const radiusFor = (preset) => ({ formal: '8px', modern: '14px', vivid: '50%', dark: '14px' }[preset] || '12px');
  const tLogo = (t, size = 52, inline = false) => `<span class="ct-tlogo" style="${inline ? 'position:static;border-width:0;' : ''}background:${t.theme.primary};border-radius:${radiusFor(t.theme.preset)};width:${size}px;height:${size}px;font-size:${Math.round(size * .42)}px;${t.theme.preset === 'dark' ? `box-shadow:0 0 0 2px ${t.theme.secondary}` : ''}">${esc(t.initials)}</span>`;
  const tChip = (tid) => { const t = DB.teacher(tid); return `<span class="ct-chip"><i style="background:${tColor(tid)}"></i>${t ? esc(L(t.short)) : ''}</span>`; };
  const presetName = (p) => ({ formal: tt('رسمي', 'Formal'), modern: tt('عصري', 'Modern'), vivid: tt('حيوي', 'Vivid'), dark: tt('داكن', 'Dark') }[p] || p);
  const dealText = (l) => l.deal.type === 'percent' ? tt(`${l.deal.value}% من التحصيل للسنتر`, `${l.deal.value}% of collections to the center`) : l.deal.type === 'perStudent' ? tt(`${App.money(l.deal.value)} لكل طالب في الحصة`, `${App.money(l.deal.value)} per student per session`) : tt(`إيجار ${App.money(l.deal.value)} للحصة`, `Rent ${App.money(l.deal.value)} per session`);
  const dealShort = (l) => l.deal.type === 'percent' ? `${l.deal.value}%` : l.deal.type === 'perStudent' ? tt(`${App.num(l.deal.value)}/طالب`, `${App.num(l.deal.value)}/student`) : tt(`إيجار ${App.num(l.deal.value)}`, `Rent ${App.num(l.deal.value)}`);
  const collectorText = (l) => l.collector === 'center' ? tt('السنتر بيحصّل', 'Center collects') : tt('المدرس بيحصّل', 'Teacher collects');
  const mockNote = (tid) => tid === 't1' ? '' : `<span class="tag" title="${tt('بيانات تجريبية للعرض', 'Demo figures')}" style="margin-inline-start:6px">${tt('تقديري', 'demo')}</span>`;
  const extOf = (tid) => (EXT.teachers[tid] || {});
  const ctx2 = () => { App.state.ctSettle = App.state.ctSettle || { t1: 'unsettled', t2: 'unsettled', t3: 'settled' }; App.state.ctInvites = App.state.ctInvites || []; App.state.ctBookings = App.state.ctBookings || []; App.state.ctCodeReq = App.state.ctCodeReq || []; return App.state; };
  const visNote = (text) => `<div class="row gap-6 small muted mt-8">${ic('shield', '').replace('<svg', '<svg style="width:15px;height:15px;flex:none"')}<span>${text}</span></div>`;

  // ---- money per teacher for the month (only what happens at THIS center)
  const t1MonthTx = () => DB.tx({ place: CID }).filter(t => t.date >= MONTH_FROM && t.date.slice(0, 10) <= today());
  const monthSessions = (tid) => DB.sessions({ teacherId: tid, place: CID, from: MONTH_FROM, to: today() }).filter(s => s.status === 'completed');
  const settle = (tid) => {
    const l = link(tid); if (!l) return null;
    let collected, share;
    if (tid === 't1') { const list = t1MonthTx(); collected = DB.sumPaid(list) - DB.sumRefunded(list); share = DB.centerShare(CID, tid, list); }
    else {
      collected = extOf(tid).monthCollected || 0;
      if (l.deal.type === 'percent') share = Math.round(collected * l.deal.value / 100);
      else if (l.deal.type === 'rent') share = monthSessions(tid).length * l.deal.value;
      else share = monthSessions(tid).length * cGroups(tid).reduce((a, g) => a + gCount(g), 0) * l.deal.value;
    }
    const toTeacher = l.collector === 'center';
    return { link: l, collected, share, due: toTeacher ? collected - share : share, toTeacher, sessions: monthSessions(tid).length, status: ctx2().ctSettle[tid] || 'unsettled' };
  };

  // ---- today
  const todays = () => DB.sessions({ place: CID, from: today(), to: today() }).sort((a, b) => a.time.localeCompare(b.time));
  const sesState = (s) => s.status === 'cancelled' ? 'cancelled' : toMin(NOW) < toMin(s.time) ? 'upcoming' : toMin(NOW) < toMin(s.time) + s.dur ? 'live' : 'completed';
  const liveCount = (s) => { const g = DB.group(s.groupId); if (g.extStudents == null) return Object.values(s.attendance).filter(v => v === 'present' || v === 'late').length; return sesState(s) === 'upcoming' ? 0 : ((extOf(g.teacherId).live || {})[g.id] || 0); };
  const collectedToday = () => { const t1 = DB.sumPaid(DB.tx({ place: CID }).filter(t => t.date.startsWith(today()))); const rows = [{ tid: 't1', v: t1 }].concat(activeLinks().filter(l => l.teacherId !== 't1' && l.collector === 'center').map(l => ({ tid: l.teacherId, v: extOf(l.teacherId).todayCollected || 0 }))); return { total: rows.reduce((a, r) => a + r.v, 0), rows }; };

  // ---- schedule events (groups' weekly slots at this center + center-made bookings)
  const events = () => {
    const ev = [];
    cGroups().filter(g => g.roomId).forEach(g => g.slots.forEach((s, i) => ev.push({ id: g.id + '-' + i, kind: 'group', groupId: g.id, teacherId: g.teacherId, roomId: g.roomId, day: s.day, time: s.time, dur: s.dur, label: L(g.name), count: gCount(g) })));
    ctx2().ctBookings.forEach(b => ev.push(Object.assign({ kind: 'booking' }, b)));
    ev.forEach(a => { a.conflicts = ev.filter(b => b !== a && b.roomId === a.roomId && b.day === a.day && overlap(a, b)).map(b => b.id); });
    return ev;
  };
  const conflictPairs = (ev) => { const seen = new Set(), out = []; ev.forEach(a => a.conflicts.forEach(bid => { const k = [a.id, bid].sort().join('|'); if (!seen.has(k)) { seen.add(k); out.push([a, ev.find(e => e.id === bid)]); } })); return out; };
  const freeRooms = (day, time, dur, need, ignoreIds = []) => { const ev = events().filter(e => !ignoreIds.includes(e.id)); return C().rooms.filter(r => r.cap >= need && !ev.some(e => e.roomId === r.id && e.day === day && overlap(e, { time, dur }))); };
  // which side of a conflict to move: a one-off booking first, else the group with fewer weekly slots
  const pickMove = (a, b) => { if (a.kind === 'booking') return a; if (b.kind === 'booking') return b; return DB.group(b.groupId).slots.length <= DB.group(a.groupId).slots.length ? b : a; };
  const evLabel = (e) => e.kind === 'group' ? L(DB.group(e.groupId).name) : esc(e.label);

  // ================================================================ DASHBOARD
  App.route('/c/dashboard', () => {
    const c = C(); const st = ctx2();
    const ses = todays();
    const live = ses.filter(s => sesState(s) === 'live');
    const expectedLive = live.reduce((a, s) => a + gCount(DB.group(s.groupId)), 0);
    const checkedLive = live.reduce((a, s) => a + liveCount(s), 0);
    const ct = collectedToday();
    const busyNow = c.rooms.filter(r => live.some(s => s.roomId === r.id));
    const month = activeLinks().map(l => ({ l, s: settle(l.teacherId) }));
    const monthTotal = month.reduce((a, x) => a + x.s.collected, 0);
    const conflicts = conflictPairs(events());
    const shift = App.state.shifts.filter(s => s.place === CID && s.status === 'submitted');
    const alerts = [];
    pendingLinks().forEach(l => { const t = DB.teacher(l.teacherId); alerts.push(UI.alert('info', tt(`دعوة ${L(t.short)} لسه مستنية الرد`, `${L(t.short)}’s invite is still pending`), `<span class="small">${tt(`اتبعتت ${App.ago(l.since)} · ${L(t.subject)} · الاتفاق المقترح: ${dealText(l)}`, `Sent ${App.ago(l.since)} · ${L(t.subject)} · proposed deal: ${dealText(l)}`)}</span>`, `<button class="btn btn-sm btn-outline" data-action="ct-resend" data-id="${l.teacherId}">${ic('send')}${tt('إعادة إرسال', 'Resend')}</button><button class="btn btn-sm btn-ghost" data-action="ct-cancel-link" data-id="${l.teacherId}">${tt('إلغاء', 'Cancel')}</button>`)); });
    shift.forEach(s => alerts.push(UI.alert('warning', tt(`وردية ${DB.actorName(s.staffId)} مستنية تأكيد الاستلام`, `${DB.actorName(s.staffId)}’s shift awaits confirmation`), `<span class="small">${App.date(s.date)} · ${tt(`${s.count} عمليات`, `${s.count} transactions`)} · <b class="num">${App.money(s.cash)}</b> ${tt('نقدي', 'cash')}</span>`, `<button class="btn btn-sm btn-primary" data-action="ct-shift-confirm" data-id="${s.id}">${ic('check')}${tt('تأكيد الاستلام', 'Confirm receipt')}</button><a class="btn btn-sm btn-ghost" href="#/c/staff">${tt('التفاصيل', 'Details')}</a>`)));
    if (conflicts.length) alerts.push(UI.alert('danger', tt(`${conflicts.length} تعارض في جدول القاعات`, `${conflicts.length} room conflict(s) in the schedule`), `<span class="small">${conflicts.map(([a, b]) => `${roomName(a.roomId)} · ${dayName(a.day, true)} ${App.time(a.time)}: ${esc(evLabel(a))} ↔ ${esc(evLabel(b))}`).join('<br>')}</span>`, `<a class="btn btn-sm btn-danger-soft" href="#/c/schedule">${tt('حل التعارض', 'Resolve')}</a>`));

    const roomRow = (r) => {
      const rs = ses.filter(s => s.roomId === r.id);
      const busy = busyNow.includes(r);
      return `<div class="ct-room"><div class="ct-room-name"><b>${esc(L(r.name))}</b><span class="small muted">${tt(`سعة ${r.cap} طالب`, `${r.cap} seats`)}</span><div class="mt-4">${busy ? `<span class="badge b-danger">${tt('مشغولة الآن', 'Busy now')}</span>` : `<span class="badge b-success">${tt('فاضية الآن', 'Free now')}</span>`}</div></div>
        <div>${rs.length ? rs.map(s => { const g = DB.group(s.groupId); const stt = sesState(s); const cnt = gCount(g); const lc = liveCount(s); return `<div class="ct-ses" style="border-inline-start-color:${tColor(s.teacherId)}">
          <div class="grow"><b>${esc(L(g.name))}</b><span class="small muted">${span(s.time, s.dur)} · ${tChip(s.teacherId)}</span></div>
          <div class="text-end"><div class="num" style="font-weight:700">${stt === 'upcoming' ? cnt : `${lc} / ${cnt}`}</div><div class="small muted">${stt === 'upcoming' ? tt('طالب متوقع', 'expected') : tt('حاضر', 'checked in')}</div></div>
          ${stt === 'live' ? `<span class="badge b-danger no-dot"><span class="ct-livedot"></span>${UI.statusLabel('live')}</span>` : UI.badge(stt === 'upcoming' ? 'upcoming' : stt)}
          </div>`; }).join('') : `<div class="ct-free">${ic('door')}${tt('مفيش حصص في القاعة دي النهارده — متاحة للحجز', 'No sessions in this room today — available to book')}<a class="btn btn-sm btn-ghost" style="margin-inline-start:auto" href="#/c/schedule">${tt('احجز', 'Book')}</a></div>`}</div></div>`;
    };

    return {
      title: tt('لوحة السنتر', 'Center dashboard'),
      html: `${UI.pageHead({ title: tt(`صباح الخير، ${L(c.owner)} 👋`, `Good morning, ${L(c.owner)} 👋`), sub: `${App.weekday(today(), true)} ${App.date(today())} · ${tt(`الوقت الآن ${App.time(NOW)} (وقت العرض)`, `Now ${App.time(NOW)} (demo time)`)}`, actions: `<button class="btn btn-outline" data-action="ct-invite">${ic('user-plus')}${tt('دعوة مدرس', 'Invite teacher')}</button><a class="btn btn-primary" href="#/c/schedule">${ic('calendar')}${tt('جدول القاعات', 'Rooms schedule')}</a>` })}
        ${alerts.length ? `<div class="col mb-24">${alerts.join('')}</div>` : ''}
        <div class="grid-4 mb-24">
          ${UI.stat({ label: tt('حصص النهارده', 'Sessions today'), value: App.num(ses.length), sub: tt(`${live.length} جارية الآن`, `${live.length} live now`), icon: 'calendar', href: '#/c/attendance' })}
          ${UI.stat({ label: tt('الحضور الآن', 'Checked in now'), value: `${App.num(checkedLive)} <small class="muted" style="font-size:14px">/ ${App.num(expectedLive)}</small>`, sub: expectedLive ? tt(`${Math.round(checkedLive / expectedLive * 100)}% من المتوقع`, `${Math.round(checkedLive / expectedLive * 100)}% of expected`) : '', icon: 'check-square', tone: 'teal', href: '#/c/attendance' })}
          ${UI.stat({ label: tt('اتحصّل النهارده', 'Collected today'), value: App.money(ct.total), sub: tt('داخل السنتر فقط', 'Inside the center only'), icon: 'cash', tone: 'success', href: '#/c/settlement' })}
          ${UI.stat({ label: tt('قاعات فاضية الآن', 'Rooms free now'), value: `${c.rooms.length - busyNow.length} <small class="muted" style="font-size:14px">/ ${c.rooms.length}</small>`, sub: busyNow.length ? tt(`مشغول: ${busyNow.map(r => L(r.name)).join('، ')}`, `Busy: ${busyNow.map(r => L(r.name)).join(', ')}`) : '', icon: 'door', tone: 'warning', href: '#/c/schedule' })}
        </div>
        <div class="split">
          <div class="card"><div class="card-head"><div><h3>${tt('حصص النهارده حسب القاعة', 'Today’s sessions by room')}</h3><span class="small muted">${tt('كل مدرس بلونه', 'Each teacher in their color')}</span></div><a class="btn btn-sm btn-ghost" href="#/c/attendance">${tt('الحضور', 'Attendance')}</a></div>${c.rooms.map(roomRow).join('')}</div>
          <div class="col gap-16">
            <div class="card"><div class="card-head"><h3>${tt('تحصيل النهارده', 'Collected today')}</h3><b class="num">${App.money(ct.total)}</b></div><div class="card-body">${ct.total ? UI.hbars(ct.rows.map(r => ({ label: `${esc(L(DB.teacher(r.tid).short))}`, value: r.v, display: App.money(r.v), color: tColor(r.tid) }))) : UI.empty({ icon: 'cash', title: tt('لسه مفيش تحصيل النهارده', 'Nothing collected yet today'), text: tt('أول ما الموظفين يسجلوا دفعات هتظهر هنا.', 'Payments recorded by staff will appear here.') })}${visNote(tt('أرقام المدرسين التانيين تقديرية للعرض.', 'Other teachers’ figures are demo estimates.'))}</div></div>
            <div class="card"><div class="card-head"><h3>${tt('نظرة على السنتر', 'Center at a glance')}</h3><span class="small muted">${UI.monthLabel(EXT.monthLabel)} 2026</span></div>
              <ul class="list">
                <li><span class="li-ic">${ic('graduation')}</span><span class="grow">${tt('مدرسين نشطين', 'Active teachers')}</span><b class="num">${activeLinks().length}</b>${pendingLinks().length + st.ctInvites.length ? `<span class="badge b-info">+${pendingLinks().length + st.ctInvites.length} ${tt('دعوة', 'invited')}</span>` : ''}</li>
                <li><span class="li-ic">${ic('layers')}</span><span class="grow">${tt('مجموعات في السنتر', 'Groups in the center')}</span><b class="num">${cGroups().length}</b></li>
                <li><span class="li-ic">${ic('users')}</span><span class="grow">${tt('طلاب في السنتر', 'Students in the center')}</span><b class="num">${App.num(activeLinks().reduce((a, l) => a + studentsIn(l.teacherId), 0))}</b></li>
                <li><span class="li-ic">${ic('wallet')}</span><span class="grow">${tt('تحصيل الشهر', 'Collected this month')}</span><b class="num">${App.money(monthTotal)}</b></li>
              </ul>
              <div class="card-foot">${visNote(tt('السنتر بيشوف بس المجموعات والطلاب والتحصيل اللي جوّاه — مش كورسات المدرسين الأونلاين.', 'The center only sees groups, students and payments inside it — not teachers’ online courses.'))}</div></div>
          </div>
        </div>`,
    };
  }, { layout: 'center', nav: 'c-dashboard' });

  // ---- shared actions: invites, links, shifts
  const inviteModal = () => UI.modal({
    title: tt('دعوة مدرس للسنتر', 'Invite a teacher to the center'),
    body: `<form data-submit="ct-invite" id="ct-inv-form" novalidate>
      <div class="field" id="ct-inv-phone"><label>${tt('رقم موبايل المدرس', 'Teacher’s mobile')}</label><input class="input" name="phone" inputmode="tel" placeholder="01xxxxxxxxx" style="direction:ltr;text-align:start"><span class="err"></span><span class="hint">${tt('هيوصله طلب ربط على فَصْل وواتساب.', 'They’ll receive a link request on Fasl and WhatsApp.')}</span></div>
      <div class="form-grid"><div class="field"><label>${tt('نوع الاتفاق', 'Deal type')}</label><select class="select" name="deal"><option value="percent">${tt('نسبة من التحصيل', 'Percentage of collections')}</option><option value="perStudent">${tt('مبلغ لكل طالب', 'Amount per student')}</option><option value="rent">${tt('إيجار للحصة', 'Rent per session')}</option></select></div>
      <div class="field"><label>${tt('القيمة', 'Value')}</label><input class="input" name="value" type="number" min="1" value="20"></div></div>
      <div class="alert alert-neutral">${ic('palette')}<div class="small">${tt('المدرس هيحتفظ بثيمه وهويته في صفحته على موقع السنتر.', 'The teacher keeps their own theme and identity on their page in the center site.')}</div></div>
    </form>`,
    foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="ct-invite-send">${ic('send')}${tt('إرسال الدعوة', 'Send invite')}</button>`,
  });
  App.action('ct-invite', inviteModal);
  App.action('ct-invite-send', () => { const f = document.getElementById('ct-inv-form'); if (f) f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); });
  App.submit('ct-invite', (d, form) => {
    const p = String(d.phone || '').replace(/[\s-]/g, ''); const fld = form.querySelector('#ct-inv-phone');
    let err = '';
    if (!/^01[0125]\d{8}$/.test(p)) err = tt('اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01)', 'Enter a valid Egyptian mobile (11 digits starting with 01)');
    else { const tch = App.state.teachers.find(x => x.phone === p); const l = tch && link(tch.id); if ((l && l.status !== 'cancelled') || ctx2().ctInvites.some(i => i.phone === p)) err = tt('المدرس ده مربوط أو مدعو بالفعل', 'This teacher is already linked or invited'); }
    if (err) { fld.classList.add('invalid'); fld.querySelector('.err').textContent = err; return; }
    const btn = document.querySelector('[data-action="ct-invite-send"]'); if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spinner" style="width:16px;height:16px;border-width:2px;border-color:rgba(255,255,255,.4);border-top-color:#fff"></span>${tt('جاري الإرسال…', 'Sending…')}`; }
    setTimeout(() => {
      const tch = App.state.teachers.find(x => x.phone === p);
      const l = tch && link(tch.id);
      if (l) { l.status = 'pending'; l.since = today(); } else ctx2().ctInvites.push({ id: DB.uid('INV'), phone: p, at: today(), deal: { type: d.deal, value: +d.value || 0 }, name: tch ? tch.name : null });
      App.save(); UI.closeModal(); App.rerender(); UI.toast(tt('تم إرسال الدعوة (محاكاة)', 'Invite sent (simulated)'), 'success');
    }, 700);
  });
  App.action('ct-resend', () => UI.toast(tt('تم إعادة إرسال الدعوة على واتساب (محاكاة)', 'Invite re-sent on WhatsApp (simulated)'), 'success'));
  App.action('ct-cancel-link', (el) => { const l = link(el.dataset.id); const tch = DB.teacher(el.dataset.id); UI.confirm({ title: tt('إلغاء الدعوة؟', 'Cancel the invite?'), body: tt(`هيتم إلغاء دعوة ${L(tch.short)}. تقدر تبعت دعوة جديدة بعدين.`, `${L(tch.short)}’s invite will be cancelled. You can invite again later.`), ok: tt('إلغاء الدعوة', 'Cancel invite'), danger: true, onOk: () => { l.status = 'cancelled'; App.save(); App.rerender(); UI.toast(tt('تم إلغاء الدعوة', 'Invite cancelled'), 'info'); } }); });
  App.action('ct-inv-cancel', (el) => { const st = ctx2(); st.ctInvites = st.ctInvites.filter(i => i.id !== el.dataset.id); App.save(); App.rerender(); UI.toast(tt('تم إلغاء الدعوة', 'Invite cancelled'), 'info'); });
  App.action('ct-shift-confirm', (el) => {
    const s = App.state.shifts.find(x => x.id === el.dataset.id); if (!s) return;
    UI.confirm({ title: tt('تأكيد استلام الوردية؟', 'Confirm shift receipt?'), body: tt(`بتأكد إنك استلمت ${App.money(s.cash)} نقدي من ${DB.actorName(s.staffId)} عن وردية ${App.date(s.date)} (${s.count} عمليات).`, `You confirm receiving ${App.money(s.cash)} cash from ${DB.actorName(s.staffId)} for the ${App.date(s.date)} shift (${s.count} transactions).`), ok: tt('تأكيد الاستلام', 'Confirm receipt'), onOk: () => { s.status = 'confirmed'; s.confirmedBy = CID; s.confirmedAt = today() + 'T' + NOW; App.save(); App.rerender(); UI.toast(tt('تم تأكيد استلام الوردية', 'Shift receipt confirmed'), 'success'); } });
  });

  // ================================================================ TEACHERS
  App.route('/c/teachers', () => {
    const st = ctx2();
    const card = (l) => {
      const tch = DB.teacher(l.teacherId); const gs = cGroups(tch.id); const pend = l.status === 'pending';
      return `<div class="card ct-tcard"><div class="ct-tband" style="background:linear-gradient(135deg,${tch.theme.primary},${tch.theme.secondary})">${tLogo(tch)}<span class="badge no-dot" style="position:absolute;top:12px;inset-inline-end:12px;background:rgba(255,255,255,.9);color:${tch.theme.primary}">${ic('palette')}${presetName(tch.theme.preset)}</span></div>
        <div class="body"><div class="row between top"><div><h3>${esc(L(tch.name))}</h3><div class="small muted">${esc(L(tch.subject))} · ${esc(L(tch.platform))}</div></div>${UI.badge(pend ? 'invited' : 'active', pend ? tt('بانتظار القبول', 'Pending') : tt('مربوط', 'Linked'))}</div>
          ${pend ? `<div class="alert alert-info mt-12">${ic('clock')}<div class="small">${tt(`الدعوة اتبعتت ${App.ago(l.since)}. أول ما المدرس يقبل هيظهر في الجدول والتسوية.`, `Invite sent ${App.ago(l.since)}. Once accepted the teacher appears in the schedule and settlement.`)}</div></div>`
          : `<div class="ct-kpis"><div><b class="num">${gs.length}</b><small>${tt('مجموعات', 'groups')}</small></div><div><b class="num">${App.num(studentsIn(tch.id))}</b><small>${tt('طالب هنا', 'students here')}</small></div><div><b class="num">${dealShort(l)}</b><small>${tt('الاتفاق', 'deal')}</small></div></div>
          <div class="small muted mt-12">${ic('cash', '').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px"')} ${dealText(l)} · ${collectorText(l)}</div>`}</div>
        <div class="card-foot row wrap gap-6">${pend ? `<button class="btn btn-sm btn-outline" data-action="ct-resend" data-id="${tch.id}">${ic('send')}${tt('إعادة إرسال', 'Resend')}</button><button class="btn btn-sm btn-ghost" data-action="ct-cancel-link" data-id="${tch.id}">${ic('x')}${tt('إلغاء الدعوة', 'Cancel invite')}</button>`
          : `<a class="btn btn-sm btn-soft" href="#/c/teachers/${tch.id}">${tt('التفاصيل', 'Details')}</a><a class="btn btn-sm btn-ghost" href="#/center/${C().slug}/${tch.slug}">${ic('external')}${tt('صفحته على موقع السنتر', 'Page on center site')}</a>`}</div></div>`;
    };
    const shown = links().filter(l => l.status === 'active' || l.status === 'pending');
    return {
      title: tt('المدرسين', 'Teachers'),
      html: `${UI.pageHead({ title: tt('المدرسين', 'Teachers'), sub: tt('كل مدرس محتفظ بثيمه وهويته — السنتر بيدير القاعات والتحصيل بس.', 'Every teacher keeps their own theme and identity — the center manages rooms and collections only.'), actions: `<button class="btn btn-primary" data-action="ct-invite">${ic('user-plus')}${tt('دعوة مدرس', 'Invite teacher')}</button>` })}
        <div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${shown.map(card).join('')}</div>
        ${st.ctInvites.length ? `<div class="section-title"><h2>${tt('دعوات برقم الموبايل', 'Invites by phone')}</h2></div><div class="card"><ul class="list">${st.ctInvites.map(i => `<li><span class="li-ic">${ic('mail')}</span><div class="grow"><b class="ltr">${esc(i.phone)}</b><div class="small muted">${i.name ? esc(L(i.name)) + ' · ' : ''}${tt('اتبعتت', 'Sent')} ${App.ago(i.at)} · ${i.deal.type === 'percent' ? i.deal.value + '%' : App.money(i.deal.value)}</div></div>${UI.badge('invited')}<button class="btn btn-sm btn-ghost" data-action="ct-resend">${ic('send')}</button><button class="btn btn-sm btn-ghost" data-action="ct-inv-cancel" data-id="${i.id}" aria-label="cancel">${ic('x')}</button></li>`).join('')}</ul></div>` : ''}
        ${shown.length ? '' : UI.empty({ icon: 'graduation', title: tt('لسه مفيش مدرسين', 'No teachers yet'), text: tt('ادعي أول مدرس برقم موبايله.', 'Invite your first teacher by phone.'), action: `<button class="btn btn-primary" data-action="ct-invite">${tt('دعوة مدرس', 'Invite teacher')}</button>` })}
        <div class="alert alert-neutral mt-24">${ic('shield')}<div><b>${tt('حدود الرؤية', 'Visibility limits')}</b><span class="small">${tt('بتشوف مجموعات وطلاب وتحصيل كل مدرس داخل السنتر بس. كورساتهم الأونلاين وطلابهم برا السنتر مش ظاهرين ليك.', 'You see each teacher’s groups, students and collections inside the center only. Their online courses and outside students are not visible to you.')}</span></div></div>`,
    };
  }, { layout: 'center', nav: 'c-teachers' });

  App.route('/c/teachers/:id', (ctx) => {
    const tch = DB.teacher(ctx.params.id); const l = tch && link(tch.id);
    if (!tch || !l || l.status === 'cancelled') return { title: tt('غير موجود', 'Not found'), html: UI.empty({ icon: 'graduation', title: tt('المدرس ده مش مربوط بالسنتر', 'This teacher isn’t linked to the center'), text: tt('ممكن يكون الربط اتلغى أو الرابط غلط.', 'The link may have been cancelled or the URL is wrong.'), action: `<a class="btn btn-primary" href="#/c/teachers">${tt('كل المدرسين', 'All teachers')}</a>` }) };
    const crumbs = [{ label: tt('المدرسين', 'Teachers'), href: '#/c/teachers' }, { label: L(tch.short) }];
    const banner = `<div class="ct-banner" style="background:linear-gradient(135deg,${tch.theme.primary},${tch.theme.secondary})">${tLogo(tch, 60)}<div class="grow"><h1>${esc(L(tch.name))}</h1><div style="opacity:.9">${esc(L(tch.subject))} · ${esc(L(tch.platform))} · ${tt('ثيم', 'Theme')} ${presetName(tch.theme.preset)}</div></div><a class="btn btn-outline" href="#/center/${C().slug}/${tch.slug}">${ic('external')}${tt('صفحته على موقع السنتر', 'Page on center site')}</a></div>`;
    if (l.status === 'pending') return { title: L(tch.short), html: `${UI.pageHead({ title: L(tch.short), crumbs })}${banner}${UI.alert('info', tt('الدعوة لسه مستنية القبول', 'Invite awaiting acceptance'), `<span class="small">${tt('الاتفاق المقترح:', 'Proposed deal:')} ${dealText(l)}</span>`, `<button class="btn btn-sm btn-outline" data-action="ct-resend">${tt('إعادة إرسال', 'Resend')}</button><button class="btn btn-sm btn-ghost" data-action="ct-cancel-link" data-id="${tch.id}">${tt('إلغاء', 'Cancel')}</button>`)}` };
    const gs = cGroups(tch.id); const s = settle(tch.id);
    const slots = gs.flatMap(g => g.slots.map(sl => ({ g, sl }))).sort((a, b) => DAYS.indexOf(a.sl.day) - DAYS.indexOf(b.sl.day) || a.sl.time.localeCompare(b.sl.time));
    const ev = events();
    return {
      title: L(tch.short),
      html: `${UI.pageHead({ title: L(tch.short), crumbs })}${banner}
        <div class="grid-4 mb-24">
          ${UI.stat({ label: tt('مجموعات هنا', 'Groups here'), value: gs.length, icon: 'layers' })}
          ${UI.stat({ label: tt('طلاب في السنتر', 'Students in center'), value: App.num(studentsIn(tch.id)), icon: 'users', tone: 'teal' })}
          ${UI.stat({ label: tt('حصص الشهر', 'Sessions this month'), value: s.sessions, icon: 'calendar', tone: 'warning' })}
          ${UI.stat({ label: s.toTeacher ? tt('مستحق للمدرس', 'Due to teacher') : tt('مستحق للسنتر', 'Due to center'), value: App.money(s.due), sub: UI.statusLabel(s.status), icon: 'cash', tone: 'success' })}
        </div>
        <div class="split">
          <div class="col gap-16">
            <div class="card"><div class="card-head"><h3>${tt('المجموعات في السنتر', 'Groups at this center')}</h3></div>${UI.table({ cols: [
              { label: tt('المجموعة', 'Group'), main: true, render: g => `<b>${esc(L(g.name))}</b>` },
              { label: tt('القاعة', 'Room'), render: g => roomName(g.roomId) },
              { label: tt('المواعيد', 'Times'), render: g => g.slots.map(sl => `${dayName(sl.day)} ${App.time(sl.time)}`).join(' · ') },
              { label: tt('الطلاب', 'Students'), render: g => `<span class="num">${gCount(g)} / ${g.capacity}</span>` },
              { label: tt('الحضور', 'Attendance'), render: g => g.extStudents == null && DB.groupAttendanceRate(g.id) != null ? UI.progressLine(DB.groupAttendanceRate(g.id), 'teal') : `<span class="muted small">${tt('يسجله المدرس', 'Kept by teacher')}</span>` },
              { label: '', render: g => ev.some(e => e.groupId === g.id && e.conflicts.length) ? `<a class="badge b-danger" href="#/c/schedule">${tt('تعارض', 'Conflict')}</a>` : '' },
            ], rows: gs, empty: UI.empty({ icon: 'layers', title: tt('مفيش مجموعات', 'No groups'), text: tt('المدرس لسه معندوش مجموعات في السنتر.', 'This teacher has no groups at the center yet.') }) })}</div>
            <div class="card"><div class="card-head"><h3>${tt('الجدول الأسبوعي', 'Weekly schedule')}</h3><a class="btn btn-sm btn-ghost" href="#/c/schedule">${tt('جدول القاعات', 'Rooms schedule')}</a></div>
              <ul class="list">${slots.map(x => `<li><span class="li-ic" style="background:${tch.theme.primary}1A;color:${tch.theme.primary}">${ic('clock')}</span><div class="grow"><b>${dayName(x.sl.day, true)} · ${span(x.sl.time, x.sl.dur)}</b><div class="small muted">${esc(L(x.g.name))} · ${roomName(x.g.roomId)}</div></div></li>`).join('') || `<li class="muted">${tt('مفيش مواعيد', 'No slots')}</li>`}</ul></div>
          </div>
          <div class="col gap-16">
            <div class="card"><div class="card-head"><h3>${tt('ملخص التسوية', 'Settlement summary')} — ${UI.monthLabel(EXT.monthLabel)}</h3>${UI.badge(s.status)}</div><div class="card-body">
              <dl class="kv"><dt>${tt('الاتفاق', 'Deal')}</dt><dd>${dealText(l)}</dd><dt>${tt('مين بيحصّل', 'Collector')}</dt><dd>${collectorText(l)}</dd>
              <dt>${tt('اتحصّل في السنتر', 'Collected at center')}</dt><dd class="num">${App.money(s.collected)}${mockNote(tch.id)}</dd><dt>${tt('نصيب السنتر', 'Center share')}</dt><dd class="num">${App.money(s.share)}</dd>
              <dt>${s.toTeacher ? tt('مستحق للمدرس', 'Due to teacher') : tt('مستحق من المدرس', 'Due from teacher')}</dt><dd class="num" style="font-weight:800">${App.money(s.due)}</dd></dl>
              ${s.status === 'unsettled' ? `<button class="btn btn-primary btn-block mt-16" data-action="ct-settle" data-id="${tch.id}">${ic('check')}${tt('تأكيد التسوية', 'Confirm settlement')}</button>` : `<div class="alert alert-success mt-16">${ic('check-circle')}<div>${tt('تمت التسوية للشهر ده', 'Settled for this month')}</div></div>`}
            </div></div>
            <div class="card card-pad"><h3 class="mb-8">${tt('التواصل', 'Contact')}</h3><dl class="kv small"><dt>${tt('موبايل', 'Mobile')}</dt><dd class="ltr">${esc(tch.phone)}</dd><dt>${tt('مربوط من', 'Linked since')}</dt><dd>${App.date(l.since)}</dd></dl>
              <div class="row wrap mt-12"><button class="btn btn-sm btn-outline" data-action="toast" data-type="info" data-msg="${tt('تم فتح محادثة واتساب (محاكاة)', 'WhatsApp chat opened (simulated)')}">${ic('whatsapp')}${tt('واتساب', 'WhatsApp')}</button><button class="btn btn-sm btn-ghost" data-action="ct-unlink" data-id="${tch.id}">${ic('link')}${tt('إنهاء الربط', 'End link')}</button></div>
              ${visNote(tt('مش هتشوف كورساته الأونلاين ولا طلابه برا السنتر.', 'You won’t see their online courses or students outside the center.'))}</div>
          </div>
        </div>`,
    };
  }, { layout: 'center', nav: 'c-teachers' });
  App.action('ct-unlink', (el) => { const tch = DB.teacher(el.dataset.id); UI.confirm({ title: tt('إنهاء الربط؟', 'End the link?'), body: tt(`إنهاء الربط مع ${L(tch.short)} محتاج موافقة الطرفين وتسوية المستحقات الأول. (في العرض مش هيتم تنفيذه)`, `Ending the link with ${L(tch.short)} requires both sides’ approval and settling dues first. (Not executed in the demo.)`), ok: tt('إرسال طلب', 'Send request'), danger: true, onOk: () => UI.toast(tt('تم إرسال طلب إنهاء الربط للمدرس (محاكاة)', 'End-link request sent to the teacher (simulated)'), 'info') }); });

  // ================================================================ SCHEDULE
  App.route('/c/schedule', () => {
    const c = C(); const ev = events(); const pairs = conflictPairs(ev);
    const teachersInGrid = [...new Set(ev.filter(e => e.teacherId).map(e => e.teacherId))];
    const cell = (r, day, last) => { const list = ev.filter(e => e.roomId === r.id && e.day === day).sort((a, b) => a.time.localeCompare(b.time)); return `<div class="c ${day === 'sat' ? 'today' : ''} ${last ? 'rlast' : ''}">${list.map(e => { const col = e.teacherId ? tColor(e.teacherId) : '#64748B'; return `<button class="ct-ev ${e.conflicts.length ? 'conflict' : ''} ${e.kind === 'booking' ? 'booking' : ''}" style="background:${col}14;border-inline-start-color:${col}" data-action="ct-ev" data-id="${e.id}"><b>${App.time(e.time)}</b>${esc(evLabel(e))}<div class="small muted">${e.teacherId ? esc(L(DB.teacher(e.teacherId).short)) : tt('حجز خارجي', 'External')}${e.count ? ` · ${e.count}` : ''}</div>${e.conflicts.length ? `<span class="small" style="color:var(--danger);font-weight:700">⚠ ${tt('تعارض', 'Conflict')}</span>` : ''}</button>`; }).join('')}</div>`; };
    return {
      title: tt('جدول القاعات', 'Rooms schedule'),
      html: `${UI.pageHead({ title: tt('جدول القاعات', 'Rooms schedule'), sub: tt(`أسبوع ${App.dateShort(WEEK_START)} – ${App.date(addDays(WEEK_START, 6))}`, `Week of ${App.dateShort(WEEK_START)} – ${App.date(addDays(WEEK_START, 6))}`), actions: `<button class="btn btn-outline" data-action="export">${ic('print')}${tt('طباعة', 'Print')}</button><button class="btn btn-primary" data-action="ct-book">${ic('plus')}${tt('حجز قاعة', 'Add booking')}</button>` })}
        ${pairs.length ? `<div class="col mb-16">${pairs.map(([a, b]) => { const move = pickMove(a, b); const fr = freeRooms(move.day, move.time, move.dur, move.count || 1, [move.id]).filter(r => r.id !== move.roomId)[0]; return UI.alert('danger', tt(`تعارض: ${roomName(a.roomId)} — ${dayName(a.day, true)} ${App.time(a.time)}`, `Conflict: ${roomName(a.roomId)} — ${dayName(a.day, true)} ${App.time(a.time)}`), `<span class="small">${esc(evLabel(a))} (${a.teacherId ? esc(L(DB.teacher(a.teacherId).short)) : ''}, ${span(a.time, a.dur)}) ↔ ${esc(evLabel(b))} (${b.teacherId ? esc(L(DB.teacher(b.teacherId).short)) : ''}, ${span(b.time, b.dur)})${fr ? `<br>${tt('اقتراح:', 'Suggestion:')} ${tt(`انقل «${evLabel(move)}» إلى ${L(fr.name)} (فاضية، سعة ${fr.cap})`, `move “${evLabel(move)}” to ${L(fr.name)} (free, ${fr.cap} seats)`)}` : ''}</span>`, fr ? `<button class="btn btn-sm btn-danger" data-action="ct-move" data-id="${move.id}" data-room="${fr.id}">${tt('نفّذ الاقتراح', 'Apply')}</button>` : `<button class="btn btn-sm btn-danger-soft" data-action="ct-ev" data-id="${a.id}">${tt('التفاصيل', 'Details')}</button>`); }).join('')}</div>` : `<div class="mb-16">${UI.alert('success', tt('مفيش تعارضات في الأسبوع ده', 'No conflicts this week'), `<span class="small">${tt('كل القاعات متوزعة من غير تداخل.', 'All rooms are allocated without overlap.')}</span>`)}</div>`}
        <div class="row wrap between mb-12"><div class="legend">${teachersInGrid.map(tid => `<span><i style="background:${tColor(tid)}"></i>${esc(L(DB.teacher(tid).short))}</span>`).join('')}<span><i style="background:#64748B"></i>${tt('حجز خارجي', 'External booking')}</span><span><i style="outline:2px dashed var(--danger);background:transparent"></i>${tt('تعارض', 'Conflict')}</span></div><span class="small muted">${tt('اضغط على أي حصة للتفاصيل', 'Click any session for details')}</span></div>
        <div class="ct-grid-wrap"><div class="ct-grid">
          <div class="h">${tt('القاعة', 'Room')}</div>${DAYS.map(d => `<div class="h ${d === 'sat' ? 'today' : ''}">${dayName(d, true)}<small>${App.dateShort(dayDate(d))}${d === 'sat' ? ' · ' + tt('النهارده', 'today') : ''}</small></div>`).join('')}
          ${c.rooms.map((r, i) => `<div class="rn ${i === c.rooms.length - 1 ? 'rlast' : ''}"><b>${esc(L(r.name))}</b><span class="muted small">${tt(`${r.cap} مقعد`, `${r.cap} seats`)}</span></div>${DAYS.map(d => cell(r, d, i === c.rooms.length - 1)).join('')}`).join('')}
        </div></div>
        ${visNote(tt('الجدول بيعرض مجموعات السنتر بس — حصص المدرسين الأونلاين أو في سناتر تانية مش ظاهرة.', 'Only this center’s groups are shown — teachers’ online or other-center sessions are hidden.'))}`,
    };
  }, { layout: 'center', nav: 'c-schedule' });

  App.action('ct-ev', (el) => {
    const e = events().find(x => x.id === el.dataset.id); if (!e) return;
    const g = e.kind === 'group' ? DB.group(e.groupId) : null; const tch = e.teacherId ? DB.teacher(e.teacherId) : null; const r = room(e.roomId);
    const confl = e.conflicts.map(id => events().find(x => x.id === id)).filter(Boolean);
    const fr = confl.length ? freeRooms(e.day, e.time, e.dur, e.count || 1, [e.id]).filter(x => x.id !== e.roomId)[0] : null;
    UI.modal({
      title: esc(evLabel(e)),
      body: `<div class="row mb-16">${tch ? tLogo(tch, 44, true) : ''}<div><b>${tch ? esc(L(tch.name)) : tt('حجز خارجي', 'External booking')}</b><div class="small muted">${tch ? esc(L(tch.subject)) : ''}</div></div></div>
        <dl class="kv"><dt>${tt('القاعة', 'Room')}</dt><dd>${esc(L(r.name))} · ${tt(`سعة ${r.cap}`, `${r.cap} seats`)}</dd><dt>${tt('الميعاد', 'Time')}</dt><dd>${dayName(e.day, true)} · ${span(e.time, e.dur)}</dd>
        ${g ? `<dt>${tt('الطلاب', 'Students')}</dt><dd class="num">${gCount(g)} / ${g.capacity}${gCount(g) > r.cap ? ` <span class="badge b-warning">${tt('أكبر من القاعة', 'Over capacity')}</span>` : ''}</dd><dt>${tt('يتكرر', 'Repeats')}</dt><dd>${g.slots.map(sl => dayName(sl.day)).join('، ')}</dd>` : ''}</dl>
        ${confl.length ? `<div class="mt-16">${UI.alert('danger', tt('متعارضة مع:', 'Conflicts with:'), `<span class="small">${confl.map(x => `${esc(evLabel(x))} — ${span(x.time, x.dur)}`).join('<br>')}</span>`)}</div>` : ''}`,
      foot: `${e.kind === 'booking' ? `<button class="btn btn-danger-soft" data-action="ct-book-rm" data-id="${e.id}">${ic('trash')}${tt('إلغاء الحجز', 'Cancel booking')}</button>` : ''}${fr ? `<button class="btn btn-danger" data-action="ct-move" data-id="${e.id}" data-room="${fr.id}">${tt(`انقل إلى ${L(fr.name)}`, `Move to ${L(fr.name)}`)}</button>` : ''}${tch ? `<a class="btn btn-outline" href="#/c/teachers/${tch.id}" data-action="close-modal-go" data-href="#/c/teachers/${tch.id}">${tt('صفحة المدرس', 'Teacher page')}</a>` : ''}<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button>`,
    });
  });
  App.action('close-modal-go', (el) => { UI.closeModal(); App.go(el.dataset.href); });
  App.action('ct-move', (el) => {
    const e = events().find(x => x.id === el.dataset.id); const r = room(el.dataset.room); if (!e || !r) return;
    if (e.kind === 'group') { const g = App.state.groups.find(x => x.id === e.groupId); g.roomId = r.id; }
    else { const b = ctx2().ctBookings.find(x => x.id === e.id); if (b) b.roomId = r.id; }
    App.save(); UI.closeModal(); App.rerender(); UI.toast(tt(`تم نقل «${evLabel(e)}» إلى ${L(r.name)} وإبلاغ المدرس`, `Moved “${evLabel(e)}” to ${L(r.name)} and notified the teacher`), 'success');
  });
  App.action('ct-book-rm', (el) => { const st = ctx2(); st.ctBookings = st.ctBookings.filter(b => b.id !== el.dataset.id); App.save(); UI.closeModal(); App.rerender(); UI.toast(tt('تم إلغاء الحجز', 'Booking cancelled'), 'info'); });
  App.action('ct-book', () => UI.modal({
    title: tt('حجز قاعة', 'Book a room'),
    body: `<form data-submit="ct-book" id="ct-book-form" novalidate><div id="ct-book-err"></div>
      <div class="form-grid">
        <div class="field"><label>${tt('المدرس', 'Teacher')}</label><select class="select" name="teacher">${activeLinks().map(l => `<option value="${l.teacherId}">${esc(L(DB.teacher(l.teacherId).short))}</option>`).join('')}<option value="">${tt('حجز خارجي (ورشة، اجتماع…)', 'External (workshop, meeting…)')}</option></select></div>
        <div class="field" id="ct-bk-label"><label>${tt('الوصف', 'Label')}</label><input class="input" name="label" placeholder="${tt('مثال: مراجعة نهائية', 'e.g. Final revision')}"><span class="err">${tt('اكتب وصف للحجز', 'Enter a label')}</span></div>
        <div class="field"><label>${tt('القاعة', 'Room')}</label><select class="select" name="room">${C().rooms.map(r => `<option value="${r.id}">${esc(L(r.name))} (${r.cap})</option>`).join('')}</select></div>
        <div class="field"><label>${tt('اليوم', 'Day')}</label><select class="select" name="day">${DAYS.map(d => `<option value="${d}" ${d === 'tue' ? 'selected' : ''}>${dayName(d, true)} ${App.dateShort(dayDate(d))}</option>`).join('')}</select></div>
        <div class="field"><label>${tt('الساعة', 'Start time')}</label><input class="input" type="time" name="time" value="18:00" step="900"></div>
        <div class="field"><label>${tt('المدة', 'Duration')}</label><select class="select" name="dur"><option value="60">60 ${tt('دقيقة', 'min')}</option><option value="90">90 ${tt('دقيقة', 'min')}</option><option value="120" selected>120 ${tt('دقيقة', 'min')}</option></select></div>
        <div class="field full"><label>${tt('عدد الطلاب المتوقع', 'Expected students')}</label><input class="input" type="number" name="count" min="1" value="20"></div>
      </div><p class="small muted mb-0">${tt('هنتأكد إن القاعة فاضية قبل الحجز.', 'We’ll check the room is free before booking.')}</p></form>`,
    foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="ct-book-go">${ic('check')}${tt('تحقق واحجز', 'Check & book')}</button>`,
  }));
  App.action('ct-book-go', () => { const f = document.getElementById('ct-book-form'); if (f) f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); });
  App.submit('ct-book', (d, form) => {
    const label = String(d.label || '').trim(); form.querySelector('#ct-bk-label').classList.toggle('invalid', !label); if (!label) return;
    const b = { id: DB.uid('BK'), teacherId: d.teacher || null, label, roomId: d.room, day: d.day, time: d.time || '18:00', dur: +d.dur || 120, count: +d.count || 0 };
    const clash = events().filter(e => e.roomId === b.roomId && e.day === b.day && overlap(e, b));
    const r = room(b.roomId); const errBox = form.querySelector('#ct-book-err');
    if (clash.length || b.count > r.cap) {
      const alt = freeRooms(b.day, b.time, b.dur, b.count).map(x => `<button type="button" class="chip" data-action="ct-book-alt" data-room="${x.id}">${esc(L(x.name))} (${x.cap})</button>`).join('');
      errBox.innerHTML = `<div class="mb-16">${UI.alert('danger', clash.length ? tt('القاعة مش فاضية في الميعاد ده', 'The room isn’t free at that time') : tt('عدد الطلاب أكبر من سعة القاعة', 'More students than the room holds'), `<span class="small">${clash.map(x => `${esc(evLabel(x))} — ${span(x.time, x.dur)}`).join('<br>')}${alt ? `<div class="mt-8">${tt('قاعات فاضية:', 'Free rooms:')}</div><div class="chips mt-4">${alt}</div>` : `<div class="mt-8">${tt('مفيش قاعة فاضية في الميعاد ده — جرّب ميعاد تاني.', 'No room is free then — try another time.')}</div>`}</span>`)}</div>`;
      return;
    }
    ctx2().ctBookings.push(b); App.save(); UI.closeModal(); App.rerender(); UI.toast(tt(`تم حجز ${L(r.name)} — ${dayName(b.day, true)} ${App.time(b.time)}`, `${L(r.name)} booked — ${dayName(b.day, true)} ${App.time(b.time)}`), 'success');
  });
  App.action('ct-book-alt', (el) => { const f = document.getElementById('ct-book-form'); f.room.value = el.dataset.room; f.querySelector('#ct-book-err').innerHTML = ''; UI.toast(tt('تم اختيار القاعة — اضغط «تحقق واحجز»', 'Room selected — press “Check & book”'), 'info'); });

  // ================================================================ ATTENDANCE
  App.route('/c/attendance', (ctx) => {
    const ses = todays(); const view = ctx.query.view === 'last' ? 'last' : 'today';
    const g1 = DB.group('g1');
    const g1Today = ses.find(s => s.groupId === 'g1');
    const g1Last = DB.sessions({ groupId: 'g1', to: addDays(today(), -1) }).filter(s => s.status === 'completed').sort((a, b) => b.date.localeCompare(a.date))[0];
    const shownSes = view === 'last' ? g1Last : g1Today;
    const stu = DB.groupStudents('g1');
    const counts = { present: 0, late: 0, absent: 0, excused: 0, none: 0 };
    stu.forEach(s => { const v = shownSes && shownSes.attendance[s.id]; counts[v || 'none']++; });
    const expected = ses.reduce((a, s) => a + gCount(DB.group(s.groupId)), 0);
    const checked = ses.reduce((a, s) => a + liveCount(s), 0);
    return {
      title: tt('الحضور اليوم', 'Today’s attendance'),
      html: `${UI.pageHead({ title: tt('الحضور اليوم', 'Today’s attendance'), sub: `${App.weekday(today(), true)} ${App.date(today())} · ${tt(`الوقت الآن ${App.time(NOW)}`, `Now ${App.time(NOW)}`)}`, actions: `<a class="btn btn-primary" href="#/t/assistant">${ic('scan')}${tt('سجّل بالـ QR', 'Record by QR')}</a>` })}
        <div class="alert alert-info mb-24">${ic('scan')}<div><b>${tt('هالة (الاستقبال) تقدر تسجل حضور طلاب كل المدرسين', 'Hala (front desk) can record attendance for every teacher’s students')}</b><span class="small">${tt('من وضع المساعد على الموبايل بمسح كارنيه الطالب. الحضور بيوصل للمدرس فورًا.', 'From assistant mode on mobile by scanning the student card. Attendance reaches the teacher instantly.')} <a href="#/t/assistant">${tt('افتح وضع المساعد', 'Open assistant mode')}</a></span></div></div>
        <div class="grid-4 mb-24">${UI.stat({ label: tt('حصص النهارده', 'Sessions today'), value: ses.length, icon: 'calendar' })}${UI.stat({ label: tt('طلاب متوقعين', 'Expected students'), value: App.num(expected), icon: 'users' })}${UI.stat({ label: tt('سجلوا حضور', 'Checked in'), value: App.num(checked), icon: 'check-square', tone: 'teal' })}${UI.stat({ label: tt('نسبة الحضور الآن', 'Attendance now'), value: App.pct(expected ? checked / expected * 100 : 0), icon: 'gauge', tone: 'success' })}</div>
        <div class="grid-2 mb-24">${ses.length ? ses.map(s => { const g = DB.group(s.groupId); const cnt = gCount(g); const lc = liveCount(s); const stt = sesState(s); return `<div class="card card-pad" style="border-inline-start:4px solid ${tColor(s.teacherId)}"><div class="row between top"><div><b>${esc(L(g.name))}</b><div class="small muted">${tChip(s.teacherId)} · ${roomName(s.roomId)} · ${span(s.time, s.dur)}</div></div>${stt === 'live' ? `<span class="badge b-danger no-dot"><span class="ct-livedot"></span>${UI.statusLabel('live')}</span>` : UI.badge(stt === 'upcoming' ? 'upcoming' : stt)}</div>
          <div class="row between mt-16"><span class="small muted">${tt('الحضور', 'Checked in')}</span><b class="num">${lc} / ${cnt}</b></div>${UI.progress(cnt ? lc / cnt * 100 : 0, 'teal')}
          <div class="small muted mt-8">${g.extStudents == null ? tt('أسماء الطلاب ظاهرة لأن المجموعة داخل السنتر.', 'Names visible because the group is inside the center.') : tt('إجمالي فقط — المدرس بيدير قائمة الطلاب.', 'Totals only — the teacher manages the roster.')}</div></div>`; }).join('') : UI.empty({ icon: 'calendar', title: tt('مفيش حصص النهارده', 'No sessions today'), text: '' })}</div>
        <div class="card"><div class="card-head" style="flex-wrap:wrap"><div><h3>${esc(L(g1.name))} — ${tChip('t1')}</h3><span class="small muted">${shownSes ? `${App.weekday(shownSes.date, true)} ${App.date(shownSes.date)} · ${roomName(shownSes.roomId)}` : ''}</span></div>${UI.seg([{ key: 'today', label: tt('النهارده', 'Today') }, { key: 'last', label: tt('آخر حصة', 'Last session') }], view, 'ct-att-view')}</div>
          <div class="toolbar"><span class="row wrap gap-6">${UI.badge('present', `${UI.statusLabel('present')} ${counts.present}`)}${UI.badge('late', `${UI.statusLabel('late')} ${counts.late}`)}${UI.badge('absent', `${UI.statusLabel('absent')} ${counts.absent}`)}${UI.badge('excused', `${UI.statusLabel('excused')} ${counts.excused}`)}${counts.none ? `<span class="badge b-neutral">${tt('لم يُسجَّل', 'Not recorded')} ${counts.none}</span>` : ''}</span><div class="search" style="margin-inline-start:auto">${ic('search')}<input class="input" placeholder="${tt('ابحث باسم الطالب…', 'Search student…')}" data-change="ct-att-q"></div></div>
          ${UI.table({ cols: [
            { label: tt('الطالب', 'Student'), main: true, render: s => `<div class="cell-user">${UI.stuAvatar(s, 'sm')}<div><b>${esc(L(s.name))}</b><small class="mono">${s.card}</small></div></div>` },
            { label: tt('الحالة', 'Status'), render: s => { const v = shownSes && shownSes.attendance[s.id]; return v ? UI.badge(v) : `<span class="badge b-neutral">${view === 'today' ? tt('لسه', 'Not yet') : tt('لم يُسجَّل', 'Not recorded')}</span>`; } },
            { label: tt('نسبة الحضور', 'Attendance rate'), render: s => { const r = DB.attendanceRate(s.id); return r == null ? '—' : UI.progressLine(r, r < 70 ? 'warning' : 'teal'); } },
          ], rows: stu, cls: 'ct-att-table' })}
          ${view === 'today' && counts.none === stu.length ? `<div class="card-foot small muted">${tt('الحصة بدأت الساعة 4 م — الحضور بيتسجل دلوقتي من وضع المساعد.', 'The session started at 4 PM — attendance is being recorded in assistant mode now.')}</div>` : ''}</div>`,
    };
  }, { layout: 'center', nav: 'c-attendance' });
  App.action('ct-att-view', (el) => App.setQuery({ view: el.dataset.key === 'last' ? 'last' : null }));
  App.change('ct-att-q', (el) => { const q = el.value.trim().toLowerCase(); document.querySelectorAll('.ct-att-table tbody tr').forEach(tr => { tr.style.display = !q || tr.textContent.toLowerCase().includes(q) ? '' : 'none'; }); });

  // ================================================================ STAFF
  const PERMS = () => [['attendance', tt('تسجيل الحضور', 'Record attendance'), 'check-square'], ['cash', tt('استلام نقدي', 'Collect cash'), 'cash'], ['codes', tt('بيع الأكواد', 'Sell codes'), 'ticket'], ['addStudents', tt('إضافة طلاب', 'Add students'), 'user-plus'], ['receipts', tt('مراجعة الإيصالات', 'Review receipts'), 'receipt'], ['whatsapp', tt('رسائل واتساب', 'WhatsApp messages'), 'whatsapp'], ['grades', tt('رصد الدرجات', 'Enter grades'), 'clipboard'], ['finance', tt('رؤية التقارير المالية', 'View financial reports'), 'chart']];
  const centerStaff = () => App.state.team.filter(m => m.scope === 'center' && m.centerId === CID);
  App.route('/c/staff', () => {
    const staff = centerStaff(); const shifts = App.state.shifts.filter(s => s.place === CID).sort((a, b) => b.date.localeCompare(a.date));
    return {
      title: tt('الموظفين', 'Staff'),
      html: `${UI.pageHead({ title: tt('الموظفين', 'Staff'), sub: tt('موظفين السنتر وصلاحياتهم، وتسليم الورديات.', 'Center staff, their permissions, and shift handovers.'), actions: `<button class="btn btn-primary" data-action="ct-staff-add">${ic('user-plus')}${tt('إضافة موظف', 'Add staff')}</button>` })}
        ${staff.length ? staff.map(m => `<div class="card mb-16"><div class="card-head" style="flex-wrap:wrap"><div class="row">${UI.avatar(m.name, C().color)}<div><b>${esc(L(m.name))}</b><div class="small muted"><span class="ltr">${esc(m.phone)}</span> · ${tt('استقبال وتحصيل', 'Front desk & cashier')} · ${UI.placeChip(CID)}</div></div></div><div class="row gap-6">${UI.badge(m.status)}<button class="btn btn-sm btn-ghost" data-action="ct-staff-toggle" data-id="${m.id}">${m.status === 'suspended' ? tt('تفعيل', 'Activate') : tt('إيقاف', 'Suspend')}</button></div></div>
          <div class="card-body"><div class="small muted mb-12" style="font-weight:600">${tt('الصلاحيات', 'Permissions')}</div><div class="ct-perm">${PERMS().map(p => `<label><span class="row gap-6">${ic(p[2], '').replace('<svg', '<svg style="width:16px;height:16px;color:var(--muted)"')}${p[1]}</span>${UI.switch('perm', m.perms[p[0]], `data-change="ct-perm" data-id="${m.id}" data-perm="${p[0]}" ${m.status === 'suspended' ? 'disabled' : ''}`)}</label>`).join('')}</div>
          ${visNote(tt('موظف السنتر بيسجل حضور ويحصّل لكل المدرسين داخل السنتر — من غير ما يشوف محتواهم الأونلاين.', 'Center staff record attendance and collect for every teacher inside the center — without seeing their online content.'))}</div></div>`).join('') : UI.empty({ icon: 'users', title: tt('مفيش موظفين', 'No staff yet'), text: tt('ضيف موظف الاستقبال عشان يسجل الحضور ويحصّل.', 'Add a front-desk employee to record attendance and collect payments.'), action: `<button class="btn btn-primary" data-action="ct-staff-add">${tt('إضافة موظف', 'Add staff')}</button>` })}
        <div class="card"><div class="card-head"><div><h3>${tt('الورديات وتسليم النقدية', 'Shifts & cash handover')}</h3><span class="small muted">${tt('ورديات داخل السنتر', 'Shifts inside the center')}</span></div></div>
          ${UI.table({ cols: [
            { label: tt('الموظف', 'Staff'), main: true, render: s => `<b>${esc(DB.actorName(s.staffId))}</b><div class="small muted">${DB.staff(s.staffId) && DB.staff(s.staffId).scope === 'teacher' ? tt('مساعد أ. أحمد', 'Mr. Ahmed’s assistant') : tt('موظف السنتر', 'Center staff')}</div>` },
            { label: t('common.date'), render: s => App.date(s.date) },
            { label: tt('العمليات', 'Transactions'), render: s => `<span class="num">${s.count}</span>` },
            { label: tt('النقدي', 'Cash'), render: s => `<b class="num">${App.money(s.cash)}</b>` },
            { label: t('common.status'), render: s => UI.badge(s.status === 'submitted' ? 'shift-submitted' : s.status === 'open' ? 'shift-open' : 'confirmed') },
            { label: '', render: s => s.status === 'submitted' ? `<button class="btn btn-sm btn-primary" data-action="ct-shift-confirm" data-id="${s.id}">${ic('check')}${tt('تأكيد الاستلام', 'Confirm receipt')}</button>` : s.status === 'confirmed' ? `<span class="small muted">${tt('أكّده', 'By')} ${esc(DB.actorName(s.confirmedBy))}</span>` : `<span class="small muted">${tt('الوردية لسه مفتوحة', 'Still open')}</span>` },
          ], rows: shifts, empty: UI.empty({ icon: 'cash', title: tt('مفيش ورديات', 'No shifts'), text: '' }) })}</div>`,
    };
  }, { layout: 'center', nav: 'c-staff' });
  App.change('ct-perm', (el) => { const m = DB.staff(el.dataset.id); if (!m) return; m.perms[el.dataset.perm] = el.checked; App.save(); UI.toast(el.checked ? tt('تم تفعيل الصلاحية', 'Permission enabled') : tt('تم إيقاف الصلاحية', 'Permission disabled'), 'success'); });
  App.action('ct-staff-toggle', (el) => { const m = DB.staff(el.dataset.id); m.status = m.status === 'suspended' ? 'active' : 'suspended'; App.save(); App.rerender(); UI.toast(m.status === 'active' ? tt('تم تفعيل الموظف', 'Staff member activated') : tt('تم إيقاف الموظف — مش هيقدر يدخل', 'Staff member suspended — they can’t log in'), m.status === 'active' ? 'success' : 'warning'); });
  App.action('ct-staff-add', () => UI.modal({
    title: tt('إضافة موظف', 'Add staff member'),
    body: `<form data-submit="ct-staff-add" id="ct-staff-form" novalidate>
      <div class="field" id="ct-sf-name"><label>${tt('الاسم', 'Name')}</label><input class="input" name="name" placeholder="${tt('مثال: محمود سمير', 'e.g. Mahmoud Samir')}"><span class="err">${tt('اكتب الاسم', 'Enter the name')}</span></div>
      <div class="field" id="ct-sf-phone"><label>${tt('رقم الموبايل', 'Mobile')}</label><input class="input" name="phone" inputmode="tel" placeholder="01xxxxxxxxx" style="direction:ltr;text-align:start"><span class="err">${tt('رقم موبايل مصري صحيح (11 رقم)', 'A valid 11-digit Egyptian mobile')}</span></div>
      <div class="field"><label>${tt('الدور', 'Role')}</label><select class="select" name="role"><option value="desk">${tt('استقبال وتحصيل', 'Front desk & cashier')}</option><option value="supervisor">${tt('مشرف قاعات', 'Rooms supervisor')}</option></select></div>
      <div class="field"><label>${tt('الصلاحيات المبدئية', 'Initial permissions')}</label><div class="chips">${PERMS().slice(0, 4).map(p => `<label class="check chip"><input type="checkbox" name="perm" value="${p[0]}" ${p[0] !== 'addStudents' ? 'checked' : ''}>${p[1]}</label>`).join('')}</div></div>
      <p class="small muted mb-0">${tt('هيوصله رابط دعوة على الموبايل.', 'They’ll receive an invite link by SMS.')}</p></form>`,
    foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="ct-staff-go">${ic('send')}${tt('إضافة وإرسال دعوة', 'Add & send invite')}</button>`,
  }));
  App.action('ct-staff-go', () => { const f = document.getElementById('ct-staff-form'); if (f) f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); });
  App.submit('ct-staff-add', (d, form) => {
    const name = String(d.name || '').trim(); const phone = String(d.phone || '').replace(/[\s-]/g, '');
    form.querySelector('#ct-sf-name').classList.toggle('invalid', name.length < 3); form.querySelector('#ct-sf-phone').classList.toggle('invalid', !/^01[0125]\d{8}$/.test(phone));
    if (name.length < 3 || !/^01[0125]\d{8}$/.test(phone)) return;
    const perms = [].concat(d.perm || []);
    App.state.team.push({ id: DB.uid('st'), name: { ar: name, en: name }, phone, role: 'centerStaff', scope: 'center', centerId: CID, places: [CID], status: 'invited', perms: { attendance: perms.includes('attendance'), cash: perms.includes('cash'), receipts: false, codes: perms.includes('codes'), addStudents: perms.includes('addStudents'), grades: false, whatsapp: false, finance: false } });
    App.save(); UI.closeModal(); App.rerender(); UI.toast(tt(`تمت إضافة ${name} وإرسال الدعوة (محاكاة)`, `${name} added and invited (simulated)`), 'success');
  });

  // ================================================================ SETTLEMENT
  App.route('/c/settlement', () => {
    const rows = activeLinks().map(l => Object.assign({ tch: DB.teacher(l.teacherId) }, settle(l.teacherId)));
    const sum = (f) => rows.reduce((a, r) => a + f(r), 0);
    const pendShifts = App.state.shifts.filter(s => s.place === CID && s.status === 'submitted');
    const t1tx = t1MonthTx().filter(t => t.status === 'paid').slice(0, 8);
    const byMethod = {}; t1MonthTx().filter(t => t.status === 'paid').forEach(t => { byMethod[t.method] = (byMethod[t.method] || 0) + t.amount; });
    return {
      title: tt('التحصيل والتسوية', 'Collections & settlement'),
      html: `${UI.pageHead({ title: tt('التحصيل والتسوية', 'Collections & settlement'), sub: tt(`شهر ${UI.monthLabel(EXT.monthLabel)} 2026 · حتى ${App.date(today())}`, `${UI.monthLabel(EXT.monthLabel)} 2026 · up to ${App.date(today())}`), actions: `<button class="btn btn-outline" data-action="export">${ic('download')}${tt('تصدير Excel', 'Export Excel')}</button>` })}
        <div class="grid-4 mb-24">
          ${UI.stat({ label: tt('اتحصّل في السنتر', 'Collected at center'), value: App.money(sum(r => r.toTeacher ? r.collected : 0)), icon: 'cash', tone: 'success' })}
          ${UI.stat({ label: tt('نصيب السنتر', 'Center share'), value: App.money(sum(r => r.share)), icon: 'building' })}
          ${UI.stat({ label: tt('مستحق للمدرسين', 'Due to teachers'), value: App.money(sum(r => r.toTeacher && r.status === 'unsettled' ? r.due : 0)), sub: tt('غير مسوّى', 'Unsettled'), icon: 'arrow-left', tone: 'warning' })}
          ${UI.stat({ label: tt('مستحق من مدرسين (إيجار)', 'Due from teachers (rent)'), value: App.money(sum(r => !r.toTeacher && r.status === 'unsettled' ? r.due : 0)), sub: tt('غير مسوّى', 'Unsettled'), icon: 'arrow-right', tone: 'teal' })}
        </div>
        ${pendShifts.length ? `<div class="mb-24">${pendShifts.map(s => UI.alert('warning', tt(`ورديات بانتظار التأكيد: ${DB.actorName(s.staffId)} — ${App.money(s.cash)}`, `Shift awaiting confirmation: ${DB.actorName(s.staffId)} — ${App.money(s.cash)}`), `<span class="small">${App.date(s.date)} · ${tt(`${s.count} عمليات نقدي`, `${s.count} cash transactions`)}</span>`, `<button class="btn btn-sm btn-primary" data-action="ct-shift-confirm" data-id="${s.id}">${ic('check')}${tt('تأكيد الاستلام', 'Confirm receipt')}</button>`)).join('')}</div>` : ''}
        <div class="card mb-24"><div class="card-head"><h3>${tt('التسوية مع كل مدرس', 'Settlement per teacher')}</h3><span class="small muted">${tt('بيتحسب من الاتفاق', 'Calculated from each deal')}</span></div>
          ${UI.table({ cols: [
            { label: tt('المدرس', 'Teacher'), main: true, render: r => `<div class="cell-user">${tLogo(r.tch, 34, true)}<div><b>${esc(L(r.tch.short))}</b><small>${esc(L(r.tch.subject))}</small></div></div>` },
            { label: tt('الاتفاق', 'Deal'), render: r => `<span class="small">${dealText(r.link)}</span><div class="small muted">${collectorText(r.link)}</div>` },
            { label: tt('اتحصّل في السنتر', 'Collected at center'), render: r => `<span class="num">${r.toTeacher ? App.money(r.collected) : '—'}</span>${r.toTeacher ? mockNote(r.tch.id) : ''}` },
            { label: tt('نصيب السنتر', 'Center share'), render: r => `<span class="num">${App.money(r.share)}</span>${r.link.deal.type === 'rent' ? `<div class="small muted">${tt(`${r.sessions} حصص`, `${r.sessions} sessions`)}</div>` : ''}` },
            { label: tt('المستحق', 'Due'), render: r => `<b class="num">${App.money(r.due)}</b><div class="small ${r.toTeacher ? 'muted' : ''}" style="${r.toTeacher ? '' : 'color:var(--teal)'}">${r.toTeacher ? tt('للمدرس', 'to teacher') : tt('من المدرس للسنتر', 'from teacher to center')}</div>` },
            { label: t('common.status'), render: r => UI.badge(r.status) },
            { label: '', render: r => r.status === 'unsettled' ? `<button class="btn btn-sm btn-primary" data-action="ct-settle" data-id="${r.tch.id}">${tt('تأكيد التسوية', 'Confirm settlement')}</button>` : `<button class="btn btn-sm btn-ghost" data-action="ct-settle-undo" data-id="${r.tch.id}">${tt('تراجع', 'Undo')}</button>` },
          ], rows, empty: UI.empty({ icon: 'cash', title: tt('مفيش مدرسين مربوطين', 'No linked teachers'), text: '' }) })}
          <div class="card-foot small muted">${tt('* أرقام أ. منى وأ. طارق تقديرية للعرض؛ أرقام أ. أحمد محسوبة من عملياته الفعلية داخل السنتر.', '* Ms. Mona’s and Mr. Tarek’s figures are demo estimates; Mr. Ahmed’s are computed from his actual in-center transactions.')}</div></div>
        <div class="grid-2">
          <div class="card"><div class="card-head"><h3>${tt('تحصيل أ. أحمد داخل السنتر', 'Mr. Ahmed’s collections at the center')}</h3><a class="btn btn-sm btn-ghost" href="#/c/teachers/t1">${tt('التفاصيل', 'Details')}</a></div>
            ${t1tx.length ? `<ul class="list">${t1tx.map(x => { const s = DB.student(x.studentId); return `<li>${UI.stuAvatar(s, 'sm')}<div class="grow"><b>${esc(L(s.name))}</b><div class="small muted">${App.datetime(x.date)} · ${tt('سجّلها', 'by')} ${esc(DB.actorName(x.by))}</div></div><div class="text-end"><b class="num">${App.money(x.amount)}</b><div class="small">${UI.method(x.method)}</div></div></li>`; }).join('')}</ul>` : UI.empty({ icon: 'receipt', title: tt('مفيش عمليات الشهر ده', 'No transactions this month'), text: tt('العمليات النقدية والأكواد اللي تتسجل في السنتر هتظهر هنا.', 'Cash and code payments recorded at the center will appear here.') })}</div>
          <div class="card"><div class="card-head"><h3>${tt('طرق الدفع', 'Payment methods')}</h3></div><div class="card-body">${Object.keys(byMethod).length ? UI.hbars(Object.entries(byMethod).map(([m, v]) => ({ label: UI.methodLabel(m), value: v, display: App.money(v) }))) : UI.empty({ icon: 'chart', title: tt('مفيش بيانات', 'No data'), text: '' })}
            ${visNote(tt('العمليات الأونلاين للمدرس مش بتظهر هنا — بس اللي اتدفع داخل السنتر.', 'The teacher’s online payments are not shown — only what was paid inside the center.'))}</div></div>
        </div>`,
    };
  }, { layout: 'center', nav: 'c-settlement' });
  App.action('ct-settle', (el) => { const tid = el.dataset.id; const s = settle(tid); const tch = DB.teacher(tid); UI.confirm({ title: tt('تأكيد التسوية؟', 'Confirm settlement?'), body: s.toTeacher ? tt(`بتأكد إنك سلّمت ${L(tch.short)} مبلغ ${App.money(s.due)} عن شهر ${UI.monthLabel(EXT.monthLabel)}. هيوصل للمدرس إشعار.`, `You confirm paying ${L(tch.short)} ${App.money(s.due)} for ${UI.monthLabel(EXT.monthLabel)}. The teacher will be notified.`) : tt(`بتأكد إنك استلمت ${App.money(s.due)} إيجار من ${L(tch.short)}.`, `You confirm receiving ${App.money(s.due)} rent from ${L(tch.short)}.`), ok: tt('تأكيد التسوية', 'Confirm settlement'), onOk: () => { ctx2().ctSettle[tid] = 'settled'; App.save(); App.rerender(); UI.toast(tt('تمت التسوية وإبلاغ المدرس', 'Settled and teacher notified'), 'success'); } }); });
  App.action('ct-settle-undo', (el) => { ctx2().ctSettle[el.dataset.id] = 'unsettled'; App.save(); App.rerender(); UI.toast(tt('تم التراجع عن التسوية', 'Settlement reverted'), 'info'); });

  // ================================================================ CODES
  const targetLabel = (b) => { const tg = b.target; const c = tg.courseId && DB.course(tg.courseId); if (tg.type === 'wallet') return tt(`شحن محفظة ${App.money(b.value)}`, `Wallet top-up ${App.money(b.value)}`); if (tg.type === 'month') return tt('اشتراك شهر — ', 'Monthly — ') + (c ? L(c.title) : ''); if (tg.type === 'lecture') { const ls = DB.lesson(tg.courseId, tg.lessonId); return ls ? L(ls.title) : ''; } return c ? L(c.title) : ''; };
  const batchTeacher = (b) => { const c = b.target.courseId && DB.course(b.target.courseId); return c ? c.teacherId : 't1'; };
  const batchStats = (b) => { const used = b.codes.filter(c => c.status === 'used').length; const disabled = b.codes.filter(c => c.status === 'disabled').length; const expired = b.codes.filter(c => c.status === 'expired').length; const sold = used + (EXT.codesSoldNotRedeemed[b.id] || 0); const total = b.codes.length; return { total, used, sold, disabled, expired, remaining: Math.max(0, total - sold - disabled - expired) }; };
  App.route('/c/codes', () => {
    const st = ctx2(); const batches = App.state.codeBatches.filter(b => b.place === CID);
    const stats = batches.map(b => Object.assign({ b }, batchStats(b)));
    const tot = (k) => stats.reduce((a, s) => a + s[k], 0);
    const perT = {}; stats.forEach(s => { const tid = batchTeacher(s.b); const x = perT[tid] = perT[tid] || { batches: 0, total: 0, sold: 0, used: 0, remaining: 0 }; x.batches++; x.total += s.total; x.sold += s.sold; x.used += s.used; x.remaining += s.remaining; });
    const perTRows = activeLinks().map(l => { const tid = l.teacherId; const real = perT[tid]; const ext = extOf(tid).codes; return { tid, d: real || (ext ? Object.assign({ remaining: ext.total - ext.sold }, ext) : null), mock: !real && !!ext }; });
    return {
      title: tt('الأكواد', 'Codes'),
      html: `${UI.pageHead({ title: tt('مخزون الأكواد', 'Code inventory'), sub: tt('الأكواد اللي المدرسين سلموها للسنتر يبيعها.', 'Codes teachers handed to the center to sell.'), actions: `<button class="btn btn-primary" data-action="ct-code-req">${ic('plus')}${tt('اطلب دفعة جديدة', 'Request a new batch')}</button>` })}
        <div class="grid-4 mb-24">${UI.stat({ label: tt('إجمالي الأكواد', 'Total codes'), value: App.num(tot('total')), icon: 'ticket' })}${UI.stat({ label: tt('اتباعت', 'Sold'), value: App.num(tot('sold')), icon: 'cash', tone: 'success' })}${UI.stat({ label: tt('اتفعّلت', 'Redeemed'), value: App.num(tot('used')), icon: 'check-circle', tone: 'teal' })}${UI.stat({ label: tt('متبقي للبيع', 'Left to sell'), value: App.num(tot('remaining')), icon: 'box', tone: 'warning' })}</div>
        <div class="alert alert-neutral mb-24">${ic('info')}<div class="small">${tt('السنتر بيبيع الأكواد بس — توليد الأكواد وتحديد قيمتها من عند المدرس. «اتباعت» = اتسلمت لطالب، «اتفعّلت» = الطالب استخدمها على المنصة.', 'The center only sells codes — the teacher generates them and sets their value. “Sold” = handed to a student, “Redeemed” = used on the platform.')}</div></div>
        <div class="card mb-24"><div class="card-head"><h3>${tt('الدفعات', 'Batches')}</h3></div>${UI.table({ cols: [
          { label: tt('الدفعة', 'Batch'), main: true, render: s => `<b>${esc(L(s.b.name))}</b><div class="small muted mono">${s.b.id}</div>` },
          { label: tt('المدرس', 'Teacher'), render: s => tChip(batchTeacher(s.b)) },
          { label: tt('بتفتح', 'Unlocks'), render: s => `<span class="small">${esc(targetLabel(s.b))}</span>` },
          { label: tt('السعر', 'Price'), render: s => `<span class="num">${App.money(s.b.value)}</span>` },
          { label: tt('اتباع / الإجمالي', 'Sold / total'), render: s => `<div style="min-width:130px">${UI.progressLine(s.total ? s.sold / s.total * 100 : 0, s.b.status === 'expired' ? '' : 'success')}<div class="small muted num">${s.sold} / ${s.total} · ${tt('اتفعّل', 'redeemed')} ${s.used}</div></div>` },
          { label: tt('متبقي', 'Left'), render: s => `<b class="num">${s.remaining}</b>${s.disabled ? `<div class="small" style="color:var(--danger)">${tt(`${s.disabled} موقوف`, `${s.disabled} disabled`)}</div>` : ''}` },
          { label: tt('الصلاحية', 'Expires'), render: s => `${App.date(s.b.expires)}<div>${UI.badge(s.b.status === 'expired' ? 'expired' : 'active')}</div>` },
        ], rows: stats, empty: UI.empty({ icon: 'ticket', title: tt('مفيش أكواد', 'No codes'), text: tt('اطلب دفعة من أي مدرس.', 'Request a batch from any teacher.') }) })}</div>
        <div class="grid-2">
          <div class="card"><div class="card-head"><h3>${tt('حسب المدرس', 'By teacher')}</h3></div>${UI.table({ cols: [
            { label: tt('المدرس', 'Teacher'), main: true, render: r => tChip(r.tid) + (r.mock ? mockNote(r.tid) : '') },
            { label: tt('دفعات', 'Batches'), render: r => r.d ? r.d.batches : '—' },
            { label: tt('اتباع', 'Sold'), render: r => r.d ? `<span class="num">${r.d.sold} / ${r.d.total}</span>` : '—' },
            { label: tt('متبقي', 'Left'), render: r => r.d ? `<b class="num">${r.d.remaining}</b>` : `<span class="small muted">${tt('مش بيستخدم أكواد', 'Doesn’t use codes')}</span>` },
          ], rows: perTRows })}</div>
          <div class="card"><div class="card-head"><h3>${tt('طلبات الدفعات', 'Batch requests')}</h3></div>${st.ctCodeReq.length ? `<ul class="list">${st.ctCodeReq.map(r => `<li><span class="li-ic">${ic('send')}</span><div class="grow"><b>${esc(L(DB.teacher(r.teacherId).short))} — ${r.qty} ${tt('كود', 'codes')}</b><div class="small muted">${esc(r.note || '')} · ${App.ago(r.at)}</div></div>${UI.badge('pending', tt('بانتظار المدرس', 'Awaiting teacher'))}</li>`).join('')}</ul>` : UI.empty({ icon: 'send', title: tt('مفيش طلبات', 'No requests'), text: tt('لما المخزون يقل اطلب دفعة جديدة من المدرس.', 'When stock runs low, request a new batch from the teacher.') })}</div>
        </div>`,
    };
  }, { layout: 'center', nav: 'c-codes' });
  App.action('ct-code-req', () => UI.modal({
    title: tt('طلب دفعة أكواد جديدة', 'Request a new code batch'),
    body: `<form data-submit="ct-code-req" id="ct-code-form" novalidate>
      <div class="field"><label>${tt('المدرس', 'Teacher')}</label><select class="select" name="teacher">${activeLinks().map(l => `<option value="${l.teacherId}">${esc(L(DB.teacher(l.teacherId).short))} — ${esc(L(DB.teacher(l.teacherId).subject))}</option>`).join('')}</select></div>
      <div class="form-grid"><div class="field" id="ct-cr-qty"><label>${tt('العدد', 'Quantity')}</label><input class="input" type="number" name="qty" min="10" max="500" value="50"><span class="err">${tt('من 10 لـ 500 كود', '10 to 500 codes')}</span></div>
      <div class="field"><label>${tt('النوع', 'Type')}</label><select class="select" name="type"><option value="course">${tt('كورس كامل', 'Full course')}</option><option value="month">${tt('اشتراك شهر', 'Monthly subscription')}</option><option value="wallet">${tt('شحن محفظة', 'Wallet top-up')}</option></select></div></div>
      <div class="field"><label>${tt('ملاحظة للمدرس', 'Note to teacher')}</label><input class="input" name="note" placeholder="${tt('مثال: المخزون قرب يخلص قبل الامتحانات', 'e.g. Stock is running low before exams')}"></div></form>`,
    foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="ct-code-go">${ic('send')}${tt('إرسال الطلب', 'Send request')}</button>`,
  }));
  App.action('ct-code-go', () => { const f = document.getElementById('ct-code-form'); if (f) f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); });
  App.submit('ct-code-req', (d, form) => {
    const qty = +d.qty; const bad = !(qty >= 10 && qty <= 500); form.querySelector('#ct-cr-qty').classList.toggle('invalid', bad); if (bad) return;
    const btn = document.querySelector('[data-action="ct-code-go"]'); if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spinner" style="width:16px;height:16px;border-width:2px;border-color:rgba(255,255,255,.4);border-top-color:#fff"></span>${tt('جاري الإرسال…', 'Sending…')}`; }
    setTimeout(() => { ctx2().ctCodeReq.unshift({ id: DB.uid('CR'), teacherId: d.teacher, qty, type: d.type, note: String(d.note || ''), at: today() + 'T' + NOW }); App.save(); UI.closeModal(); App.rerender(); UI.toast(tt(`تم إرسال الطلب لـ ${L(DB.teacher(d.teacher).short)} (محاكاة)`, `Request sent to ${L(DB.teacher(d.teacher).short)} (simulated)`), 'success'); }, 700);
  });

  // ================================================================ CENTER WEBSITE
  const SWATCHES = ['#B45309', '#D9480F', '#1E3A5F', '#1F2937', '#3B3FD8', '#0E9F9A', '#059669', '#7C3AED', '#BE185D', '#C08A2E'];
  const PRESET_DEF = { formal: ['#B45309', '#1F2937', 'tajawal'], modern: ['#D9480F', '#0E9F9A', 'plex'], vivid: ['#D9480F', '#7C3AED', 'cairo'], dark: ['#F59E0B', '#D9480F', 'plex'] };
  let draft = null;
  const siteState = () => { App.state.ctSite = App.state.ctSite || { hidden: [] }; return App.state.ctSite; };
  const freshDraft = () => { const c = C(); return { theme: Object.assign({}, c.theme), hidden: siteState().hidden.slice(), address: L(c.address), phone: c.phone, showRooms: siteState().showRooms !== false }; };
  const dirty = () => { if (!draft) return false; const c = C(); return JSON.stringify(draft.theme) !== JSON.stringify(c.theme) || JSON.stringify(draft.hidden) !== JSON.stringify(siteState().hidden) || draft.address !== L(c.address) || draft.phone !== c.phone || draft.showRooms !== (siteState().showRooms !== false); };
  const ctMini = (th, name, sub, size = '') => `<div class="ctm themed ${size}" ${UI.themeAttrs(th)}><div class="ctm-h"><span class="ctm-mk">${esc(String(name).trim()[0] || 'س')}</span><b>${esc(name)}</b></div><div class="ctm-hero">${esc(name)}${sub ? `<small>${esc(sub)}</small>` : ''}</div><div class="ctm-cards"><span></span><span></span><span></span></div></div>`;
  App.route('/c/site', () => {
    const c = C(); if (!draft) draft = freshDraft();
    const shownT = activeLinks().filter(l => !draft.hidden.includes(l.teacherId)).map(l => DB.teacher(l.teacherId));
    return {
      title: tt('موقع السنتر', 'Center website'),
      html: `${UI.pageHead({ title: tt('موقع السنتر', 'Center website'), sub: `<span class="ltr">${c.slug}.${App.state.platform.domain}</span>`, actions: `<a class="btn btn-outline" href="#/center/${c.slug}">${ic('external')}${tt('معاينة الموقع', 'Preview site')}</a><button class="btn btn-ghost" data-action="ct-site-revert" ${dirty() ? '' : 'disabled'}>${tt('تراجع', 'Revert')}</button><button class="btn btn-primary" data-action="ct-site-save" ${dirty() ? '' : 'disabled'}>${ic('check')}${tt('حفظ ونشر', 'Save & publish')}</button>` })}
        ${dirty() ? `<div class="mb-16">${UI.alert('warning', tt('في تعديلات مش محفوظة', 'You have unsaved changes'), `<span class="small">${tt('اضغط «حفظ ونشر» عشان تظهر على الموقع.', 'Press “Save & publish” to apply them to the site.')}</span>`)}</div>` : ''}
        <div class="split">
          <div class="col gap-16">
            <div class="card"><div class="card-head"><h3>${tt('ثيم الصفحة الرئيسية للسنتر', 'Center homepage theme')}</h3></div><div class="card-body">
              <div class="grid-2 mb-16">${Object.keys(PRESET_DEF).map(p => { const th = draft.theme.preset === p ? draft.theme : { preset: p, primary: PRESET_DEF[p][0], secondary: PRESET_DEF[p][1], font: PRESET_DEF[p][2] }; return `<div class="theme-tile ${draft.theme.preset === p ? 'active' : ''}" data-action="ct-site-preset" data-p="${p}" role="button" tabindex="0"><div class="tt-prev" style="height:auto">${ctMini(th, L(c.name), L(c.area))}</div><div class="tt-meta"><b>${presetName(p)}</b>${draft.theme.preset === p ? `<span class="badge b-primary no-dot">${ic('check')}</span>` : ''}</div></div>`; }).join('')}</div>
              ${['primary', 'secondary'].map(k => `<div class="field"><label>${k === 'primary' ? tt('اللون الأساسي', 'Primary color') : tt('اللون الثانوي', 'Secondary color')}</label><div class="row wrap gap-6">${SWATCHES.map(col => `<button type="button" class="swatch ${draft.theme[k].toLowerCase() === col.toLowerCase() ? 'active' : ''}" style="background:${col}" data-action="ct-site-color" data-k="${k}" data-c="${col}" aria-label="${col}"></button>`).join('')}</div></div>`).join('')}
              <div class="field mb-0"><label>${tt('الخط', 'Font')}</label><select class="select" data-change="ct-site-font">${[['plex', 'IBM Plex Arabic'], ['cairo', 'Cairo'], ['tajawal', 'Tajawal']].map(f => `<option value="${f[0]}" ${draft.theme.font === f[0] ? 'selected' : ''}>${f[1]}</option>`).join('')}</select></div>
            </div></div>
            <div class="alert alert-info">${ic('palette')}<div><b>${tt('ثيم السنتر للصفحة الرئيسية بس', 'The center theme is for the homepage only')}</b><span class="small">${tt('السنتر مش بيقدر يفرض ثيم على صفحات المدرسين — كل مدرس بيظهر بثيمه وهويته، ولوجو السنتر بيظهر صغير فوق.', 'The center can’t force a theme onto teachers’ pages — each teacher appears in their own theme and identity, with the center logo shown small on top.')}</span></div></div>
            <div class="card"><div class="card-head"><h3>${tt('المدرسين الظاهرين على الموقع', 'Teachers shown on the site')}</h3><span class="small muted">${shownT.length} / ${activeLinks().length}</span></div>
              <ul class="list">${activeLinks().map(l => { const tch = DB.teacher(l.teacherId); const on = !draft.hidden.includes(tch.id); return `<li>${tLogo(tch, 36, true)}<div class="grow"><b>${esc(L(tch.name))}</b><div class="small muted">${esc(L(tch.subject))} · ${tt('ثيم', 'theme')} ${presetName(tch.theme.preset)}</div></div><a class="btn btn-sm btn-ghost btn-icon" href="#/center/${c.slug}/${tch.slug}" aria-label="preview">${ic('eye')}</a>${UI.switch('show', on, `data-change="ct-site-teacher" data-id="${tch.id}"`)}</li>`; }).join('')}</ul></div>
            <div class="card"><div class="card-head"><h3>${tt('العنوان والقاعات', 'Address & rooms')}</h3></div><div class="card-body">
              <div class="field"><label>${tt('العنوان', 'Address')}</label><textarea class="textarea" rows="2" data-change="ct-site-field" data-k="address">${esc(draft.address)}</textarea></div>
              <div class="field"><label>${tt('رقم التواصل', 'Contact number')}</label><input class="input" data-change="ct-site-field" data-k="phone" value="${esc(draft.phone)}" style="direction:ltr;text-align:start"></div>
              <div class="row between mb-8"><label class="label">${tt('اعرض القاعات ومواعيد المجموعات', 'Show rooms and group times')}</label>${UI.switch('rooms', draft.showRooms, 'data-change="ct-site-rooms"')}</div>
              <div class="chips">${c.rooms.map(r => `<span class="chip">${ic('door')}${esc(L(r.name))} · ${r.cap}</span>`).join('')}<a class="chip" href="#/c/schedule" style="text-decoration:none">${ic('calendar')}${tt('إدارة القاعات', 'Manage rooms')}</a></div>
            </div></div>
          </div>
          <div><div style="position:sticky;top:84px">
            <div class="small muted mb-8" style="font-weight:600">${tt('معاينة', 'Preview')}</div>
            <div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span class="url">${c.slug}.${App.state.platform.domain}</span></div>
              <div id="ct-site-prev">${ctMini(draft.theme, L(c.name), draft.address, 'lg')}</div>
              <div class="small muted" style="padding:8px 10px 0">${tt('المدرسين — كل واحد بثيمه:', 'Teachers — each in their own theme:')}</div>
              <div class="ct-site-teachers">${shownT.length ? shownT.map(tch => `<div>${ctMini(tch.theme, L(tch.platform), '')}<div class="cap">${esc(L(tch.short))}</div></div>`).join('') : `<div class="small muted" style="grid-column:1/-1;padding:12px;border:0">${tt('مفيش مدرسين ظاهرين', 'No teachers shown')}</div>`}</div></div>
            <a class="btn btn-soft btn-block mt-12" href="#/center/${c.slug}">${ic('external')}${tt('افتح موقع السنتر', 'Open center site')}</a>
          </div></div>
        </div>`,
    };
  }, { layout: 'center', nav: 'c-site' });
  const refreshSite = () => { const bs = document.querySelectorAll('[data-action="ct-site-save"],[data-action="ct-site-revert"]'); bs.forEach(b => { b.disabled = !dirty(); }); const p = document.getElementById('ct-site-prev'); if (p) p.innerHTML = ctMini(draft.theme, L(C().name), draft.address, 'lg'); };
  App.action('ct-site-preset', (el) => { const p = el.dataset.p; if (draft.theme.preset !== p) draft.theme = { preset: p, primary: PRESET_DEF[p][0], secondary: PRESET_DEF[p][1], font: PRESET_DEF[p][2] }; App.rerender(); });
  App.action('ct-site-color', (el) => { draft.theme[el.dataset.k] = el.dataset.c; App.rerender(); });
  App.change('ct-site-font', (el) => { draft.theme.font = el.value; App.rerender(); });
  App.change('ct-site-teacher', (el) => { const id = el.dataset.id; draft.hidden = draft.hidden.filter(x => x !== id); if (!el.checked) draft.hidden.push(id); App.rerender(); });
  App.change('ct-site-field', (el) => { draft[el.dataset.k] = el.value; refreshSite(); });
  App.change('ct-site-rooms', (el) => { draft.showRooms = el.checked; refreshSite(); });
  App.action('ct-site-revert', () => { draft = freshDraft(); App.rerender(); UI.toast(tt('تم التراجع عن التعديلات', 'Changes reverted'), 'info'); });
  App.action('ct-site-save', (el) => {
    el.disabled = true; el.innerHTML = `<span class="spinner" style="width:16px;height:16px;border-width:2px;border-color:rgba(255,255,255,.4);border-top-color:#fff"></span>${tt('جاري النشر…', 'Publishing…')}`;
    setTimeout(() => {
      const c = App.state.centers.find(x => x.id === CID);
      c.theme = Object.assign({}, draft.theme);
      if (draft.address !== L(c.address)) c.address = { ar: draft.address, en: draft.address };
      if (/^01[0125]\d{8}$/.test(draft.phone.replace(/\s/g, ''))) c.phone = draft.phone.replace(/\s/g, '');
      Object.assign(siteState(), { hidden: draft.hidden.slice(), showRooms: draft.showRooms });
      App.save(); draft = freshDraft(); App.rerender(); UI.toast(tt('تم نشر التعديلات على موقع السنتر', 'Changes published to the center site'), 'success');
    }, 800);
  });
})();
