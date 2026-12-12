/* =========================================================
   Fasl prototype — teacher core views (prefix tc-)
   dashboard · courses (list/form/builder/details) · students (list/profile)
   groups (list/calendar/detail) · attendance · assistant mode
   ========================================================= */
(function () {
  UI.css('teacher-core-css', `
    .tc-hello{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:18px}
    .tc-hello h1{font-size:24px}
    .tc-hello .tc-date{display:inline-flex;align-items:center;gap:6px;color:var(--muted);font-size:13.5px;margin-top:4px}
    .tc-hello .tc-date svg{width:15px;height:15px}
    .tc-filters{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
    .tc-period-note{font-size:12px;color:var(--muted)}
    .tc-alerts{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
    .tc-alert{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--surface);text-decoration:none!important;color:var(--text);transition:box-shadow .15s,transform .15s}
    .tc-alert:hover{box-shadow:var(--shadow);transform:translateY(-1px)}
    .tc-alert .ta-ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none}
    .tc-alert .ta-ic svg{width:20px;height:20px}
    .tc-alert b{display:block;font-size:14px;line-height:1.35}
    .tc-alert small{color:var(--muted)}
    .tc-alert .ta-go{margin-inline-start:auto;color:var(--muted-2)}
    .tc-alert .ta-go svg{width:18px;height:18px}
    [dir=ltr] .tc-alert .ta-go svg{transform:scaleX(-1)}
    .tc-qa{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
    .tc-qa button{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface);cursor:pointer;font:inherit;text-align:start;font-weight:600;font-size:13.5px;color:var(--text);transition:.15s}
    .tc-qa button:hover{border-color:var(--primary-100);box-shadow:var(--shadow);transform:translateY(-1px)}
    .tc-qa .qa-ic{width:36px;height:36px;border-radius:10px;display:grid;place-items:center}
    .tc-qa .qa-ic svg{width:18px;height:18px}
    .tc-session{display:flex;gap:14px;align-items:center;padding:14px;border:1px solid var(--border);border-radius:14px;background:linear-gradient(135deg,var(--primary-50),var(--surface) 60%);flex-wrap:wrap}
    .tc-session .ts-time{min-width:74px;text-align:center;padding:8px 10px;border-radius:12px;background:var(--surface);border:1px solid var(--primary-100)}
    .tc-session .ts-time b{display:block;font-size:18px;color:var(--primary)}
    .tc-session .ts-time small{color:var(--muted)}
    .tc-pending-amt{color:var(--warning);font-style:italic}
    .tc-ccard{display:flex;flex-direction:column;overflow:visible}
    .tc-ccard .course-cover{border-radius:15px 15px 0 0;display:flex}
    .tc-ccard .tc-cbody{padding:14px 16px;display:flex;flex-direction:column;gap:8px;flex:1}
    .tc-ccard .tc-cbody h3{font-size:15.5px}
    .tc-ccard .tc-cbody h3 a{color:var(--text)}
    .tc-ccard .tc-cmeta{display:flex;gap:14px;flex-wrap:wrap;color:var(--muted);font-size:12.5px}
    .tc-ccard .tc-cmeta span{display:inline-flex;align-items:center;gap:5px}
    .tc-ccard .tc-cmeta svg{width:14px;height:14px}
    .tc-cover-badge{position:absolute;top:12px;inset-inline-start:12px;z-index:2}
    .tc-cover-pick{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
    .tc-cover-pick .swatch{width:42px;height:30px}
    .tc-sticky{position:sticky;top:var(--topbar-h);z-index:30;margin:-24px -28px 20px;padding:14px 28px;background:rgba(245,246,250,.94);backdrop-filter:blur(8px);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;flex-wrap:wrap}
    @media (max-width:1024px){.tc-sticky{margin:-18px -16px 16px;padding:12px 16px}}
    .tc-module{margin-bottom:16px;transition:box-shadow .15s}
    .tc-module.drop-target{outline:2px dashed var(--primary);outline-offset:3px}
    .tc-module .tc-mhead{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--border);cursor:grab}
    .tc-module .tc-mhead h3{font-size:15px}
    .tc-lessons{padding:12px 14px 6px;min-height:52px}
    .tc-drop-empty{border:1.5px dashed var(--border-2);border-radius:10px;padding:16px;text-align:center;color:var(--muted);font-size:13px;margin-bottom:8px}
    .builder-lesson{cursor:grab;transition:box-shadow .12s}
    .builder-lesson.tc-before{box-shadow:0 -3px 0 0 var(--primary)}
    .builder-lesson.tc-after{box-shadow:0 3px 0 0 var(--primary)}
    .builder-lesson .tc-lmeta{color:var(--muted);font-size:12.5px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
    .builder-lesson .tc-lacts{display:flex;gap:2px;margin-inline-start:auto;flex:none}
    .tc-att-row{display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid var(--border);flex-wrap:wrap}
    .tc-att-row:last-child{border-bottom:0}
    .tc-att-row .grow b{display:block;font-weight:600}
    .tc-att-row.tc-changed{background:#FFFBEB}
    .tc-counters{display:flex;gap:8px;flex-wrap:wrap}
    .tc-counter{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;background:var(--surface);border:1px solid var(--border);font-weight:600;font-size:13px}
    .tc-counter b{font-size:18px}
    .tc-counter i{width:10px;height:10px;border-radius:50%;display:inline-block}
    .tc-ast{max-width:460px;margin:0 auto}
    .tc-ast-head{display:flex;align-items:center;gap:10px;padding:14px 16px;border-radius:18px;background:linear-gradient(135deg,#0F172A,#1E293B);color:#fff;margin-bottom:14px}
    .tc-ast-head small{color:#CBD5E1;display:block}
    .tc-ast-now{border-radius:18px;padding:18px;background:linear-gradient(140deg,var(--primary),#5B5FEF 60%,var(--teal));color:#fff;margin-bottom:12px}
    .tc-ast-now .progress{background:rgba(255,255,255,.25)}
    .tc-ast-now .progress span{background:#fff}
    .tc-scan-btn{width:100%;height:84px;border-radius:18px;border:0;background:#0F172A;color:#fff;font:inherit;font-size:18px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:12px;cursor:pointer;box-shadow:var(--shadow-lg);margin-bottom:14px}
    .tc-scan-btn svg{width:30px;height:30px}
    .tc-scan-btn:hover{background:#1E293B}
    .tc-offline{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:#1F2937;color:#FDE68A;font-size:13.5px;font-weight:600;margin-bottom:12px}
    .tc-offline svg{width:18px;height:18px}
    .tc-scan-card{text-align:center;padding:6px 0}
    .tc-scan-card .avatar{margin:0 auto 10px}
    .tc-kpi-mini{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
    .tc-kpi-mini div{background:var(--surface-2);border:1px solid var(--border);border-radius:12px;padding:10px;text-align:center}
    .tc-kpi-mini b{display:block;font-size:18px}
    .tc-kpi-mini small{color:var(--muted)}
    .tc-cal-wrap{overflow-x:auto;border-radius:14px}
    .tc-gcard .tc-gslots{display:flex;gap:6px;flex-wrap:wrap}
    .tc-profile-head{display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap}
    .tc-profile-head .kv{font-size:13.5px}
    .tc-mapping{display:grid;grid-template-columns:1fr auto 1fr;gap:8px 10px;align-items:center}
    .tc-steps-mini{display:flex;gap:8px;align-items:center;color:var(--muted);font-size:13px;margin-bottom:14px}
    .tc-steps-mini b{color:var(--primary)}
    @media (max-width:560px){
      .tc-hello h1{font-size:20px}
      .att-btns{width:100%}
      .att-btns .att-btn{flex:1}
      .tc-mapping{grid-template-columns:1fr}
      .tc-mapping .tc-arrow{display:none}
      .builder-lesson{flex-wrap:wrap}
    }
  `);

  // ======================================================================
  // helpers
  // ======================================================================
  const T1 = 't1';
  const H = (s) => App.esc(s);
  const LL = (ar, en) => ({ ar, en });
  const pf = () => App.state.session.placeFilter || 'all';
  const pad2 = (n) => String(n).padStart(2, '0');
  const stamp = () => { const d = new Date(); return App.state.today + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
  const addDays = (iso, n) => { const x = new Date(iso + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const DAYS = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
  const DOW = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const dowOf = (iso) => DOW[new Date(iso + 'T00:00:00Z').getUTCDay()];
  const dayLabel = (k, long) => {
    const m = { sat: ['السبت', 'Saturday'], sun: ['الأحد', 'Sunday'], mon: ['الإثنين', 'Monday'], tue: ['الثلاثاء', 'Tuesday'], wed: ['الأربعاء', 'Wednesday'], thu: ['الخميس', 'Thursday'], fri: ['الجمعة', 'Friday'] }[k] || [k, k];
    return App.lang === 'en' && !long ? m[1].slice(0, 3) : tt(m[0], m[1]);
  };
  const roomName = (place, roomId) => { const c = DB.center(place); const r = c && c.rooms.find(x => x.id === roomId); return r ? L(r.name) : (place === 'online' ? tt('أونلاين (لايف)', 'Online (live)') : '—'); };
  const numId = (id) => Number(String(id).replace(/\D/g, '')) || 0;
  const nextId = (prefix, list) => prefix + (Math.max(0, ...list.filter(x => new RegExp('^' + prefix + '\\d+$').test(String(x.id))).map(x => numId(x.id))) + 1);
  const nextTxId = () => 'TX-' + (Math.max(10100, ...App.state.transactions.map(t => numId(t.id))) + 1);
  const addTx = (o) => { const tx = Object.assign({ id: nextTxId(), currency: 'EGP', status: 'paid', date: stamp() }, o); App.state.transactions.unshift(tx); return tx; };
  const txSorted = (list) => list.slice().sort((a, b) => b.date.localeCompare(a.date));
  const netRevenue = (list) => list.reduce((a, t) => a + (t.status === 'paid' ? t.amount : t.status === 'refunded' ? -t.amount : 0), 0);
  const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
  const studentProgress = (s) => Math.round(avg(s.enrollments.map(e => e.progress || 0)));
  const groupsLabel = (s) => s.groups.map(g => DB.group(g)).filter(Boolean).map(g => L(g.name)).join('، ') || '—';
  const sessionLabel = (ses) => `${App.weekday(ses.date)} ${App.dateShort(ses.date)} · ${App.time(ses.time)}`;
  const isPhone = (v) => /^01[0125]\d{8}$/.test(String(v || '').replace(/\s+/g, ''));
  const ATT = ['present', 'absent', 'late', 'excused'];
  const ATT_COLOR = { present: 'var(--success)', absent: 'var(--danger)', late: '#F59E0B', excused: 'var(--info)' };
  const shiftBadge = (st) => UI.badge(st === 'open' ? 'shift-open' : st === 'submitted' ? 'shift-submitted' : st);
  const ic = (name, style = '') => UI.icon(name).replace('<svg', `<svg style="width:16px;height:16px;${style}"`);
  const card = (title, body, { actions = '', pad = true, sub = '', id = '' } = {}) => `<div class="card" ${id ? `id="${id}"` : ''}>${title ? `<div class="card-head"><div><h3>${title}</h3>${sub ? `<div class="muted small">${sub}</div>` : ''}</div>${actions ? `<div class="row gap-6 wrap">${actions}</div>` : ''}</div>` : ''}${pad ? `<div class="card-body">${body}</div>` : body}</div>`;
  /** form field: wraps input with label, hint and error slot (data-f="name" used by validation) */
  const fld = (name, label, input, { hint = '', err = '', full = false, cls = '' } = {}) => `<div class="field ${full ? 'full' : ''} ${cls}" data-f="${name}"><label>${label}</label>${input}${hint ? `<span class="hint">${hint}</span>` : ''}<span class="err">${err}</span></div>`;
  const opt = (v, label, sel) => `<option value="${H(v)}" ${sel ? 'selected' : ''}>${H(label)}</option>`;
  const clearErrs = (form) => form && form.querySelectorAll('.field.invalid').forEach(f => f.classList.remove('invalid'));
  const setErr = (form, name, msg) => { const f = form && form.querySelector(`[data-f="${name}"]`); if (f) { f.classList.add('invalid'); const e = f.querySelector('.err'); if (e && msg) e.textContent = msg; } };
  const placeOptions = (sel, withAll) => (withAll ? opt('all', tt('كل الأماكن', 'All places'), sel === 'all') : '') + DB.me().places.map(p => opt(p, DB.placeName(p), sel === p)).join('');
  const myCourses = () => DB.courses();
  const studentsOf = (place) => DB.studentsAt(place || 'all');
  const GRADES = () => [LL('الصف الأول الثانوي', 'Grade 10'), LL('الصف الثاني الثانوي', 'Grade 11'), LL('الصف الثالث الثانوي', 'Grade 12'), LL('الصف الثالث الإعدادي', 'Grade 9')];
  const SUBJECTS = () => [LL('رياضيات', 'Mathematics'), LL('رياضيات تطبيقية', 'Applied mathematics'), LL('إحصاء', 'Statistics')];
  const COVERS = [['#3B3FD8', '#0E9F9A'], ['#7C3AED', '#DB2777'], ['#0E9F9A', '#15803D'], ['#B45309', '#DC2626'], ['#0369A1', '#38BDF8'], ['#BE185D', '#F59E0B'], ['#1E3A5F', '#C08A2E'], ['#475569', '#94A3B8']];
  const notFound = (what, back) => ({ html: `<div class="card">${UI.empty({ icon: 'search', title: tt(`${what[0]} غير موجود`, `${what[1]} not found`), text: tt('ممكن يكون اتمسح أو الرابط غلط.', 'It may have been deleted, or the link is wrong.'), action: `<a class="btn btn-primary" href="${back}">${tt('رجوع', 'Go back')}</a>` })}</div>`, title: tt('غير موجود', 'Not found') });
  const payBadge = (sid) => UI.badge(DB.payStatus(sid));

  // ======================================================================
  // shared: add-student modal (dashboard + students list)
  // ======================================================================
  const addStudentModal = (preset = {}) => {
    const courses = myCourses().filter(c => c.status !== 'archived');
    const groups = DB.groups(T1);
    UI.modal({
      title: tt('إضافة طالب جديد', 'Add a new student'), size: 'lg',
      body: `<form data-submit="tc-add-student" id="tc-add-student-form" novalidate>
        <div class="form-grid">
          ${fld('name', tt('اسم الطالب', 'Student name') + ' *', `<input class="input" name="name" placeholder="${tt('مثال: أحمد محمود', 'e.g. Ahmed Mahmoud')}">`, { err: tt('اكتب اسم الطالب (3 حروف على الأقل)', 'Enter the student name (at least 3 letters)') })}
          ${fld('phone', tt('موبايل الطالب', 'Student mobile') + ' *', `<input class="input ltr" name="phone" inputmode="tel" placeholder="01xxxxxxxxx" style="text-align:start;width:100%">`, { hint: tt('رقم مصري 11 رقم يبدأ بـ 010/011/012/015', 'Egyptian 11-digit number starting 010/011/012/015'), err: tt('رقم موبايل غير صحيح — لازم 11 رقم ويبدأ بـ 01', 'Invalid mobile — must be 11 digits starting with 01') })}
          ${fld('parentPhone', tt('موبايل ولي الأمر', 'Parent mobile'), `<input class="input ltr" name="parentPhone" inputmode="tel" placeholder="01xxxxxxxxx" style="text-align:start;width:100%">`, { hint: tt('هيوصله تقرير الواتساب', 'Receives the WhatsApp reports'), err: tt('رقم ولي الأمر غير صحيح', 'Invalid parent number') })}
          ${fld('relation', tt('صلة القرابة', 'Relation'), `<select class="select" name="relation">${opt('father', tt('الأب', 'Father'), true)}${opt('mother', tt('الأم', 'Mother'))}${opt('guardian', tt('ولي أمر آخر', 'Other guardian'))}</select>`)}
          ${fld('course', tt('الكورس', 'Course') + ' *', `<select class="select" name="course">${courses.map(c => opt(c.id, L(c.title), c.id === (preset.course || 'co1'))).join('')}</select>`, { hint: tt('الطالب هيتسجل بدون دفع — هيظهر «غير مدفوع» لحد ما تسجل دفعة', 'Enrolled without payment — shows as “Unpaid” until you record one') })}
          ${fld('place', tt('مكان الحضور', 'Place'), `<select class="select" name="place">${placeOptions(preset.place || 'c1')}</select>`)}
          ${fld('group', tt('المجموعة', 'Group'), `<select class="select" name="group">${opt('', tt('بدون مجموعة (أونلاين فقط)', 'No group (online only)'))}${groups.map(g => opt(g.id, `${L(g.name)} — ${DB.placeName(g.place)}`, g.id === preset.group)).join('')}</select>`, { err: tt('المجموعة دي في مكان مختلف عن مكان الطالب', 'That group is at a different place from the student') })}
          ${fld('grade', tt('الصف الدراسي', 'Grade'), `<select class="select" name="grade">${GRADES().map(g => opt(g.en, L(g), g.en === 'Grade 12')).join('')}</select>`)}
        </div>
        <div class="alert alert-info small">${UI.icon('whatsapp')}<div>${tt('بعد الحفظ هتقدر تبعت للطالب رابط تفعيل الحساب على واتساب.', 'After saving you can send the student an activation link on WhatsApp.')}</div></div>
      </form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="tc-submit-form" data-form="tc-add-student-form">${UI.icon('user-plus')}${tt('إضافة الطالب', 'Add student')}</button>`,
    });
  };
  App.action('tc-submit-form', (el) => { const f = document.getElementById(el.dataset.form); if (f) { if (el.dataset.intent && f.elements.intent) f.elements.intent.value = el.dataset.intent; f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); } });
  App.action('tc-add-student-open', (el) => addStudentModal({ course: el.dataset.course, group: el.dataset.group, place: el.dataset.place }));

  /** validates & creates a student; returns {ok, errors, student} — pure enough to smoke-test */
  const createStudent = (data) => {
    const errors = {};
    const name = String(data.name || '').trim();
    const phone = String(data.phone || '').replace(/\s+/g, '');
    const parentPhone = String(data.parentPhone || '').replace(/\s+/g, '');
    if (name.length < 3) errors.name = 1;
    if (!isPhone(phone)) errors.phone = 1;
    else if (App.state.students.some(s => s.phone === phone)) errors.phone = tt('الرقم ده مسجل لطالب تاني', 'This number belongs to another student');
    if (parentPhone && !isPhone(parentPhone)) errors.parentPhone = 1;
    const g = data.group ? DB.group(data.group) : null;
    if (g && g.place !== data.place) errors.group = 1;
    const c = DB.course(data.course);
    if (!c) errors.course = tt('اختار كورس', 'Pick a course');
    if (Object.keys(errors).length) return { ok: false, errors };
    const today = App.state.today;
    const rel = { father: LL('الأب', 'Father'), mother: LL('الأم', 'Mother'), guardian: LL('ولي الأمر', 'Guardian') }[data.relation] || LL('الأب', 'Father');
    const idx = App.state.students.length;
    const colors = ['#3B3FD8', '#0E9F9A', '#D9480F', '#7C3AED', '#0369A1', '#BE185D', '#15803D', '#B45309'];
    const grade = GRADES().find(x => x.en === data.grade) || c.grade;
    const s = {
      id: nextId('s', App.state.students), name: LL(name, name), gender: data.relation === 'mother' ? 'f' : 'm', phone,
      email: '', parent: { phone: parentPhone || '', relation: rel }, grade, place: data.place || 'online', groups: g ? [g.id] : [], status: 'active',
      joined: today, lastActive: today + 'T12:00', color: colors[idx % colors.length], notes: [], wallet: 0, walletMoves: [], devices: [], card: 'FSL-' + (4100 + idx),
      enrollments: [{ courseId: c.id, since: today, expires: c.saleType === 'monthly' ? '2026-12-31' : c.availability.end, progress: 0, done: [], lastLesson: null }],
    };
    App.state.students.push(s);
    App.save();
    return { ok: true, student: s };
  };
  App.submit('tc-add-student', (data, form) => {
    clearErrs(form);
    const r = createStudent(data);
    if (!r.ok) { Object.entries(r.errors).forEach(([k, v]) => setErr(form, k, typeof v === 'string' ? v : '')); UI.toast(tt('راجع الحقول المعلَّمة بالأحمر', 'Check the fields marked in red'), 'error'); return; }
    UI.closeModal();
    UI.toast(tt(`تمت إضافة ${H(L(r.student.name))} — حالة الدفع: غير مدفوع`, `${H(L(r.student.name))} added — payment status: unpaid`), 'success');
    App.go('#/t/students/' + r.student.id);
  });

  // ======================================================================
  // DASHBOARD
  // ======================================================================
  const PERIODS = () => [{ key: '7d', label: tt('7 أيام', '7 days'), days: 7 }, { key: '30d', label: tt('30 يوم', '30 days'), days: 30 }, { key: '90d', label: tt('3 شهور', '3 months'), days: 90 }];
  App.action('tc-period', (el) => { App.state.session.tcPeriod = el.dataset.key; App.save(); App.rerender(); });

  App.route('/t/dashboard', () => {
    const me = DB.me(); const place = pf(); const today = App.state.today;
    const period = PERIODS().find(p => p.key === (App.state.session.tcPeriod || '30d')) || PERIODS()[1];
    const from = addDays(today, -period.days + 1);
    const studs = studentsOf(place);
    const active = DB.activeStudents().filter(s => place === 'all' || s.place === place);
    const published = myCourses().filter(c => c.status === 'published').length;
    const drafts = myCourses().filter(c => c.status === 'draft').length;
    const rev = DB.revenueByMonth(place); const sales = rev.reduce((a, p) => a + p.v, 0);
    const salesPeriod = netRevenue(DB.tx({ place }).filter(t => t.date.slice(0, 10) >= from));
    const newPeriod = studs.filter(s => s.joined >= from).length;
    const dues = studs.reduce((a, s) => a + DB.totalDue(s.id), 0);
    const overdue = studs.filter(s => s.status === 'active' && ['unpaid', 'partial'].includes(DB.payStatus(s.id)));
    const pendingR = DB.pendingReceipts().filter(r => { const s = DB.student(r.studentId); return place === 'all' || (s && s.place === place); });
    const essays = DB.examResults('e2').filter(r => r.status === 'needsGrading').length;
    const shiftsWaiting = App.state.shifts.filter(s => s.status === 'submitted');
    const att = DB.overallAttendance(place);
    const placeLabel = place === 'all' ? tt('كل الأماكن', 'All places') : DB.placeName(place);

    const alerts = [];
    if (pendingR.length) alerts.push({ icon: 'receipt', tone: 'warning', title: tt(`${pendingR.length} إيصالات تحتاج مراجعة`, `${pendingR.length} receipts need review`), sub: tt('مش محسوبة كمدفوع لحد ما توافق', 'Not counted as paid until approved'), href: '#/t/payments?tab=receipts' });
    if (overdue.length) alerts.push({ icon: 'alert', tone: 'danger', title: tt(`${overdue.length} طالب عليهم مستحقات متأخرة`, `${overdue.length} students overdue on payment`), sub: tt('إجمالي المتبقي ', 'Total outstanding ') + App.money(overdue.reduce((a, s) => a + DB.totalDue(s.id), 0)), href: '#/t/payments?tab=dues' });
    if (essays) alerts.push({ icon: 'edit', tone: 'info', title: tt(`${essays} إجابات مقالية تنتظر التصحيح`, `${essays} essay answers awaiting grading`), sub: L(DB.exam('e2').title), href: '#/t/exams/e2/results' });
    shiftsWaiting.forEach(sh => alerts.push({ icon: 'cash', tone: 'teal', title: tt(`وردية ${L(DB.staff(sh.staffId).name)} بانتظار تأكيدك`, `${L(DB.staff(sh.staffId).name)}’s shift awaits your confirmation`), sub: `${App.money(sh.cash)} · ${DB.placeName(sh.place)} · ${App.dateShort(sh.date)}`, href: '#/t/assistant?tab=shifts' }));
    const toneBg = { warning: ['var(--warning-bg)', 'var(--warning)'], danger: ['var(--danger-bg)', 'var(--danger)'], info: ['var(--info-bg)', 'var(--info)'], teal: ['var(--teal-50)', 'var(--teal)'] };

    const todays = DB.todaySessions({ teacherId: T1, place });
    const lastTx = txSorted(DB.tx({ place })).slice(0, 6);
    const newest = studs.slice().sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5);
    const weeks = DB.enrollmentsByWeek().map(w => { const v = studs.filter(s => s.joined >= w.from && s.joined <= w.to).length; return { label: App.dateShort(w.to), value: v, tip: `${App.dateShort(w.from)} – ${App.dateShort(w.to)}: ${v} ${tt('طالب جديد', 'new students')}` }; });

    const html = `
      <div class="tc-hello">
        <div><h1>${tt(`أهلًا يا ${L(me.short)} 👋`, `Welcome back, ${L(me.short)} 👋`)}</h1>
          <div class="tc-date">${UI.icon('calendar')}${App.weekday(today, true)}، ${App.date(today, { day: 'numeric', month: 'long', year: 'numeric' })} · ${tt(`عندك ${todays.length} حصة النهارده`, `${todays.length} session(s) today`)}</div></div>
        <div class="col gap-6" style="align-items:flex-end">
          <div class="tc-filters">
            <div class="chips">${['all', 'online', 'c1', 'c2'].map(p => `<button class="chip ${place === p ? 'active' : ''}" data-action="set-place" data-place="${p}">${p === 'all' ? tt('الكل', 'All') : `<span class="place-dot" style="background:${DB.place(p).color};margin:0"></span>${DB.placeName(p)}`}</button>`).join('')}</div>
            ${UI.seg(PERIODS().map(p => ({ key: p.key, label: p.label })), period.key, 'tc-period')}
          </div>
          <span class="tc-period-note">${tt(`الفترة (${period.label}) بتأثر على «المبيعات الجديدة» و«طلاب جدد» — الرسوم البيانية بتعرض الترم كله`, `Period (${period.label}) drives “new sales” and “new students” — charts show the whole term`)}</span>
        </div>
      </div>

      <div class="section-title" style="margin-top:0"><h2>${tt('محتاج منك إجراء', 'Needs your action')}</h2><span class="muted small">${placeLabel}</span></div>
      ${alerts.length ? `<div class="tc-alerts">${alerts.map(a => `<a class="tc-alert" href="${a.href}"><span class="ta-ic" style="background:${toneBg[a.tone][0]};color:${toneBg[a.tone][1]}">${UI.icon(a.icon)}</span><span class="grow"><b>${a.title}</b><small>${H(a.sub)}</small></span><span class="ta-go">${UI.icon('chevron-left')}</span></a>`).join('')}</div>`
        : UI.alert('success', tt('كله تمام! 🎉', 'All caught up! 🎉'), tt('مفيش حاجة مستنياك دلوقتي.', 'Nothing is waiting for you right now.'))}

      <div class="grid-4 mt-24">
        ${UI.stat({ label: tt('إجمالي الطلاب', 'Total students'), value: App.num(studs.length), sub: placeLabel, icon: 'users', href: '#/t/students' + (place !== 'all' ? '?place=' + place : '') })}
        ${UI.stat({ label: tt('طلاب نشطين', 'Active students'), value: App.num(active.length), sub: tt('دخلوا آخر 14 يوم', 'Seen in the last 14 days'), icon: 'zap', tone: 'teal' })}
        ${UI.stat({ label: tt('كورسات منشورة', 'Published courses'), value: App.num(published), sub: drafts ? tt(`+ ${drafts} مسودة`, `+ ${drafts} draft`) : '', icon: 'book', href: '#/t/courses' })}
        ${UI.stat({ label: tt('طلاب جدد', 'New students'), value: App.num(newPeriod), sub: tt(`آخر ${period.label}`, `Last ${period.label}`), icon: 'user-plus', tone: 'success' })}
        ${UI.stat({ label: tt('المبيعات (الترم)', 'Sales (term)'), value: App.money(sales), sub: tt(`${App.money(salesPeriod)} آخر ${period.label} · صافي بعد الاسترداد`, `${App.money(salesPeriod)} in last ${period.label} · net of refunds`), icon: 'wallet', tone: 'success', href: '#/t/payments?tab=transactions' })}
        ${UI.stat({ label: tt('مستحقات متبقية', 'Outstanding dues'), value: App.money(dues), sub: tt('المعلّق (إيصالات) مش محسوب مدفوع', 'Pending receipts not counted as paid'), icon: 'alert', tone: 'danger', href: '#/t/payments?tab=dues' })}
        ${UI.stat({ label: tt('نسبة حضور الحصص', 'Class attendance'), value: App.pct(att), sub: tt('حضور فعلي في الحصص — مش مشاهدة فيديو', 'Physical/live class attendance — not video views'), icon: 'check-square', tone: att < 75 ? 'warning' : 'teal', href: '#/t/attendance?tab=report' })}
        ${UI.stat({ label: tt('متوسط الدرجات', 'Average score'), value: App.pct(DB.avgScorePct()), sub: tt('كل الامتحانات المصححة', 'All graded exams'), icon: 'trophy', tone: 'warning', href: '#/t/exams' })}
      </div>

      <div class="split mt-24">
        ${card(tt('الإيرادات الشهرية', 'Monthly revenue'), UI.barChart(rev.map(p => ({ label: UI.monthLabel(p.m) + (p.m === today.slice(0, 7) ? ' ' + tt('(حتى الآن)', '(to date)') : ''), value: Math.max(0, p.v), tip: `${UI.monthLabel(p.m)}${p.m === today.slice(0, 7) ? ' ' + tt('حتى الآن', 'to date') : ''}: ${App.money(p.v)}` })), { format: App.money }), { sub: `${placeLabel} · ${tt('الإجمالي', 'Total')} ${App.money(sales)}`, actions: `<a class="btn btn-ghost btn-sm" href="#/t/reports?tab=revenue">${tt('التقرير الكامل', 'Full report')}</a>` })}
        ${card(tt('حصص النهارده', 'Today’s sessions'), todays.length ? `<div class="col gap-16">${todays.map(ses => { const g = DB.group(ses.groupId); const n = DB.groupStudents(g.id).length; const marked = Object.keys(ses.attendance).length; const asst = g.assistantId && DB.staff(g.assistantId) ? L(DB.staff(g.assistantId).name) : '—'; return `
            <div class="tc-session"><div class="ts-time"><b>${App.time(ses.time).split(' ')[0]}</b><small>${App.time(ses.time).split(' ')[1]}</small></div>
              <div class="grow"><b style="display:block">${H(L(g.name))}</b><div class="row gap-6 wrap mt-4">${UI.placeChip(ses.place)}<span class="tag">${roomName(ses.place, ses.roomId)}</span>${UI.badge(ses.status)}</div>
              <div class="muted small mt-4">${tt(`${n} طالب · ${marked ? marked + ' متسجل حضورهم' : 'لسه مفيش حضور'} · المساعد: ${asst}`, `${n} students · ${marked ? marked + ' marked' : 'no attendance yet'} · Assistant: ${asst}`)}</div></div>
              <div class="col gap-6" style="min-width:150px"><button class="btn btn-primary btn-sm" data-action="go" data-href="#/t/attendance?session=${ses.id}">${UI.icon('check-square')}${tt('سجل الحضور', 'Record attendance')}</button><button class="btn btn-outline btn-sm" data-action="go" data-href="#/t/assistant">${UI.icon('scan')}${tt('وضع المساعد', 'Assistant mode')}</button></div></div>`; }).join('')}</div>`
          : UI.empty({ icon: 'calendar', title: tt('مفيش حصص النهارده', 'No sessions today'), text: placeLabel, action: `<a class="btn btn-outline btn-sm" href="#/t/groups?tab=calendar">${tt('افتح الجدول', 'Open schedule')}</a>` }), { actions: `<a class="btn btn-ghost btn-sm" href="#/t/groups?tab=calendar">${tt('الجدول', 'Schedule')}</a>` })}
      </div>

      <div class="split mt-16">
        ${card(tt('الطلاب الجدد أسبوعيًا', 'New enrollments per week'), UI.lineChart(weeks), { sub: tt('آخر 10 أسابيع', 'Last 10 weeks') + ' · ' + placeLabel })}
        ${card(tt('إجراءات سريعة', 'Quick actions'), `<div class="tc-qa">
            ${[['plus', '#EEF0FF', '#3B3FD8', tt('إضافة كورس', 'Add course'), 'go', '#/t/courses/new'],
               ['user-plus', '#ECFDF3', '#15803D', tt('إضافة طالب', 'Add student'), 'tc-add-student-open', ''],
               ['clipboard', '#FFF1E6', '#C2410C', tt('إنشاء امتحان', 'Create exam'), 'go', '#/t/exams/e5/builder'],
               ['check-square', '#E6F7F6', '#0E9F9A', tt('تسجيل حضور', 'Record attendance'), 'go', '#/t/attendance'],
               ['ticket', '#F4EFFF', '#6D28D9', tt('توليد أكواد', 'Generate codes'), 'go', '#/t/payments?tab=codes'],
               ['whatsapp', '#E8FBEF', '#128C7E', tt('رسالة واتساب', 'WhatsApp message'), 'go', '#/t/whatsapp']].map(q => `<button data-action="${q[4]}" ${q[5] ? `data-href="${q[5]}"` : ''}><span class="qa-ic" style="background:${q[1]};color:${q[2]}">${UI.icon(q[0])}</span>${q[3]}</button>`).join('')}
          </div>`)}
      </div>

      <div class="split mt-16">
        ${card(tt('آخر المدفوعات', 'Latest payments'), lastTx.length ? `<ul class="list">${lastTx.map(tx => { const s = DB.student(tx.studentId); const c = DB.course(tx.courseId); return `<li>${s ? UI.stuAvatar(s, 'sm') : ''}<div class="grow"><b style="display:block;font-weight:600">${s ? `<a href="#/t/students/${s.id}" style="color:inherit">${H(L(s.name))}</a>` : '—'}</b><small class="muted">${c ? H(L(c.title)) : ''} · ${UI.methodLabel(tx.method)} · ${App.ago(tx.date)}</small></div>
            <div class="col gap-4" style="align-items:flex-end"><b class="num ${tx.status === 'pending' ? 'tc-pending-amt' : ''}" style="${tx.status === 'refunded' ? 'color:#6D28D9' : tx.status === 'failed' ? 'color:var(--muted);text-decoration:line-through' : ''}">${tx.status === 'refunded' ? '−' : ''}${App.money(tx.amount)}</b>${UI.badge(tx.status)}${tx.status === 'pending' ? `<small class="muted">${tt('غير محسوب بعد', 'not counted yet')}</small>` : ''}</div></li>`; }).join('')}</ul>` : UI.empty({ icon: 'wallet', title: tt('مفيش مدفوعات', 'No payments yet') }), { pad: false, actions: `<a class="btn btn-ghost btn-sm" href="#/t/payments?tab=transactions">${tt('كل العمليات', 'All transactions')}</a>` })}
        ${card(tt('أحدث الطلاب', 'Latest students'), newest.length ? `<ul class="list">${newest.map(s => `<li>${UI.stuAvatar(s, 'sm')}<div class="grow"><a href="#/t/students/${s.id}" style="color:inherit;font-weight:600">${H(L(s.name))}</a><small class="muted" style="display:block">${tt('انضم', 'Joined')} ${App.ago(s.joined)}</small></div>${UI.placeChip(s.place)}${payBadge(s.id)}</li>`).join('')}</ul>` : UI.empty({ icon: 'users', title: tt('مفيش طلاب هنا', 'No students here') }), { pad: false, actions: `<a class="btn btn-ghost btn-sm" href="#/t/students">${tt('كل الطلاب', 'All students')}</a>` })}
      </div>`;
    return { html, title: tt('الرئيسية', 'Dashboard') };
  }, { layout: 'teacher', nav: 'dashboard' });

  // ======================================================================
  // COURSES — list
  // ======================================================================
  const priceLabel = (c) => c.saleType === 'free' ? tt('مجاني', 'Free') : c.saleType === 'monthly' ? `${App.money(c.price)} / ${tt('شهر', 'month')}` : c.saleType === 'perLecture' ? `${App.money(c.lecturePrice || 0)} / ${tt('محاضرة', 'lecture')} · ${tt('الباقة', 'bundle')} ${App.money(c.price)}` : App.money(c.price);
  const courseMenu = (c) => `<div style="position:relative"><button class="btn btn-ghost btn-sm btn-icon" data-action="dd" data-dd="dd-co-${c.id}" aria-label="${tt('إجراءات', 'Actions')}">${UI.icon('more')}</button>
    <div class="dropdown hidden" id="dd-co-${c.id}" style="min-width:210px">
      <button class="dd-item" data-action="go" data-href="#/t/courses/${c.id}">${UI.icon('eye')}${tt('عرض', 'View')}</button>
      <button class="dd-item" data-action="go" data-href="#/t/courses/${c.id}/edit">${UI.icon('edit')}${tt('تعديل', 'Edit')}</button>
      <button class="dd-item" data-action="go" data-href="#/t/courses/${c.id}/builder">${UI.icon('layers')}${tt('محتوى الكورس (Builder)', 'Course builder')}</button>
      <button class="dd-item" data-action="tc-course-dup" data-id="${c.id}">${UI.icon('copy')}${tt('نسخ كمسودة', 'Duplicate as draft')}</button>
      <div class="dd-sep"></div>
      ${c.status === 'archived' ? `<button class="dd-item" data-action="tc-course-restore" data-id="${c.id}">${UI.icon('refresh')}${tt('استرجاع كمسودة', 'Restore as draft')}</button>` : `<button class="dd-item" data-action="tc-course-archive" data-id="${c.id}" style="color:var(--danger)">${UI.icon('archive')}${tt('أرشفة', 'Archive')}</button>`}
    </div></div>`;

  App.route('/t/courses', (ctx) => {
    const st = ctx.query.status || 'all'; const view = ctx.query.view || App.state.session.tcCourseView || 'grid';
    const all = myCourses();
    const list = all.filter(c => st === 'all' || c.status === st).sort((a, b) => b.created.localeCompare(a.created));
    const counts = { all: all.length, published: 0, draft: 0, archived: 0 }; all.forEach(c => counts[c.status] = (counts[c.status] || 0) + 1);
    const searchKey = (c) => H((L(c.title) + ' ' + L(c.subject) + ' ' + L(c.grade) + ' ' + c.title.ar + ' ' + c.title.en).toLowerCase());
    const grid = `<div class="grid-auto" id="tc-course-items">${list.map(c => `
      <div class="card tc-ccard" data-tc-search="${searchKey(c)}">
        <a href="#/t/courses/${c.id}" style="text-decoration:none;position:relative;display:block">${UI.courseCover(c, `<span class="tc-cover-badge">${UI.badge(c.status)}</span>`)}</a>
        <div class="tc-cbody">
          <div class="row between top"><h3><a href="#/t/courses/${c.id}">${H(L(c.title))}</a></h3>${courseMenu(c)}</div>
          <div class="muted small">${H(L(c.subject))} · ${H(L(c.grade))}</div>
          <div class="tc-cmeta"><span>${UI.icon('users')}${App.num(DB.courseStudents(c.id).length)} ${tt('طالب', 'students')}</span><span>${UI.icon('layers')}${DB.lessons(c.id).length} ${tt('درس', 'lessons')}</span><span>${UI.icon('calendar')}${App.date(c.created)}</span></div>
          <div class="row between wrap mt-4" style="margin-top:auto"><b class="num">${priceLabel(c)}</b><span class="tag">${UI.saleTypeLabel(c.saleType)}</span></div>
          ${c.hidden ? `<span class="muted small">${ic('eye-off')} ${tt('مخفي من موقعك', 'Hidden from your site')}</span>` : ''}
        </div>
      </div>`).join('')}</div>`;
    const table = `<div class="card" id="tc-course-items">${UI.table({
      cols: [
        { label: tt('الكورس', 'Course'), main: true, render: c => `<div class="cell-user" data-tc-search="${searchKey(c)}"><span class="avatar" style="border-radius:10px;background:linear-gradient(135deg,${c.cover[0]},${c.cover[1]})">${UI.icon(c.icon || 'book').replace('<svg', '<svg style="width:18px;height:18px"')}</span><div><b>${H(L(c.title))}</b><small>${H(L(c.subject))} · ${H(L(c.grade))}</small></div></div>` },
        { label: tt('الطلاب', 'Students'), render: c => App.num(DB.courseStudents(c.id).length) },
        { label: tt('السعر', 'Price'), render: c => `<span class="num">${priceLabel(c)}</span>` },
        { label: tt('نوع البيع', 'Sale type'), render: c => UI.saleTypeLabel(c.saleType) },
        { label: t('common.status'), render: c => UI.badge(c.status) },
        { label: tt('تاريخ الإنشاء', 'Created'), render: c => App.date(c.created) },
        { label: '', render: c => courseMenu(c) },
      ], rows: list, rowHref: c => `#/t/courses/${c.id}`, empty: ' ',
    })}</div>`;
    const empty = UI.empty({ icon: 'book', title: st === 'all' ? tt('لسه معندكش كورسات', 'No courses yet') : tt('مفيش كورسات بالحالة دي', 'No courses with this status'), text: tt('جرّب تغيّر الفلتر أو اعمل كورس جديد.', 'Try another filter or create a new course.'), action: `<a class="btn btn-primary" href="#/t/courses/new">${UI.icon('plus')}${tt('كورس جديد', 'New course')}</a>` });
    const html = `${UI.pageHead({ title: tt('الكورسات', 'Courses'), sub: tt('أنشئ كورساتك ورتب محتواها وحدد طريقة البيع.', 'Create courses, arrange their content and choose how to sell them.'), actions: `<a class="btn btn-primary" href="#/t/courses/new">${UI.icon('plus')}${tt('كورس جديد', 'New course')}</a>` })}
      <div class="row between wrap mb-16">
        <div class="chips">${[['all', tt('الكل', 'All')], ['published', tt('منشور', 'Published')], ['draft', tt('مسودة', 'Draft')], ['archived', tt('مؤرشف', 'Archived')]].map(([k, l]) => `<button class="chip ${st === k ? 'active' : ''}" data-action="tc-set-query" data-key="status" data-val="${k}">${l} <span class="muted-2" style="${st === k ? 'color:#fff;opacity:.8' : ''}">${counts[k] || 0}</span></button>`).join('')}</div>
        <div class="row gap-6 wrap"><div class="search" style="min-width:220px">${UI.icon('search')}<input class="input" id="tc-course-q" placeholder="${tt('ابحث باسم الكورس أو المادة…', 'Search by course or subject…')}" data-change="tc-course-search"></div>
          ${UI.seg([{ key: 'grid', label: UI.icon('grid').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:middle"') }, { key: 'list', label: UI.icon('list').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:middle"') }], view, 'tc-course-view')}</div>
      </div>
      ${list.length ? (view === 'list' ? table : grid) : ''}
      <div id="tc-course-empty" class="card ${list.length ? 'hidden' : ''}">${list.length ? UI.empty({ icon: 'search', title: t('common.noResults'), text: tt('مفيش كورس بالاسم ده.', 'No course matches that search.') }) : empty}</div>`;
    return { html, title: tt('الكورسات', 'Courses') };
  }, { layout: 'teacher', nav: 'courses' });

  App.action('tc-set-query', (el) => App.setQuery({ [el.dataset.key]: el.dataset.val === 'all' ? null : el.dataset.val }));
  App.action('tc-course-view', (el) => { App.state.session.tcCourseView = el.dataset.key; App.save(); App.setQuery({ view: el.dataset.key }); });
  App.change('tc-course-search', (el) => {
    const q = el.value.trim().toLowerCase(); let shown = 0;
    document.querySelectorAll('#tc-course-items [data-tc-search]').forEach(n => {
      const hit = !q || n.dataset.tcSearch.includes(q); const box = n.closest('tr') || n; box.classList.toggle('hidden', !hit); if (hit) shown++;
    });
    const items = document.getElementById('tc-course-items'); const empty = document.getElementById('tc-course-empty');
    if (items) items.classList.toggle('hidden', shown === 0);
    if (empty && items) empty.classList.toggle('hidden', shown > 0);
  });
  const duplicateCourse = (id) => {
    const c = DB.course(id); if (!c) return null;
    const copy = JSON.parse(JSON.stringify(c));
    copy.id = nextId('co', App.state.courses); copy.status = 'draft'; copy.hidden = true; copy.created = App.state.today;
    copy.title = LL(c.title.ar + ' (نسخة)', c.title.en + ' (copy)');
    copy.modules.forEach(m => { m.id = DB.uid('m'); m.lessons.forEach(l => { l.id = DB.uid('l'); }); });
    App.state.courses.push(copy); App.save(); return copy;
  };
  App.action('tc-course-dup', (el) => { UI.closeDropdowns(); const c = duplicateCourse(el.dataset.id); if (!c) return; App.rerender(); UI.toast(tt(`اتعملت نسخة «${H(L(c.title))}» كمسودة`, `Created “${H(L(c.title))}” as a draft`), 'success'); });
  App.action('tc-course-archive', (el) => {
    UI.closeDropdowns(); const c = DB.course(el.dataset.id); if (!c) return; const n = DB.courseStudents(c.id).length;
    UI.confirm({ title: tt('أرشفة الكورس؟', 'Archive this course?'), body: tt(`«${H(L(c.title))}» هيختفي من موقعك ومش هيتباع تاني. الطلاب المشتركين (${n}) هيفضل عندهم وصول لحد انتهاء اشتراكهم.`, `“${H(L(c.title))}” will be hidden from your site and can’t be bought. The ${n} enrolled students keep access until their subscription ends.`), ok: tt('أرشفة', 'Archive'), danger: true,
      onOk: () => { c.status = 'archived'; c.hidden = true; App.save(); App.rerender(); UI.toast(tt('تمت أرشفة الكورس', 'Course archived'), 'success'); } });
  });
  App.action('tc-course-restore', (el) => { UI.closeDropdowns(); const c = DB.course(el.dataset.id); if (!c) return; c.status = 'draft'; App.save(); App.rerender(); UI.toast(tt('تم استرجاع الكورس كمسودة', 'Course restored as a draft'), 'success'); });

  // ======================================================================
  // COURSES — create / edit form
  // ======================================================================
  const SALE = () => [
    { key: 'free', icon: 'gift', label: tt('مجاني', 'Free'), sub: tt('مناسب للكورسات التعريفية', 'Great for intro courses') },
    { key: 'full', icon: 'book', label: tt('كورس كامل', 'Full course'), sub: tt('دفعة واحدة لكل المحتوى', 'One payment, all content') },
    { key: 'monthly', icon: 'calendar', label: tt('اشتراك شهري', 'Monthly subscription'), sub: tt('يتجدد كل شهر', 'Renews every month') },
    { key: 'perLecture', icon: 'play-circle', label: tt('بالمحاضرة', 'Per lecture'), sub: tt('كل محاضرة بسعر + باقة', 'Price per lecture + bundle') },
  ];
  const courseForm = (ctx, c) => {
    const isNew = !c;
    const v = c || { title: LL('', ''), desc: LL('', ''), cover: COVERS[0], grade: LL('الصف الثالث الثانوي', 'Grade 12'), subject: LL('رياضيات', 'Mathematics'), saleType: 'full', price: '', lecturePrice: '', availability: { start: App.state.today, end: '2027-06-30' }, hidden: false, places: ['online', 'c1', 'c2'], icon: 'book' };
    const places = v.places || DB.me().places;
    const crumbs = [{ label: tt('الكورسات', 'Courses'), href: '#/t/courses' }].concat(isNew ? [{ label: tt('كورس جديد', 'New course') }] : [{ label: H(L(c.title)), href: '#/t/courses/' + c.id }, { label: tt('تعديل', 'Edit') }]);
    const html = `${UI.pageHead({ title: isNew ? tt('كورس جديد', 'New course') : tt('تعديل الكورس', 'Edit course'), sub: isNew ? tt('ابدأ بالأساسيات — المحتوى هتضيفه في الخطوة الجاية.', 'Start with the basics — you’ll add content in the next step.') : H(L(c.title)), crumbs })}
      <form data-submit="tc-course-save" id="tc-course-form" novalidate>
        <input type="hidden" name="id" value="${isNew ? '' : c.id}"><input type="hidden" name="intent" value="draft"><input type="hidden" name="cover" value="${v.cover.join(',')}">
        <div id="tc-cf-alert"></div>
        <div class="split">
          <div class="col gap-16">
            ${card(tt('معلومات الكورس', 'Course info'), `
              ${fld('title', tt('اسم الكورس', 'Course title') + ' *', `<input class="input" name="title" value="${H(L(v.title))}" placeholder="${tt('مثال: مراجعة نهائية تفاضل وتكامل', 'e.g. Final calculus revision')}">`, { err: tt('اكتب اسم واضح للكورس (3 حروف على الأقل)', 'Enter a clear title (at least 3 characters)') })}
              ${fld('desc', tt('الوصف', 'Description'), `<textarea class="textarea" name="desc" placeholder="${tt('الكورس ده هيفيد الطالب في إيه؟', 'What will students get from this course?')}">${H(L(v.desc))}</textarea>`, { hint: tt('بيظهر في صفحة الكورس على موقعك', 'Shown on the course page of your site') })}
              <div class="form-grid">
                ${fld('grade', tt('الصف الدراسي', 'Grade') + ' *', `<select class="select" name="grade">${opt('', tt('اختار…', 'Choose…'))}${GRADES().map(g => opt(g.en, L(g), g.en === v.grade.en)).join('')}</select>`, { err: tt('اختار الصف', 'Choose a grade') })}
                ${fld('subject', tt('المادة', 'Subject') + ' *', `<select class="select" name="subject">${opt('', tt('اختار…', 'Choose…'))}${SUBJECTS().map(g => opt(g.en, L(g), g.en === v.subject.en)).join('')}</select>`, { err: tt('اختار المادة', 'Choose a subject') })}
              </div>`)}
            ${card(tt('طريقة البيع والسعر', 'Pricing'), `
              <div class="radio-cards mb-16" data-f="saleType">${SALE().map(s => `<label class="radio-card ${v.saleType === s.key ? 'active' : ''}"><input type="radio" class="hidden" name="saleType" value="${s.key}" ${v.saleType === s.key ? 'checked' : ''} data-change="tc-cf-sale"><span class="rc-ic">${UI.icon(s.icon)}</span><span><b style="display:block">${s.label}</b><small class="muted">${s.sub}</small></span></label>`).join('')}</div>
              <div class="form-grid">
                ${fld('price', `<span id="tc-price-label">${v.saleType === 'perLecture' ? tt('سعر الباقة الكاملة', 'Full bundle price') : v.saleType === 'monthly' ? tt('السعر الشهري', 'Monthly price') : tt('السعر', 'Price')}</span>`, `<div class="input-group"><input class="input num" type="number" min="0" name="price" value="${v.saleType === 'free' ? '' : H(v.price)}" ${v.saleType === 'free' ? 'disabled' : ''} placeholder="0"><span class="addon">${tt('ج.م', 'EGP')}</span></div>`, { err: tt('اكتب سعر أكبر من صفر', 'Enter a price above zero'), hint: `<span id="tc-price-hint">${v.saleType === 'free' ? tt('الكورس مجاني — مفيش سعر', 'Free course — no price') : ''}</span>` })}
                ${fld('lecturePrice', tt('سعر المحاضرة الواحدة', 'Single lecture price'), `<div class="input-group"><input class="input num" type="number" min="0" name="lecturePrice" value="${H(v.lecturePrice || '')}" placeholder="80"><span class="addon">${tt('ج.م', 'EGP')}</span></div>`, { cls: v.saleType === 'perLecture' ? '' : 'hidden', err: tt('اكتب سعر المحاضرة', 'Enter the lecture price'), hint: tt('ممكن تغيّر سعر كل محاضرة من الـ Builder', 'You can override each lecture’s price in the builder') })}
              </div>
              ${fld('coupon', tt('الكوبونات', 'Coupons'), `<div class="row gap-6 wrap">${App.state.coupons.map(cp => `<span class="tag mono">${cp.code} · ${cp.pct ? cp.pct + '%' : App.money(cp.amount)}</span>`).join('')}</div>`, { hint: tt('الكوبونات العامة بتشتغل على كل الكورسات المدفوعة', 'Global coupons apply to all paid courses') })}`)}
            ${card(tt('الإتاحة', 'Availability'), `
              <div class="form-grid">
                ${fld('start', tt('متاح من', 'Available from'), `<input class="input" type="date" name="start" value="${v.availability.start}">`)}
                ${fld('end', tt('متاح لحد', 'Available until'), `<input class="input" type="date" name="end" value="${v.availability.end}">`, { err: tt('تاريخ النهاية لازم يكون بعد البداية', 'End date must be after the start date') })}
              </div>
              <div class="row between" style="padding:12px 0;border-top:1px solid var(--border)"><div><b>${tt('ظاهر على موقعي', 'Visible on my site')}</b><div class="muted small">${tt('لو مخفي، الطلاب المسجلين بس يقدروا يشوفوه (أو بالرابط/الكود).', 'When hidden, only enrolled students can see it (or via link/code).')}</div></div>${UI.switch('visible', !v.hidden)}</div>
              <div style="padding-top:12px;border-top:1px solid var(--border)" data-f="places" class="field"><label>${tt('متاح في', 'Available at')} *</label><div class="row wrap gap-16">${DB.me().places.map(p => `<label class="check"><input type="checkbox" name="places" value="${p}" ${places.includes(p) ? 'checked' : ''}>${UI.placeChip(p)}</label>`).join('')}</div><span class="err">${tt('اختار مكان واحد على الأقل', 'Pick at least one place')}</span></div>`)}
          </div>
          <div class="col gap-16">
            ${card(tt('صورة الكورس', 'Cover'), `<div id="tc-cover-preview">${UI.courseCover({ cover: v.cover, title: v.title.ar || v.title.en ? v.title : LL('اسم الكورس', 'Course title'), icon: v.icon })}</div>
              <div class="tc-cover-pick mt-12">${COVERS.map(cv => `<button type="button" class="swatch ${cv.join(',') === v.cover.join(',') ? 'active' : ''}" style="background:linear-gradient(135deg,${cv[0]},${cv[1]})" data-action="tc-cf-cover" data-cover="${cv.join(',')}" aria-label="cover"></button>`).join('')}</div>
              <div class="upload mt-12" data-action="tc-cf-upload">${UI.icon('upload')}<div id="tc-upload-text">${tt('أو ارفع صورة (JPG/PNG حتى 2MB)', 'Or upload an image (JPG/PNG up to 2MB)')}</div></div>`)}
            ${card(tt('الحالة', 'Status'), `<div class="row between mb-12"><span class="muted">${tt('الحالة الحالية', 'Current status')}</span>${UI.badge(isNew ? 'draft' : c.status)}</div>
              <p class="muted small">${isNew ? tt('احفظ كمسودة وكمّل المحتوى في الـ Builder، أو انشر على طول.', 'Save as a draft and finish content in the builder, or publish now.') : tt('التعديلات بتتطبق فورًا على صفحة الكورس.', 'Changes apply immediately to the course page.')}</p>
              <div class="col gap-6">
                <button type="button" class="btn btn-primary btn-block" data-action="tc-submit-form" data-form="tc-course-form" data-intent="publish">${UI.icon('rocket')}${isNew || c.status !== 'published' ? tt('نشر الكورس', 'Publish course') : tt('حفظ التعديلات', 'Save changes')}</button>
                <button type="button" class="btn btn-outline btn-block" data-action="tc-submit-form" data-form="tc-course-form" data-intent="${isNew ? 'draft' : 'keep'}">${isNew ? tt('حفظ كمسودة', 'Save as draft') : c.status === 'published' ? tt('حفظ وتحويل لمسودة', 'Save as draft (unpublish)') : tt('حفظ', 'Save')}</button>
                <a class="btn btn-ghost btn-block" href="${isNew ? '#/t/courses' : '#/t/courses/' + c.id}">${t('common.cancel')}</a>
              </div>`)}
          </div>
        </div>
      </form>`;
    return { html, title: isNew ? tt('كورس جديد', 'New course') : tt('تعديل الكورس', 'Edit course') };
  };
  App.route('/t/courses/new', (ctx) => courseForm(ctx, null), { layout: 'teacher', nav: 'courses' });
  App.route('/t/courses/:id/edit', (ctx) => { const c = DB.course(ctx.params.id); return c ? courseForm(ctx, c) : notFound(['الكورس', 'Course'], '#/t/courses'); }, { layout: 'teacher', nav: 'courses' });

  App.change('tc-cf-sale', (el) => {
    const form = el.closest('form'); const v = el.value;
    form.querySelectorAll('[data-f="saleType"] .radio-card').forEach(rc => rc.classList.toggle('active', rc.contains(el)));
    const price = form.elements.price; price.disabled = v === 'free'; if (v === 'free') price.value = '';
    form.querySelector('[data-f="lecturePrice"]').classList.toggle('hidden', v !== 'perLecture');
    document.getElementById('tc-price-label').textContent = v === 'perLecture' ? tt('سعر الباقة الكاملة', 'Full bundle price') : v === 'monthly' ? tt('السعر الشهري', 'Monthly price') : tt('السعر', 'Price');
    document.getElementById('tc-price-hint').textContent = v === 'free' ? tt('الكورس مجاني — مفيش سعر', 'Free course — no price') : '';
  });
  App.action('tc-cf-cover', (el) => {
    const form = el.closest('form'); form.elements.cover.value = el.dataset.cover;
    form.querySelectorAll('.tc-cover-pick .swatch').forEach(s => s.classList.toggle('active', s === el));
    const cv = el.dataset.cover.split(','); const prev = document.querySelector('#tc-cover-preview .course-cover'); if (prev) prev.style.background = `linear-gradient(135deg,${cv[0]},${cv[1]})`;
  });
  App.action('tc-cf-upload', (el) => {
    const txt = document.getElementById('tc-upload-text'); if (!txt) return;
    txt.innerHTML = `<span class="spinner" style="width:16px;height:16px;vertical-align:middle"></span> ${tt('جاري الرفع…', 'Uploading…')}`;
    setTimeout(() => { txt.innerHTML = `${ic('check-circle', 'color:var(--success);vertical-align:middle')} cover-math.jpg · 640 KB — ${tt('تم الرفع (محاكاة؛ هنستخدم التدرج كمعاينة)', 'uploaded (simulated; gradient used as preview)')}`; }, 900);
  });

  /** validate + save course from form data. returns {ok, errors, course, isNew} */
  const saveCourse = (data) => {
    const errors = {};
    const title = String(data.title || '').trim(); const sale = data.saleType || 'full';
    const price = Number(data.price || 0); const lp = Number(data.lecturePrice || 0);
    const places = [].concat(data.places || []).filter(Boolean);
    if (title.length < 3) errors.title = 1;
    if (!data.grade) errors.grade = 1;
    if (!data.subject) errors.subject = 1;
    if (sale !== 'free' && !(price > 0)) errors.price = 1;
    if (sale === 'perLecture' && !(lp > 0)) errors.lecturePrice = 1;
    if (data.start && data.end && data.end < data.start) errors.end = 1;
    if (!places.length) errors.places = 1;
    if (Object.keys(errors).length) return { ok: false, errors };
    const grade = GRADES().find(g => g.en === data.grade); const subject = SUBJECTS().find(g => g.en === data.subject);
    const cover = String(data.cover || COVERS[0].join(',')).split(',');
    let c = data.id ? DB.course(data.id) : null; const isNew = !c;
    if (isNew) {
      c = { id: nextId('co', App.state.courses), teacherId: T1, status: 'draft', created: App.state.today, title: LL(title, title), desc: LL(data.desc || '', data.desc || ''), icon: 'book',
        modules: [{ id: DB.uid('m'), title: LL('الوحدة الأولى', 'Unit 1'), lessons: [] }] };
      App.state.courses.push(c);
    } else { c.title = Object.assign({}, c.title, { [App.lang]: title }); c.desc = Object.assign({}, c.desc, { [App.lang]: data.desc || '' }); }
    Object.assign(c, { grade, subject, saleType: sale, price: sale === 'free' ? 0 : price, cover, availability: { start: data.start || App.state.today, end: data.end || '2027-06-30' }, hidden: !data.visible, places });
    if (sale === 'perLecture') c.lecturePrice = lp; else delete c.lecturePrice;
    if (data.intent === 'publish') c.status = 'published'; else if (data.intent === 'draft') c.status = 'draft';
    App.save();
    return { ok: true, course: c, isNew };
  };
  App.submit('tc-course-save', (data, form) => {
    clearErrs(form); const box = document.getElementById('tc-cf-alert');
    const r = saveCourse(data);
    if (!r.ok) { Object.keys(r.errors).forEach(k => setErr(form, k)); if (box) box.innerHTML = `<div class="mb-16">${UI.alert('danger', tt('فيه بيانات ناقصة', 'Some details are missing'), tt('صحّح الحقول المعلَّمة بالأحمر وحاول تاني.', 'Fix the fields marked in red and try again.'))}</div>`; window.scrollTo(0, 0); return; }
    const c = r.course;
    UI.toast(r.isNew ? (c.status === 'published' ? tt('تم نشر الكورس — ضيف المحتوى دلوقتي', 'Course published — now add content') : tt('تم حفظ المسودة — ضيف المحتوى دلوقتي', 'Draft saved — now add content')) : tt('تم حفظ التعديلات', 'Changes saved'), 'success');
    App.go(r.isNew ? `#/t/courses/${c.id}/builder` : `#/t/courses/${c.id}`);
  });

  // ======================================================================
  // COURSES — builder (drag & drop)
  // ======================================================================
  const lessonMeta = (c, l) => {
    const bits = [`<span>${UI.lessonTypeLabel(l.type)}</span>`];
    if (l.dur) bits.push(`<span class="num">${ic('clock')} ${l.dur}</span>`);
    if (l.size) bits.push(`<span>${ic('paperclip')} ${H(l.size)}</span>`);
    if (l.date) bits.push(`<span>${ic('calendar')} ${App.datetime(l.date)}</span>`);
    if (l.examId && DB.exam(l.examId)) bits.push(`<span>${ic('clipboard')} ${H(L(DB.exam(l.examId).title))}</span>`);
    if (l.assignmentId && DB.assignment(l.assignmentId)) bits.push(`<span>${ic('edit')} ${H(L(DB.assignment(l.assignmentId).title))}</span>`);
    if (l.free) bits.push(`<span class="badge b-success no-dot">${tt('معاينة مجانية', 'Free preview')}</span>`);
    if (c.saleType === 'perLecture' && l.type !== 'quiz' && l.type !== 'assignment') bits.push(`<span class="badge b-primary no-dot">${App.money(l.price != null ? l.price : c.lecturePrice || 0)}</span>`);
    return bits.join('');
  };
  App.route('/t/courses/:id/builder', (ctx) => {
    const c = DB.course(ctx.params.id); if (!c) return notFound(['الكورس', 'Course'], '#/t/courses');
    const lessons = DB.lessons(c.id); const first = lessons[0];
    const html = `
      <div class="tc-sticky">
        <div class="grow" style="min-width:200px"><div class="breadcrumb" style="margin:0"><a href="#/t/courses">${tt('الكورسات', 'Courses')}</a><span class="flip-ltr" style="display:inline-flex">${UI.icon('chevron-left')}</span><a href="#/t/courses/${c.id}">${H(L(c.title))}</a></div>
          <div class="row gap-6 wrap"><h1 style="font-size:19px">${tt('محتوى الكورس', 'Course builder')}</h1>${UI.badge(c.status)}<span class="muted small">${c.modules.length} ${tt('وحدة', 'modules')} · ${lessons.length} ${tt('درس', 'lessons')} · ${UI.saleTypeLabel(c.saleType)}</span></div></div>
        <div class="row gap-6 wrap">
          <button class="btn btn-outline btn-sm" ${first ? `data-action="go" data-href="#/s/learn/${c.id}/${first.id}"` : `data-action="toast" data-type="warning" data-msg="${tt('ضيف درس الأول عشان تعاين', 'Add a lesson first to preview')}"`}>${UI.icon('eye')}${tt('معاينة كطالب', 'Preview as student')}</button>
          <a class="btn btn-ghost btn-sm" href="#/t/courses/${c.id}/edit">${UI.icon('settings')}${tt('الإعدادات', 'Settings')}</a>
          ${c.status === 'published' ? `<button class="btn btn-success btn-sm" data-action="toast" data-msg="${tt('الكورس منشور بالفعل — أي تعديل بيتحفظ تلقائي', 'Already published — edits save automatically')}">${UI.icon('check')}${tt('منشور', 'Published')}</button>` : `<button class="btn btn-primary btn-sm" data-action="tc-b-publish" data-id="${c.id}">${UI.icon('rocket')}${tt('نشر الكورس', 'Publish')}</button>`}
        </div>
      </div>
      ${UI.alert('info', tt('اسحب وأفلت', 'Drag & drop'), tt('اسحب الدروس من ⠿ لترتيبها أو نقلها بين الوحدات، واسحب رأس الوحدة لترتيب الوحدات. الترتيب بيتحفظ تلقائي.', 'Drag lessons by ⠿ to reorder or move them between modules; drag a module header to reorder modules. Order saves automatically.'))}
      <div class="mt-16" id="tc-builder">
        ${c.modules.length ? c.modules.map((m, mi) => `
          <div class="card tc-module" data-tc-module="${m.id}">
            <div class="tc-mhead" draggable="true" data-tc-modhandle="${m.id}">
              <span class="drag-handle">${UI.icon('grip')}</span>
              <div class="grow"><h3>${H(L(m.title))}</h3><span class="muted small">${m.lessons.length} ${tt('درس', 'lessons')}</span></div>
              <button class="btn btn-ghost btn-sm btn-icon" data-action="tc-b-mod-move" data-mod="${m.id}" data-dir="-1" ${mi === 0 ? 'disabled' : ''} aria-label="up">${UI.icon('chevron-up')}</button>
              <button class="btn btn-ghost btn-sm btn-icon" data-action="tc-b-mod-move" data-mod="${m.id}" data-dir="1" ${mi === c.modules.length - 1 ? 'disabled' : ''} aria-label="down">${UI.icon('chevron-down')}</button>
              <button class="btn btn-ghost btn-sm btn-icon" data-action="tc-b-mod-rename" data-course="${c.id}" data-mod="${m.id}" aria-label="rename">${UI.icon('edit')}</button>
              <button class="btn btn-ghost btn-sm btn-icon" data-action="tc-b-mod-del" data-course="${c.id}" data-mod="${m.id}" aria-label="delete" style="color:var(--danger)">${UI.icon('trash')}</button>
            </div>
            <div class="tc-lessons" data-tc-drop="${m.id}">
              ${m.lessons.length ? m.lessons.map(l => `<div class="builder-lesson" draggable="true" data-tc-lesson="${l.id}">
                  <span class="drag-handle">${UI.icon('grip')}</span>${UI.lessonIcon(l.type)}
                  <div class="grow"><b style="display:block;font-weight:600">${H(L(l.title))}</b><div class="tc-lmeta">${lessonMeta(c, l)}</div></div>
                  <div class="tc-lacts"><button class="btn btn-ghost btn-sm btn-icon" data-action="tc-b-lesson-edit" data-course="${c.id}" data-mod="${m.id}" data-lesson="${l.id}" aria-label="edit">${UI.icon('edit')}</button><button class="btn btn-ghost btn-sm btn-icon" data-action="tc-b-lesson-del" data-course="${c.id}" data-lesson="${l.id}" aria-label="delete" style="color:var(--danger)">${UI.icon('trash')}</button></div>
                </div>`).join('') : `<div class="tc-drop-empty">${tt('الوحدة فاضية — اسحب درس هنا أو ضيف درس جديد', 'Empty module — drop a lesson here or add a new one')}</div>`}
              <button class="btn btn-soft btn-sm mb-8" data-action="tc-b-lesson-add" data-course="${c.id}" data-mod="${m.id}">${UI.icon('plus')}${tt('إضافة درس', 'Add lesson')}</button>
            </div>
          </div>`).join('') : `<div class="card">${UI.empty({ icon: 'layers', title: tt('مفيش وحدات لسه', 'No modules yet'), text: tt('قسّم الكورس لوحدات وضيف الدروس جواها.', 'Split the course into modules and add lessons inside.') })}</div>`}
        <button class="btn btn-outline btn-block btn-lg" data-action="tc-b-mod-add" data-course="${c.id}">${UI.icon('plus')}${tt('إضافة وحدة', 'Add module')}</button>
      </div>`;
    return {
      html, title: tt('محتوى الكورس', 'Course builder'),
      after(root) { bindBuilderDnD(root, c.id); },
    };
  }, { layout: 'teacher', nav: 'courses' });

  /** move lesson to module toMod, before lesson `beforeId` (null → end). Pure state op. */
  const moveLesson = (courseId, lessonId, toMod, beforeId) => {
    const c = DB.course(courseId); if (!c || lessonId === beforeId) return false;
    let lesson = null; c.modules.forEach(m => { const i = m.lessons.findIndex(l => l.id === lessonId); if (i >= 0) lesson = m.lessons.splice(i, 1)[0]; });
    const target = c.modules.find(m => m.id === toMod); if (!lesson || !target) return false;
    const idx = beforeId ? target.lessons.findIndex(l => l.id === beforeId) : -1;
    if (idx >= 0) target.lessons.splice(idx, 0, lesson); else target.lessons.push(lesson);
    App.save(); return true;
  };
  const moveModule = (courseId, modId, beforeId) => {
    const c = DB.course(courseId); if (!c || modId === beforeId) return false;
    const i = c.modules.findIndex(m => m.id === modId); if (i < 0) return false; const [m] = c.modules.splice(i, 1);
    const j = beforeId ? c.modules.findIndex(x => x.id === beforeId) : -1;
    if (j >= 0) c.modules.splice(j, 0, m); else c.modules.push(m);
    App.save(); return true;
  };
  function bindBuilderDnD(root, courseId) {
    let drag = null;
    const clear = () => root.querySelectorAll('.drop-target,.tc-before,.tc-after,.dragging').forEach(n => n.classList.remove('drop-target', 'tc-before', 'tc-after', 'dragging'));
    const done = (msg) => { drag = null; App.rerender(); UI.toast(msg || tt('تم حفظ الترتيب', 'Order saved'), 'success'); };
    root.querySelectorAll('[data-tc-lesson]').forEach(el => {
      el.addEventListener('dragstart', (e) => { e.stopPropagation(); drag = { kind: 'lesson', id: el.dataset.tcLesson }; el.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', drag.id); } catch (x) { } });
      el.addEventListener('dragend', () => { clear(); drag = null; });
    });
    root.querySelectorAll('[data-tc-modhandle]').forEach(h => {
      h.addEventListener('dragstart', (e) => { drag = { kind: 'module', id: h.dataset.tcModhandle }; h.closest('.tc-module').classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', drag.id); } catch (x) { } });
      h.addEventListener('dragend', () => { clear(); drag = null; });
    });
    root.querySelectorAll('[data-tc-module]').forEach(mod => {
      mod.addEventListener('dragover', (e) => {
        if (!drag) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move';
        root.querySelectorAll('.drop-target,.tc-before,.tc-after').forEach(n => n.classList.remove('drop-target', 'tc-before', 'tc-after'));
        if (drag.kind === 'lesson') {
          const over = e.target.closest('[data-tc-lesson]');
          if (over && over.dataset.tcLesson !== drag.id) { const r = over.getBoundingClientRect(); over.classList.add(e.clientY < r.top + r.height / 2 ? 'tc-before' : 'tc-after'); }
          else mod.classList.add('drop-target');
        } else if (mod.dataset.tcModule !== drag.id) mod.classList.add('drop-target');
      });
      mod.addEventListener('dragleave', (e) => { if (!mod.contains(e.relatedTarget)) mod.classList.remove('drop-target'); });
      mod.addEventListener('drop', (e) => {
        if (!drag) return; e.preventDefault();
        const c = DB.course(courseId);
        if (drag.kind === 'lesson') {
          const over = e.target.closest('[data-tc-lesson]'); let before = null;
          if (over && over.dataset.tcLesson !== drag.id) {
            const r = over.getBoundingClientRect(); const after = e.clientY >= r.top + r.height / 2;
            const m = c.modules.find(x => x.id === mod.dataset.tcModule); const list = m.lessons.filter(l => l.id !== drag.id);
            const i = list.findIndex(l => l.id === over.dataset.tcLesson); before = after ? (list[i + 1] ? list[i + 1].id : null) : over.dataset.tcLesson;
          }
          if (moveLesson(courseId, drag.id, mod.dataset.tcModule, before)) done(); else clear();
        } else {
          if (drag.id === mod.dataset.tcModule) return clear();
          const r = mod.getBoundingClientRect(); const after = e.clientY >= r.top + r.height / 2;
          const list = c.modules.filter(m => m.id !== drag.id); const i = list.findIndex(m => m.id === mod.dataset.tcModule);
          const before = after ? (list[i + 1] ? list[i + 1].id : null) : mod.dataset.tcModule;
          if (moveModule(courseId, drag.id, before)) done(tt('تم ترتيب الوحدات', 'Modules reordered')); else clear();
        }
      });
    });
  }
  App.action('tc-b-mod-move', (el) => {
    const c = DB.course(App.parse().path.split('/')[3]); if (!c) return;
    const i = c.modules.findIndex(m => m.id === el.dataset.mod); const j = i + Number(el.dataset.dir); if (j < 0 || j >= c.modules.length) return;
    const [m] = c.modules.splice(i, 1); c.modules.splice(j, 0, m); App.save(); App.rerender(); UI.toast(tt('تم ترتيب الوحدات', 'Modules reordered'), 'success');
  });
  App.action('tc-b-mod-add', (el) => {
    const c = DB.course(el.dataset.course); if (!c) return; const n = c.modules.length + 1;
    c.modules.push({ id: DB.uid('m'), title: LL(`الوحدة ${n}`, `Unit ${n}`), lessons: [] }); App.save(); App.rerender(); UI.toast(tt('تمت إضافة وحدة جديدة', 'Module added'), 'success');
  });
  App.action('tc-b-mod-rename', (el) => {
    const c = DB.course(el.dataset.course); const m = c && c.modules.find(x => x.id === el.dataset.mod); if (!m) return;
    UI.modal({ title: tt('اسم الوحدة', 'Module name'), size: 'sm', body: `<form data-submit="tc-b-mod-rename" id="tc-modname"><input type="hidden" name="course" value="${c.id}"><input type="hidden" name="mod" value="${m.id}">${fld('title', tt('الاسم', 'Name'), `<input class="input" name="title" value="${H(L(m.title))}">`, { err: tt('اكتب اسم', 'Enter a name') })}</form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="tc-submit-form" data-form="tc-modname">${t('common.save')}</button>` });
  });
  App.submit('tc-b-mod-rename', (data, form) => {
    const c = DB.course(data.course); const m = c && c.modules.find(x => x.id === data.mod); if (!m) return;
    if (!String(data.title || '').trim()) { setErr(form, 'title'); return; }
    m.title = Object.assign({}, m.title, { [App.lang]: data.title.trim() }); App.save(); UI.closeModal(); App.rerender(); UI.toast(tt('تم تغيير الاسم', 'Renamed'), 'success');
  });
  App.action('tc-b-mod-del', (el) => {
    const c = DB.course(el.dataset.course); const m = c && c.modules.find(x => x.id === el.dataset.mod); if (!m) return;
    UI.confirm({ title: tt('حذف الوحدة؟', 'Delete module?'), body: m.lessons.length ? tt(`الوحدة فيها ${m.lessons.length} درس وهيتمسحوا معاها.`, `This module has ${m.lessons.length} lessons; they’ll be deleted too.`) : tt('الوحدة فاضية.', 'The module is empty.'), ok: t('common.delete'), danger: true,
      onOk: () => { c.modules = c.modules.filter(x => x.id !== m.id); App.save(); App.rerender(); UI.toast(tt('تم حذف الوحدة', 'Module deleted'), 'success'); } });
  });
  App.action('tc-b-publish', (el) => {
    const c = DB.course(el.dataset.id); if (!c) return;
    if (!DB.lessons(c.id).length) { UI.toast(tt('مينفعش تنشر كورس فاضي — ضيف درس واحد على الأقل', 'Can’t publish an empty course — add at least one lesson'), 'error'); return; }
    c.status = 'published'; App.save(); App.rerender(); UI.toast(tt('تم نشر الكورس 🎉 بقى ظاهر على موقعك', 'Course published 🎉 it’s now on your site'), 'success');
  });
  const LTYPES = () => [['video', 'video'], ['pdf', 'file-text'], ['live', 'radio'], ['quiz', 'clipboard'], ['assignment', 'edit'], ['text', 'file']];
  const lessonModal = (c, modId, l) => {
    const isNew = !l; const v = l || { type: 'video', title: LL('', ''), dur: '', free: false };
    const show = (types) => types.includes(v.type) ? '' : 'hidden';
    UI.modal({
      title: isNew ? tt('إضافة درس', 'Add lesson') : tt('تعديل الدرس', 'Edit lesson'), size: 'lg',
      body: `<form data-submit="tc-b-lesson-save" id="tc-lesson-form" novalidate><input type="hidden" name="course" value="${c.id}"><input type="hidden" name="mod" value="${modId}"><input type="hidden" name="lesson" value="${isNew ? '' : l.id}"><input type="hidden" name="size" value="${H(v.size || '')}">
        <div class="field"><label>${tt('نوع الدرس', 'Lesson type')}</label><div class="radio-cards" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr))">${LTYPES().map(([k]) => `<label class="radio-card ${v.type === k ? 'active' : ''}" style="align-items:center"><input type="radio" class="hidden" name="type" value="${k}" ${v.type === k ? 'checked' : ''} data-change="tc-ls-type">${UI.lessonIcon(k).replace('bl-ic', 'rc-ic')}<b>${UI.lessonTypeLabel(k)}</b></label>`).join('')}</div></div>
        ${fld('title', tt('عنوان الدرس', 'Lesson title') + ' *', `<input class="input" name="title" value="${H(L(v.title))}" placeholder="${tt('مثال: قواعد الاشتقاق', 'e.g. Differentiation rules')}">`, { err: tt('اكتب عنوان للدرس', 'Enter a lesson title') })}
        <div class="form-grid">
          ${fld('dur', tt('مدة الفيديو', 'Video duration'), `<input class="input ltr num" name="dur" value="${H(v.dur || '')}" placeholder="25:00" style="width:100%;text-align:start">`, { cls: 'tc-lt tc-lt-video ' + show(['video']), hint: tt('دقائق:ثواني', 'mm:ss'), err: tt('اكتب المدة بالشكل 25:00', 'Use the format 25:00') })}
          ${fld('date', tt('موعد الحصة اللايف', 'Live session time'), `<input class="input" type="datetime-local" name="date" value="${H(v.date || '2026-12-20T20:00')}">`, { cls: 'tc-lt tc-lt-live ' + show(['live']), hint: tt('الطلاب هيوصلهم تذكير قبلها بساعة', 'Students get a reminder 1 hour before') })}
          ${fld('examId', tt('الامتحان', 'Exam'), `<select class="select" name="examId">${App.state.exams.map(e => opt(e.id, L(e.title), e.id === v.examId)).join('')}</select>`, { cls: 'tc-lt tc-lt-quiz ' + show(['quiz']), hint: `<a href="#/t/exams">${tt('إدارة الامتحانات', 'Manage exams')}</a>` })}
          ${fld('assignmentId', tt('الواجب', 'Assignment'), `<select class="select" name="assignmentId">${App.state.assignments.map(a => opt(a.id, L(a.title), a.id === v.assignmentId)).join('')}</select>`, { cls: 'tc-lt tc-lt-assignment ' + show(['assignment']) })}
          ${c.saleType === 'perLecture' ? fld('price', tt('سعر المحاضرة', 'Lecture price'), `<div class="input-group"><input class="input num" type="number" min="0" name="price" value="${H(v.price != null ? v.price : c.lecturePrice || '')}"><span class="addon">${tt('ج.م', 'EGP')}</span></div>`, { hint: tt('الكورس بيتباع بالمحاضرة', 'This course sells per lecture') }) : ''}
        </div>
        <div class="field tc-lt tc-lt-pdf tc-lt-video ${show(['pdf', 'video'])}"><label>${tt('الملف', 'File')}</label><div class="upload" data-action="tc-ls-file">${UI.icon('upload')}<div id="tc-ls-file-text">${v.size ? `${tt('الملف الحالي', 'Current file')}: ${H(v.size)}` : tt('اسحب الملف هنا أو اضغط للاختيار (MP4 / PDF)', 'Drop a file here or click to choose (MP4 / PDF)')}</div></div></div>
        <div class="field tc-lt tc-lt-text ${show(['text'])}"><label>${tt('المحتوى', 'Content')}</label><textarea class="textarea" name="body" placeholder="${tt('اكتب ملاحظات أو شرح نصي…', 'Write notes or a text explanation…')}">${H(v.body || '')}</textarea></div>
        <div class="row between" style="padding:12px 0;border-top:1px solid var(--border)"><div><b>${tt('معاينة مجانية', 'Free preview')}</b><div class="muted small">${tt('أي حد يقدر يشوف الدرس ده من غير اشتراك', 'Anyone can view this lesson without enrolling')}</div></div>${UI.switch('free', v.free)}</div>
      </form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="tc-submit-form" data-form="tc-lesson-form">${isNew ? tt('إضافة', 'Add') : t('common.save')}</button>`,
    });
  };
  App.change('tc-ls-type', (el) => {
    const form = el.closest('form'); const v = el.value;
    form.querySelectorAll('.radio-card').forEach(rc => rc.classList.toggle('active', rc.contains(el)));
    form.querySelectorAll('.tc-lt').forEach(n => n.classList.toggle('hidden', !n.classList.contains('tc-lt-' + v)));
  });
  App.action('tc-ls-file', (el) => {
    const txt = document.getElementById('tc-ls-file-text'); const form = el.closest('form'); if (!txt || !form) return;
    const isPdf = form.elements.type.value === 'pdf';
    txt.innerHTML = `<span class="spinner" style="width:16px;height:16px;vertical-align:middle"></span> ${tt('جاري الرفع…', 'Uploading…')} 0%`;
    setTimeout(() => { txt.innerHTML = `<span class="spinner" style="width:16px;height:16px;vertical-align:middle"></span> ${tt('جاري الرفع…', 'Uploading…')} 64%`; }, 450);
    setTimeout(() => { const name = isPdf ? 'booklet-unit.pdf · 2.1 MB' : 'lesson-video.mp4 · 412 MB'; form.elements.size.value = isPdf ? '2.1 MB' : ''; if (!isPdf && !form.elements.dur.value) form.elements.dur.value = '27:30'; txt.innerHTML = `${ic('check-circle', 'color:var(--success);vertical-align:middle')} ${name} — ${tt('تم الرفع (محاكاة)', 'uploaded (simulated)')}`; }, 1000);
  });
  App.action('tc-b-lesson-add', (el) => { const c = DB.course(el.dataset.course); if (c) lessonModal(c, el.dataset.mod, null); });
  App.action('tc-b-lesson-edit', (el) => { const c = DB.course(el.dataset.course); const l = c && DB.lesson(c.id, el.dataset.lesson); if (l) lessonModal(c, el.dataset.mod, l); });
  const saveLesson = (data) => {
    const c = DB.course(data.course); if (!c) return { ok: false, errors: { course: 1 } };
    const errors = {}; const title = String(data.title || '').trim();
    if (title.length < 2) errors.title = 1;
    if (data.type === 'video' && data.dur && !/^\d{1,3}:\d{2}$/.test(data.dur)) errors.dur = 1;
    if (Object.keys(errors).length) return { ok: false, errors };
    let l = data.lesson ? DB.lesson(c.id, data.lesson) : null; const isNew = !l;
    if (isNew) { l = { id: DB.uid('l') }; const m = c.modules.find(x => x.id === data.mod) || c.modules[0]; if (!m) { c.modules.push({ id: DB.uid('m'), title: LL('الوحدة الأولى', 'Unit 1'), lessons: [] }); } (m || c.modules[0]).lessons.push(l); l.title = LL(title, title); }
    else l.title = Object.assign({}, l.title, { [App.lang]: title });
    ['dur', 'date', 'examId', 'assignmentId', 'size', 'body'].forEach(k => delete l[k]);
    l.type = data.type || 'video';
    if (l.type === 'video') l.dur = data.dur || '00:00';
    if (l.type === 'pdf') l.size = data.size || '1.0 MB';
    if (l.type === 'live') l.date = data.date;
    if (l.type === 'quiz') l.examId = data.examId;
    if (l.type === 'assignment') l.assignmentId = data.assignmentId;
    if (l.type === 'text') l.body = data.body || '';
    l.free = !!data.free;
    if (c.saleType === 'perLecture' && data.price !== undefined && data.price !== '') l.price = Number(data.price);
    App.save(); return { ok: true, lesson: l, isNew };
  };
  App.submit('tc-b-lesson-save', (data, form) => {
    clearErrs(form); const r = saveLesson(data);
    if (!r.ok) { Object.keys(r.errors).forEach(k => setErr(form, k)); return; }
    UI.closeModal(); App.rerender(); UI.toast(r.isNew ? tt('تمت إضافة الدرس', 'Lesson added') : tt('تم حفظ الدرس', 'Lesson saved'), 'success');
  });
  App.action('tc-b-lesson-del', (el) => {
    const c = DB.course(el.dataset.course); const l = c && DB.lesson(c.id, el.dataset.lesson); if (!l) return;
    UI.confirm({ title: tt('حذف الدرس؟', 'Delete lesson?'), body: tt(`«${H(L(l.title))}» هيتشال من الكورس، وتقدم الطلاب فيه هيتمسح.`, `“${H(L(l.title))}” will be removed and students’ progress on it cleared.`), ok: t('common.delete'), danger: true,
      onOk: () => { c.modules.forEach(m => { m.lessons = m.lessons.filter(x => x.id !== l.id); }); App.save(); App.rerender(); UI.toast(tt('تم حذف الدرس', 'Lesson deleted'), 'success'); } });
  });

  // ======================================================================
  // COURSES — details (tabs)
  // ======================================================================
  App.route('/t/courses/:id', (ctx) => {
    const c = DB.course(ctx.params.id); if (!c) return notFound(['الكورس', 'Course'], '#/t/courses');
    const tab = ctx.query.tab || 'overview';
    const studs = DB.courseStudents(c.id);
    const enr = studs.map(s => ({ s, e: s.enrollments.find(e => e.courseId === c.id) }));
    const lessons = DB.lessons(c.id);
    const avgProg = Math.round(avg(enr.map(x => x.e.progress || 0)));
    const completion = enr.length ? Math.round(enr.filter(x => (x.e.progress || 0) >= 90).length / enr.length * 100) : 0;
    const revenue = DB.courseRevenue(c.id);
    const txs = txSorted(App.state.transactions.filter(tx => tx.courseId === c.id));
    let body = '';
    if (tab === 'overview') {
      body = `<div class="split"><div class="col gap-16">
          <div class="grid-4">
            ${UI.stat({ label: tt('الطلاب', 'Students'), value: App.num(studs.length), icon: 'users', href: `#/t/courses/${c.id}?tab=students` })}
            ${UI.stat({ label: tt('الإيرادات', 'Revenue'), value: App.money(revenue), icon: 'wallet', tone: 'success', sub: tt('صافي بعد الاسترداد', 'Net of refunds'), href: `#/t/courses/${c.id}?tab=revenue` })}
            ${UI.stat({ label: tt('متوسط التقدم', 'Avg progress'), value: App.pct(avgProg), icon: 'gauge', tone: 'teal' })}
            ${UI.stat({ label: tt('نسبة الإتمام', 'Completion'), value: App.pct(completion), icon: 'trophy', tone: 'warning', sub: tt('خلّصوا 90% أو أكتر', 'Finished 90%+') })}
          </div>
          ${card(tt('عن الكورس', 'About'), `<p class="mb-0" style="white-space:pre-wrap">${H(L(c.desc)) || `<span class="muted">${tt('مفيش وصف لسه', 'No description yet')}</span>`}</p>`)}
          ${card(tt('أكتر الطلاب تقدمًا', 'Top progress'), `<ul class="list">${enr.slice().sort((a, b) => b.e.progress - a.e.progress).slice(0, 5).map(x => `<li>${UI.stuAvatar(x.s, 'sm')}<a class="grow" href="#/t/students/${x.s.id}" style="color:inherit;font-weight:600">${H(L(x.s.name))}</a><div style="width:160px">${UI.progressLine(x.e.progress)}</div></li>`).join('') || `<li class="muted">${tt('مفيش طلاب مسجلين لسه', 'No students enrolled yet')}</li>`}</ul>`, { pad: false })}
        </div>
        <div class="col gap-16">
          <div class="card">${UI.courseCover(c)}<div class="card-body"><dl class="kv">
            <dt>${tt('الحالة', 'Status')}</dt><dd>${UI.badge(c.status)}</dd>
            <dt>${tt('المادة', 'Subject')}</dt><dd>${H(L(c.subject))}</dd>
            <dt>${tt('الصف', 'Grade')}</dt><dd>${H(L(c.grade))}</dd>
            <dt>${tt('نوع البيع', 'Sale type')}</dt><dd>${UI.saleTypeLabel(c.saleType)}</dd>
            <dt>${tt('السعر', 'Price')}</dt><dd class="num">${priceLabel(c)}</dd>
            <dt>${tt('المحتوى', 'Content')}</dt><dd>${c.modules.length} ${tt('وحدة', 'modules')} · ${lessons.length} ${tt('درس', 'lessons')}</dd>
            <dt>${tt('الإتاحة', 'Availability')}</dt><dd>${App.dateShort(c.availability.start)} → ${App.date(c.availability.end)}</dd>
            <dt>${tt('اتعمل في', 'Created')}</dt><dd>${App.date(c.created)}</dd>
          </dl></div></div>
        </div></div>`;
    } else if (tab === 'curriculum') {
      body = card(tt('المنهج', 'Curriculum'), c.modules.length ? c.modules.map(m => `<div class="mb-16"><div class="row between mb-8"><b>${H(L(m.title))}</b><span class="muted small">${m.lessons.length} ${tt('درس', 'lessons')}</span></div>
          ${m.lessons.map(l => `<div class="builder-lesson" style="cursor:default">${UI.lessonIcon(l.type)}<div class="grow"><b style="display:block;font-weight:600">${H(L(l.title))}</b><div class="tc-lmeta">${lessonMeta(c, l)}</div></div><span class="muted small num">${enr.length ? Math.round(enr.filter(x => (x.e.done || []).includes(l.id)).length / enr.length * 100) : 0}% ${tt('أكملوه', 'completed')}</span></div>`).join('') || `<div class="tc-drop-empty">${tt('وحدة فاضية', 'Empty module')}</div>`}</div>`).join('')
        : UI.empty({ icon: 'layers', title: tt('مفيش محتوى', 'No content yet'), text: tt('ضيف الوحدات والدروس من الـ Builder.', 'Add modules and lessons in the builder.') }),
        { actions: `<a class="btn btn-primary btn-sm" href="#/t/courses/${c.id}/builder">${UI.icon('layers')}${tt('افتح الـ Builder', 'Open builder')}</a><a class="btn btn-outline btn-sm" href="#/s/learn/${c.id}/${lessons[0] ? lessons[0].id : ''}" ${lessons[0] ? '' : 'style="display:none"'}>${UI.icon('eye')}${tt('معاينة كطالب', 'Preview as student')}</a>` });
    } else if (tab === 'students') {
      body = `<div class="card">${UI.table({
        cols: [
          { label: tt('الطالب', 'Student'), main: true, render: x => `<div class="cell-user">${UI.stuAvatar(x.s)}<div><b>${H(L(x.s.name))}</b><small class="ltr">${x.s.phone}</small></div></div>` },
          { label: tt('المكان', 'Place'), render: x => UI.placeChip(x.s.place) },
          { label: tt('مشترك من', 'Since'), render: x => App.date(x.e.since) },
          { label: tt('التقدم', 'Progress'), render: x => `<div style="min-width:120px">${UI.progressLine(x.e.progress)}</div>` },
          { label: tt('الدفع', 'Payment'), render: x => { const d = DB.dues(x.s.id).find(d => d.courseId === c.id); return d ? `${UI.badge(d.status)}${d.remaining ? `<small class="muted" style="display:block">${tt('متبقي', 'Due')} ${App.money(d.remaining)}</small>` : ''}` : '—'; } },
          { label: t('common.status'), render: x => UI.badge(x.s.status) },
        ], rows: enr, rowHref: x => `#/t/students/${x.s.id}`,
        empty: UI.empty({ icon: 'users', title: tt('مفيش طلاب في الكورس ده لسه', 'No students in this course yet'), action: `<button class="btn btn-primary" data-action="tc-add-student-open" data-course="${c.id}">${UI.icon('user-plus')}${tt('إضافة طالب', 'Add student')}</button>` }),
      })}${enr.length ? UI.pagination(enr.length, enr.length) : ''}</div>`;
    } else if (tab === 'revenue') {
      const byMethod = {}; txs.filter(x => x.status === 'paid').forEach(x => { byMethod[x.method] = (byMethod[x.method] || 0) + x.amount; });
      const pend = txs.filter(x => x.status === 'pending').reduce((a, x) => a + x.amount, 0);
      body = `<div class="grid-3 mb-16">
          ${UI.stat({ label: tt('صافي الإيرادات', 'Net revenue'), value: App.money(revenue), icon: 'wallet', tone: 'success' })}
          ${UI.stat({ label: tt('مستردات', 'Refunds'), value: App.money(DB.sumRefunded(txs)), icon: 'refresh', tone: 'danger' })}
          ${UI.stat({ label: tt('قيد المراجعة', 'Pending review'), value: App.money(pend), icon: 'clock', tone: 'warning', sub: tt('غير محسوب ضمن الإيرادات', 'Not included in revenue') })}
        </div>
        <div class="split"><div class="card">${UI.table({
          cols: [
            { label: tt('العملية', 'Transaction'), main: true, render: x => { const s = DB.student(x.studentId); return `<div><b class="mono small">${x.id}</b><small class="muted" style="display:block">${s ? H(L(s.name)) : ''}</small></div>`; } },
            { label: t('common.date'), render: x => App.datetime(x.date) },
            { label: tt('الطريقة', 'Method'), render: x => UI.method(x.method) },
            { label: t('common.amount'), render: x => `<b class="num ${x.status === 'pending' ? 'tc-pending-amt' : ''}">${x.status === 'refunded' ? '−' : ''}${App.money(x.amount)}</b>` },
            { label: t('common.status'), render: x => UI.badge(x.status) },
          ], rows: txs.slice(0, 15), empty: UI.empty({ icon: 'wallet', title: tt('مفيش عمليات للكورس ده', 'No transactions for this course') }),
        })}${txs.length ? UI.pagination(Math.min(15, txs.length), txs.length) : ''}</div>
        ${card(tt('حسب طريقة الدفع', 'By payment method'), Object.keys(byMethod).length ? UI.hbars(Object.entries(byMethod).sort((a, b) => b[1] - a[1]).map(([m, v]) => ({ label: UI.methodLabel(m), value: v, display: App.money(v) }))) : `<p class="muted mb-0">${tt('لسه مفيش مدفوعات', 'No payments yet')}</p>`)}</div>`;
    } else if (tab === 'progress') {
      const buckets = [[0, 25], [25, 50], [50, 75], [75, 101]].map(([a, b], i) => ({ label: ['0–25%', '25–50%', '50–75%', '75–100%'][i], value: enr.filter(x => x.e.progress >= a && x.e.progress < b).length }));
      body = `<div class="split">
        ${card(tt('توزيع التقدم في الفيديوهات والدروس', 'Lesson progress distribution'), UI.hbars(buckets.map((b, i) => ({ label: b.label, value: b.value, display: `${b.value} ${tt('طالب', 'students')}`, color: ['#C62828', '#F59E0B', '#0E9F9A', '#15803D'][i] }))), { sub: tt('ده تقدم المحتوى الأونلاين — مش حضور الحصص', 'Online content progress — not class attendance') })}
        ${card(tt('إكمال كل درس', 'Completion per lesson'), lessons.length ? UI.hbars(lessons.map(l => { const n = enr.filter(x => (x.e.done || []).includes(l.id)).length; return { label: H(L(l.title)), value: n, display: `${enr.length ? Math.round(n / enr.length * 100) : 0}%` }; })) : `<p class="muted mb-0">${tt('مفيش دروس', 'No lessons')}</p>`, { sub: tt(`من ${enr.length} طالب مسجل`, `Out of ${enr.length} enrolled`) })}
      </div>`;
    } else if (tab === 'access') {
      const dp = App.state.devicePolicy;
      body = `<div class="grid-2">
        ${card(tt('الإتاحة والظهور', 'Availability & visibility'), `<dl class="kv"><dt>${tt('متاح من', 'From')}</dt><dd>${App.date(c.availability.start)}</dd><dt>${tt('متاح لحد', 'Until')}</dt><dd>${App.date(c.availability.end)}</dd><dt>${tt('الظهور', 'Visibility')}</dt><dd>${c.hidden ? `${ic('eye-off')} ${tt('مخفي من الموقع', 'Hidden from site')}` : `${ic('eye')} ${tt('ظاهر على الموقع', 'Visible on site')}`}</dd><dt>${tt('الأماكن', 'Places')}</dt><dd class="row gap-6 wrap">${(c.places || DB.me().places).map(p => UI.placeChip(p)).join('')}</dd></dl>
          <div class="row between mt-16" style="padding-top:12px;border-top:1px solid var(--border)"><div><b>${tt('إخفاء الكورس', 'Hide course')}</b><div class="muted small">${tt('المشتركين بس هيشوفوه', 'Only enrolled students will see it')}</div></div>${UI.switch('hidden', c.hidden, `data-change="tc-course-hidden" data-id="${c.id}"`)}</div>`, { actions: `<a class="btn btn-ghost btn-sm" href="#/t/courses/${c.id}/edit">${UI.icon('edit')}${tt('تعديل', 'Edit')}</a>` })}
        ${card(tt('حماية المحتوى', 'Content protection'), `<ul class="list" style="margin:-20px">
            <li><span class="li-ic">${UI.icon('laptop')}</span><div class="grow"><b>${tt(`حد أقصى ${dp.maxDevices} أجهزة لكل طالب`, `Max ${dp.maxDevices} devices per student`)}</b><div class="muted small">${dp.requireOtp ? tt('جهاز جديد يحتاج كود OTP', 'New device requires an OTP') : tt('بدون OTP', 'No OTP')}</div></div>${UI.badge('active', tt('مفعل', 'On'))}</li>
            <li><span class="li-ic">${UI.icon('shield')}</span><div class="grow"><b>${tt('علامة مائية متحركة', 'Moving watermark')}</b><div class="muted small">${tt('اسم الطالب + رقمه على الفيديو', 'Student name + phone on the video')}</div></div>${UI.badge('active', tt('مفعل', 'On'))}</li>
            <li><span class="li-ic">${UI.icon('alert')}</span><div class="grow"><b>${tt('تنبيه نشاط غير معتاد', 'Unusual activity alert')}</b><div class="muted small">${tt('دخول من مدن/أجهزة مختلفة في نفس الوقت', 'Logins from different cities/devices at once')}</div></div>${UI.badge(dp.unusualAlert ? 'active' : 'inactive', dp.unusualAlert ? tt('مفعل', 'On') : tt('مقفول', 'Off'))}</li>
          </ul>`, { actions: `<a class="btn btn-ghost btn-sm" href="#/t/settings?tab=security">${UI.icon('settings')}${tt('الإعدادات', 'Settings')}</a>` })}
        ${card(tt('مين يقدر يدخل الكورس؟', 'Who can access?'), `<ul class="list" style="margin:-20px">
            <li><span class="li-ic">${UI.icon('card')}</span><div class="grow"><b>${tt('الدفع أونلاين', 'Online payment')}</b><div class="muted small">${tt('بطاقة، فوري، فودافون كاش، InstaPay (بعد مراجعة الإيصال)', 'Card, Fawry, Vodafone Cash, InstaPay (after receipt review)')}</div></div></li>
            <li><span class="li-ic">${UI.icon('ticket')}</span><div class="grow"><b>${tt('أكواد الشحن', 'Top-up codes')}</b><div class="muted small">${tt('كود للكورس أو محاضرة أو شهر — بيتباع في السنتر أو المكتبة', 'A code per course, lecture or month — sold at centers or bookshops')}</div></div><a class="btn btn-ghost btn-sm" href="#/t/payments?tab=codes">${tt('الأكواد', 'Codes')}</a></li>
            <li><span class="li-ic">${UI.icon('wallet')}</span><div class="grow"><b>${tt('رصيد المحفظة', 'Wallet balance')}</b><div class="muted small">${tt('الطالب يشتري من رصيده (مثلًا محاضرة واحدة)', 'Students buy with their balance (e.g. a single lecture)')}</div></div></li>
            <li><span class="li-ic">${UI.icon('cash')}</span><div class="grow"><b>${tt('نقدي في السنتر', 'Cash at the center')}</b><div class="muted small">${tt('المساعد يسجل الدفعة فيتفتح الكورس فورًا', 'The assistant records the payment and access opens instantly')}</div></div></li>
          </ul>`)}
      </div>`;
    }
    const html = `${UI.pageHead({ title: H(L(c.title)), sub: `${H(L(c.subject))} · ${H(L(c.grade))} · ${UI.badge(c.status)}`, crumbs: [{ label: tt('الكورسات', 'Courses'), href: '#/t/courses' }, { label: H(L(c.title)) }],
      actions: `<a class="btn btn-outline" href="#/t/courses/${c.id}/edit">${UI.icon('edit')}${tt('تعديل', 'Edit')}</a><a class="btn btn-primary" href="#/t/courses/${c.id}/builder">${UI.icon('layers')}${tt('المحتوى', 'Builder')}</a>` })}
      ${UI.tabs([{ key: 'overview', label: tt('نظرة عامة', 'Overview'), icon: 'home' }, { key: 'curriculum', label: tt('المنهج', 'Curriculum'), icon: 'layers', count: lessons.length }, { key: 'students', label: tt('الطلاب', 'Students'), icon: 'users', count: studs.length }, { key: 'revenue', label: tt('الإيرادات', 'Revenue'), icon: 'wallet' }, { key: 'progress', label: tt('التقدم', 'Progress'), icon: 'chart' }, { key: 'access', label: tt('الوصول', 'Access'), icon: 'lock' }], tab)}
      ${body}`;
    return { html, title: L(c.title) };
  }, { layout: 'teacher', nav: 'courses' });
  App.change('tc-course-hidden', (el) => { const c = DB.course(el.dataset.id); if (!c) return; c.hidden = el.checked; App.save(); UI.toast(c.hidden ? tt('الكورس اتخفى من موقعك', 'Course hidden from your site') : tt('الكورس بقى ظاهر على موقعك', 'Course is now visible on your site'), 'success'); setTimeout(() => App.rerender(), 250); });

  // ======================================================================
  // STUDENTS — list
  // ======================================================================
  const filterStudents = (q) => {
    const term = String(q.q || '').trim().toLowerCase();
    return App.state.students.filter(s =>
      (!term || (s.name.ar + ' ' + s.name.en + ' ' + s.phone + ' ' + s.parent.phone + ' ' + s.card).toLowerCase().includes(term)) &&
      (!q.course || s.enrollments.some(e => e.courseId === q.course)) &&
      (!q.place || q.place === 'all' || s.place === q.place) &&
      (!q.pay || DB.payStatus(s.id) === q.pay) &&
      (!q.status || s.status === q.status));
  };
  App.route('/t/students', (ctx) => {
    const q = ctx.query; const rows = filterStudents(q).sort((a, b) => b.lastActive.localeCompare(a.lastActive));
    const total = App.state.students.length;
    const anyFilter = q.q || q.course || q.place || q.pay || q.status;
    const owing = rows.filter(s => DB.totalDue(s.id) > 0 && s.status === 'active');
    const sel = (key, items) => `<select class="select" data-change="tc-stu-filter" data-key="${key}">${items.map(([v, l]) => opt(v, l, (q[key] || '') === v)).join('')}</select>`;
    const html = `${UI.pageHead({ title: tt('الطلاب', 'Students'), sub: tt(`${total} طالب في كل الأماكن — أونلاين وسنتر النور وسنتر الأوائل`, `${total} students across all places — online, Al-Nour and Al-Awael`),
        actions: `<button class="btn btn-outline" data-action="tc-import-open">${UI.icon('upload')}${tt('استيراد CSV', 'Import CSV')}</button><button class="btn btn-outline" data-action="tc-invite-open">${UI.icon('link')}${tt('دعوة', 'Invite')}</button><button class="btn btn-primary" data-action="tc-add-student-open">${UI.icon('user-plus')}${tt('إضافة طالب', 'Add student')}</button>` })}
      <div class="card">
        <div class="toolbar">
          <div class="search">${UI.icon('search')}<input class="input" id="tc-stu-q" value="${H(q.q || '')}" placeholder="${tt('ابحث بالاسم أو الموبايل أو رقم الكارنيه…', 'Search name, phone or card no.…')}" data-change="tc-stu-live" data-enter="tc-stu-search"></div>
          ${sel('course', [['', tt('كل الكورسات', 'All courses')]].concat(myCourses().map(c => [c.id, L(c.title)])))}
          ${sel('place', [['', tt('كل الأماكن', 'All places')]].concat(DB.me().places.map(p => [p, DB.placeName(p)])))}
          ${sel('pay', [['', tt('كل حالات الدفع', 'Any payment')], ['paid', UI.statusLabel('paid')], ['partial', UI.statusLabel('partial')], ['pending', UI.statusLabel('pending')], ['unpaid', UI.statusLabel('unpaid')], ['refunded', UI.statusLabel('refunded')]])}
          ${sel('status', [['', tt('كل الحسابات', 'Any account')], ['active', UI.statusLabel('active')], ['suspended', UI.statusLabel('suspended')]])}
          ${anyFilter ? `<button class="btn btn-ghost btn-sm" data-action="go" data-href="#/t/students">${UI.icon('x')}${tt('مسح الفلاتر', 'Clear filters')}</button>` : ''}
          <button class="btn btn-wa btn-sm" style="margin-inline-start:auto" data-action="tc-stu-remind" data-n="${owing.length}" ${owing.length ? '' : 'disabled'}>${UI.icon('whatsapp')}${tt(`تذكير ${owing.length} عليهم فلوس`, `Remind ${owing.length} with dues`)}</button>
        </div>
        <div id="tc-stu-table">${rows.length ? UI.table({
          cols: [
            { label: tt('الطالب', 'Student'), main: true, render: s => `<div class="cell-user">${UI.stuAvatar(s)}<div><b>${H(L(s.name))}</b><small class="ltr">${s.phone}</small></div></div>` },
            { label: tt('الكورسات', 'Courses'), render: s => `<div class="row gap-4 wrap">${s.enrollments.map(e => { const c = DB.course(e.courseId); return c ? `<span class="tag" title="${H(L(c.title))}">${H(L(c.title)).slice(0, 22)}</span>` : ''; }).join('')}</div>` },
            { label: tt('المكان', 'Place'), render: s => UI.placeChip(s.place) },
            { label: tt('الحساب', 'Account'), render: s => UI.badge(s.status) },
            { label: tt('الدفع', 'Payment'), render: s => payBadge(s.id) },
            { label: tt('آخر نشاط', 'Last active'), render: s => `<span class="small">${App.ago(s.lastActive)}</span>` },
            { label: tt('التقدم', 'Progress'), render: s => `<div style="min-width:110px">${UI.progressLine(studentProgress(s))}</div>` },
          ], rows, rowHref: s => `#/t/students/${s.id}`,
        }) : ''}</div>
        <div id="tc-stu-empty" class="${rows.length ? 'hidden' : ''}">${UI.empty({ icon: 'users', title: anyFilter ? tt('مفيش طلاب بالمواصفات دي', 'No students match these filters') : tt('لسه مفيش طلاب', 'No students yet'), text: anyFilter ? tt('جرّب تغيّر البحث أو امسح الفلاتر.', 'Try another search or clear the filters.') : tt('ضيف أول طالب أو ابعت رابط دعوة.', 'Add your first student or send an invite link.'), action: anyFilter ? `<a class="btn btn-outline" href="#/t/students">${tt('مسح الفلاتر', 'Clear filters')}</a>` : `<button class="btn btn-primary" data-action="tc-add-student-open">${tt('إضافة طالب', 'Add student')}</button>` })}</div>
        <div id="tc-stu-pag" class="${rows.length ? '' : 'hidden'}">${UI.pagination(rows.length, total)}</div>
      </div>`;
    return { html, title: tt('الطلاب', 'Students') };
  }, { layout: 'teacher', nav: 'students' });
  App.change('tc-stu-filter', (el) => App.setQuery({ [el.dataset.key]: el.value || null }));
  App.action('tc-stu-search', (el) => App.setQuery({ q: el.value.trim() || null }));
  App.change('tc-stu-live', (el) => {
    const q = el.value.trim().toLowerCase(); let shown = 0;
    document.querySelectorAll('#tc-stu-table tbody tr').forEach(tr => { const hit = !q || tr.textContent.toLowerCase().includes(q); tr.classList.toggle('hidden', !hit); if (hit) shown++; });
    const tbl = document.getElementById('tc-stu-table'); const empty = document.getElementById('tc-stu-empty'); const pag = document.getElementById('tc-stu-pag');
    if (tbl) tbl.classList.toggle('hidden', shown === 0); if (empty) empty.classList.toggle('hidden', shown > 0);
    if (pag) { pag.classList.toggle('hidden', shown === 0); pag.innerHTML = UI.pagination(shown, App.state.students.length); }
  });
  App.action('tc-stu-remind', (el) => {
    const n = Number(el.dataset.n || 0);
    UI.confirm({ title: tt('إرسال تذكير بالمستحقات؟', 'Send payment reminders?'), body: tt(`هيتبعت قالب «تذكير بالمستحقات» على واتساب لأولياء أمور ${n} طالب في القائمة الحالية.`, `The “Payment reminder” WhatsApp template will go to the parents of ${n} students in the current list.`), ok: tt('إرسال', 'Send'),
      onOk: () => { UI.toast(tt('جاري الإرسال…', 'Sending…'), 'info'); setTimeout(() => UI.toast(tt(`تم إرسال ${n} رسالة واتساب (محاكاة)`, `${n} WhatsApp messages sent (simulated)`), 'success'), 1000); } });
  });
  App.action('tc-invite-open', () => {
    const me = DB.me(); const link = `https://${DB.siteUrl(me)}/join?ref=t1-dec`;
    const msg = tt(`أهلًا 👋 سجّل على منصة ${L(me.platform)} من الرابط ده: ${link}`, `Hi 👋 join ${L(me.platform)} using this link: ${link}`);
    UI.modal({ title: tt('دعوة طلاب', 'Invite students'), body: `
      <p class="muted">${tt('أي طالب يسجل من الرابط ده هيظهر عندك في قائمة الطلاب تلقائيًا.', 'Anyone who signs up with this link appears in your student list automatically.')}</p>
      <div class="field"><label>${tt('رابط الدعوة', 'Invite link')}</label><div class="input-group"><input class="input ltr" readonly value="${link}" style="text-align:start"><button class="btn btn-soft" style="border-radius:0" data-action="copy" data-text="${link}">${UI.icon('copy')}${tt('نسخ', 'Copy')}</button></div></div>
      <div class="field"><label>${tt('معاينة الرسالة', 'Message preview')}</label><div class="wa-chat">${UI.waBubble(msg)}</div></div>
      <div class="row gap-16 wrap mt-12" style="align-items:center">${UI.qr(link, 110)}<div class="muted small grow">${tt('أو اطبع الـ QR وحطه في السنتر — الطالب يصوّره ويسجل.', 'Or print the QR and post it at the center — students scan it to sign up.')}</div></div>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button><button class="btn btn-wa" data-action="tc-invite-wa">${UI.icon('whatsapp')}${tt('شارك على واتساب', 'Share on WhatsApp')}</button>` });
  });
  App.action('tc-invite-wa', () => { UI.closeModal(); UI.toast(tt('اتفتحت مشاركة واتساب بالرسالة (محاكاة)', 'WhatsApp share opened with the message (simulated)'), 'success'); });
  // ---- CSV import
  const IMPORT_ROWS = [
    { name: 'كريم ناصر', phone: '01098765431', parent: '01198765431', group: 'g1' },
    { name: 'ملك حسين', phone: '01098765432', parent: '01298765432', group: 'g1' },
    { name: 'سيف الدين عمرو', phone: '01598765433', parent: '01598765400', group: 'g2' },
  ];
  App.action('tc-import-open', () => {
    UI.modal({ title: tt('استيراد طلاب من CSV / Excel', 'Import students from CSV / Excel'), size: 'lg', body: `
      <div class="tc-steps-mini"><b>1. ${tt('اختيار الملف', 'Choose file')}</b>${ic('chevron-left')}<span>2. ${tt('ربط الأعمدة', 'Map columns')}</span>${ic('chevron-left')}<span>3. ${tt('استيراد', 'Import')}</span></div>
      <div id="tc-import-body"><div class="upload" data-action="tc-import-pick" style="padding:40px">${UI.icon('upload')}<b style="display:block;color:var(--text)">${tt('اختار ملف CSV أو Excel', 'Choose a CSV or Excel file')}</b><span class="small">${tt('الأعمدة المطلوبة: الاسم، الموبايل — اختياري: موبايل ولي الأمر، المجموعة', 'Required: name, mobile — optional: parent mobile, group')}</span></div>
      <p class="small muted mt-12">${tt('ملف تجريبي هيتم اختياره تلقائيًا (Prototype).', 'A sample file is picked automatically (prototype).')} <button class="link-btn small" data-action="toast" data-msg="${tt('القالب جاهز (محاكاة — مفيش تنزيل فعلي)', 'Template ready (simulated — no real download)')}">${tt('نزّل قالب فاضي', 'Download empty template')}</button></p></div>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" id="tc-import-go" data-action="tc-import-do" disabled>${UI.icon('check')}${tt('استيراد 3 طلاب', 'Import 3 students')}</button>` });
  });
  App.action('tc-import-pick', () => {
    const box = document.getElementById('tc-import-body'); if (!box) return;
    box.innerHTML = `<div class="text-center" style="padding:40px"><span class="spinner"></span><p class="muted mt-12">${tt('جاري قراءة students-dec.csv…', 'Reading students-dec.csv…')}</p></div>`;
    setTimeout(() => {
      const cols = [['الاسم', 'name', tt('اسم الطالب', 'Student name')], ['موبايل', 'phone', tt('موبايل الطالب', 'Student mobile')], ['ولي الأمر', 'parent', tt('موبايل ولي الأمر', 'Parent mobile')], ['المجموعة', 'group', tt('المجموعة', 'Group')]];
      box.innerHTML = `${UI.alert('success', tt('تم قراءة الملف', 'File read'), ` students-dec.csv · ${tt('3 صفوف، 4 أعمدة', '3 rows, 4 columns')}`)}
        <h4 class="mt-16 mb-8">${tt('ربط الأعمدة', 'Column mapping')}</h4>
        <div class="tc-mapping">${cols.map(c => `<span class="tag mono">${c[0]}</span><span class="tc-arrow muted">${ic('arrow-left')}</span><select class="select">${opt(c[1], c[2], true)}${opt('skip', tt('تجاهل العمود', 'Skip column'))}</select>`).join('')}</div>
        <h4 class="mt-16 mb-8">${tt('معاينة', 'Preview')}</h4>
        <div class="card">${UI.table({ cols: [{ label: tt('الاسم', 'Name'), main: true, render: r => H(r.name) }, { label: tt('الموبايل', 'Mobile'), render: r => `<span class="ltr">${r.phone}</span>` }, { label: tt('ولي الأمر', 'Parent'), render: r => `<span class="ltr">${r.parent}</span>` }, { label: tt('المجموعة', 'Group'), render: r => H(L(DB.group(r.group).name)) }, { label: '', render: () => `<span class="badge b-success">${tt('سليم', 'Valid')}</span>` }], rows: IMPORT_ROWS })}</div>`;
      const go = document.getElementById('tc-import-go'); if (go) go.disabled = false;
    }, 900);
  });
  App.action('tc-import-do', (el) => {
    el.disabled = true; el.innerHTML = `<span class="spinner" style="width:16px;height:16px;border-width:2px"></span> ${tt('جاري الاستيراد…', 'Importing…')}`;
    setTimeout(() => { UI.closeModal(); UI.toast(tt('تم استيراد 3 طلاب (محاكاة — مش هيتضافوا لبيانات العرض)', '3 students imported (simulated — not added to demo data)'), 'success'); }, 900);
  });

  // ======================================================================
  // STUDENT — profile
  // ======================================================================
  const studentActivity = (s) => {
    const ev = [];
    ev.push({ at: s.joined + 'T09:00', icon: 'user-plus', text: tt('انضم للمنصة', 'Joined the platform') });
    App.state.transactions.filter(x => x.studentId === s.id).forEach(x => ev.push({ at: x.date, icon: 'wallet', text: `${UI.statusLabel(x.status)} · ${App.money(x.amount)} · ${UI.methodLabel(x.method)} — ${DB.actorName(x.by)}` }));
    App.state.sessions.filter(x => x.attendance[s.id]).forEach(x => ev.push({ at: x.date + 'T' + x.time, icon: 'check-square', text: `${UI.statusLabel(x.attendance[s.id])} — ${H(L(DB.group(x.groupId).name))}` }));
    DB.studentResults(s.id).forEach(r => { const e = DB.exam(r.examId); ev.push({ at: r.submitted, icon: 'clipboard', text: `${H(L(e.title))}: ${r.score}/${r.total}` }); });
    (s.notes || []).forEach(n => ev.push({ at: n.date + 'T10:00', icon: 'edit', text: tt('ملاحظة: ', 'Note: ') + H(L(n.text)) }));
    App.state.waLog.filter(w => w.to === s.id).forEach(w => { const tp = App.state.waTemplates.find(x => x.id === w.templateId); ev.push({ at: w.at, icon: 'whatsapp', text: tt('واتساب: ', 'WhatsApp: ') + (tp ? H(L(tp.name)) : '') + ' — ' + UI.statusLabel(w.status) }); });
    return ev.sort((a, b) => b.at.localeCompare(a.at));
  };
  const parentReportText = (s) => {
    const tp = App.state.waTemplates.find(x => x.key === 'report');
    const res = DB.studentResults(s.id).slice().sort((a, b) => b.submitted.localeCompare(a.submitted))[0];
    const due = DB.totalDue(s.id); const rate = DB.attendanceRate(s.id);
    const vars = {
      student_name: L(s.name), period: tt('ديسمبر 2026', 'December 2026'),
      attendance: rate == null ? tt('لا يحضر في السنتر (أونلاين)', 'Online only — no class sessions') : rate + '%',
      last_exam: res ? `${L(DB.exam(res.examId).title)} — ${res.score}/${res.total}` : tt('لم يمتحن بعد', 'No exams yet'),
      progress: studentProgress(s) + '%', dues: due ? App.money(due) : tt('لا يوجد ✅', 'None ✅'), teacher: L(DB.me().short),
    };
    return L(tp ? tp.body : LL('', '')).replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
  };
  App.route('/t/students/:id', (ctx) => {
    const s = DB.student(ctx.params.id); if (!s) return notFound(['الطالب', 'Student'], '#/t/students');
    const tab = ctx.query.tab || 'overview';
    const dues = DB.dues(s.id); const totalDue = DB.totalDue(s.id); const rate = DB.attendanceRate(s.id);
    const results = DB.studentResults(s.id); const avgScore = results.filter(r => r.status === 'graded').length ? Math.round(avg(results.filter(r => r.status === 'graded').map(r => r.score / r.total * 100))) : null;
    const txs = txSorted(App.state.transactions.filter(x => x.studentId === s.id));
    const myGroups = s.groups.map(g => DB.group(g)).filter(Boolean);
    const sessions = App.state.sessions.filter(x => s.groups.includes(x.groupId) && (x.status === 'completed' || x.attendance[s.id])).sort((a, b) => b.date.localeCompare(a.date));
    let body = '';
    if (tab === 'overview') {
      body = `<div class="grid-4 mb-16">
          ${UI.stat({ label: tt('حضور الحصص', 'Class attendance'), value: rate == null ? '—' : App.pct(rate), icon: 'check-square', tone: rate != null && rate < 75 ? 'warning' : 'teal', sub: rate == null ? tt('مش مسجل في مجموعة', 'Not in a group') : tt('من الحصص اللي فاتت', 'Of past sessions') })}
          ${UI.stat({ label: tt('متوسط الدرجات', 'Avg score'), value: avgScore == null ? '—' : App.pct(avgScore), icon: 'trophy', tone: 'warning', sub: `${results.length} ${tt('امتحان', 'exams')}` })}
          ${UI.stat({ label: tt('المتبقي عليه', 'Balance due'), value: App.money(totalDue), icon: 'wallet', tone: totalDue ? 'danger' : 'success', href: `#/t/students/${s.id}?tab=payments` })}
          ${UI.stat({ label: tt('التقدم في المحتوى', 'Content progress'), value: App.pct(studentProgress(s)), icon: 'play-circle', sub: tt('فيديوهات ودروس أونلاين', 'Online videos & lessons') })}
        </div>
        <div class="split">
          ${card(tt('الكورسات', 'Courses'), `<ul class="list">${s.enrollments.map(e => { const c = DB.course(e.courseId); const d = dues.find(x => x.courseId === e.courseId); return `<li><span class="avatar" style="border-radius:10px;background:linear-gradient(135deg,${c.cover[0]},${c.cover[1]})">${ic(c.icon || 'book')}</span><div class="grow"><a href="#/t/courses/${c.id}" style="color:inherit;font-weight:600">${H(L(c.title))}</a><div style="max-width:240px">${UI.progressLine(e.progress)}</div></div>${d ? UI.badge(d.status) : ''}</li>`; }).join('')}</ul>`, { pad: false })}
          ${card(tt('آخر نشاط', 'Recent activity'), `<ul class="timeline">${studentActivity(s).slice(0, 5).map(a => `<li><b style="display:block;font-weight:500">${a.text}</b><small class="muted">${App.datetime(a.at)}</small></li>`).join('')}</ul>`, { actions: `<a class="btn btn-ghost btn-sm" href="#/t/students/${s.id}?tab=activity">${tt('الكل', 'All')}</a>` })}
        </div>`;
    } else if (tab === 'courses') {
      body = `<div class="card">${UI.table({ cols: [
        { label: tt('الكورس', 'Course'), main: true, render: e => { const c = DB.course(e.courseId); return `<a href="#/t/courses/${c.id}" style="font-weight:600">${H(L(c.title))}</a><small class="muted" style="display:block">${UI.saleTypeLabel(c.saleType)}</small>`; } },
        { label: tt('مشترك من', 'Since'), render: e => App.date(e.since) },
        { label: tt('ينتهي', 'Expires'), render: e => `${App.date(e.expires)}${e.expires <= '2026-12-31' ? ` <span class="badge b-warning no-dot">${tt('قريب', 'Soon')}</span>` : ''}` },
        { label: tt('التقدم', 'Progress'), render: e => `<div style="min-width:130px">${UI.progressLine(e.progress)}</div>` },
        { label: tt('الدفع', 'Payment'), render: e => { const d = dues.find(x => x.courseId === e.courseId); return d ? UI.badge(d.status) : '—'; } },
      ], rows: s.enrollments, empty: UI.empty({ icon: 'book', title: tt('مش مشترك في كورسات', 'Not enrolled in any course') }) })}</div>`;
    } else if (tab === 'payments') {
      body = `<div class="card mb-16"><div class="card-head"><h3>${tt('المستحقات', 'Dues')}</h3><div class="row gap-6"><span class="muted small">${tt('المعلّق مش محسوب مدفوع', 'Pending is never counted as paid')}</span><button class="btn btn-primary btn-sm" data-action="tc-pay-open" data-id="${s.id}">${UI.icon('plus')}${tt('تسجيل دفعة', 'Record payment')}</button></div></div>
        ${UI.table({ cols: [
          { label: tt('الكورس', 'Course'), main: true, render: d => `<b>${H(L(d.course.title))}</b>${d.course.saleType === 'monthly' ? `<small class="muted" style="display:block">${tt('اشتراك شهري', 'Monthly')} × ${DB.monthsBetween(s.enrollments.find(e => e.courseId === d.courseId).since, App.state.today)}</small>` : ''}` },
          { label: tt('المطلوب', 'Required'), render: d => `<span class="num">${App.money(d.required)}</span>` },
          { label: tt('المدفوع', 'Paid'), render: d => `<span class="num" style="color:var(--success);font-weight:600">${App.money(d.paid)}</span>` },
          { label: tt('قيد المراجعة', 'Pending'), render: d => d.pending ? `<span class="num tc-pending-amt">${App.money(d.pending)}</span>` : '—' },
          { label: tt('المتبقي', 'Remaining'), render: d => `<b class="num" style="${d.remaining ? 'color:var(--danger)' : ''}">${App.money(d.remaining)}</b>` },
          { label: t('common.status'), render: d => UI.badge(d.status) },
        ], rows: dues })}
        <div class="card-foot row between"><span>${tt('إجمالي المتبقي', 'Total remaining')}</span><b class="num" style="font-size:17px;${totalDue ? 'color:var(--danger)' : 'color:var(--success)'}">${App.money(totalDue)}</b></div></div>
        ${s.wallet ? UI.alert('info', tt(`رصيد المحفظة: ${App.money(s.wallet)}`, `Wallet balance: ${App.money(s.wallet)}`), tt(' ممكن يستخدمه في الشراء أو تسجله كدفعة.', ' Can be used for purchases or recorded as a payment.')) + '<div class="mb-16"></div>' : ''}
        ${card(tt('العمليات', 'Transactions'), UI.table({ cols: [
          { label: tt('العملية', 'Transaction'), main: true, render: x => `<b class="mono small">${x.id}</b><small class="muted" style="display:block">${x.courseId ? H(L(DB.course(x.courseId).title)) : ''}</small>` },
          { label: t('common.date'), render: x => App.datetime(x.date) },
          { label: tt('الطريقة', 'Method'), render: x => UI.method(x.method) },
          { label: tt('المكان', 'Place'), render: x => UI.placeChip(x.place) },
          { label: tt('سجّلها', 'Recorded by'), render: x => DB.actorName(x.by) },
          { label: t('common.amount'), render: x => `<b class="num ${x.status === 'pending' ? 'tc-pending-amt' : ''}">${x.status === 'refunded' ? '−' : ''}${App.money(x.amount)}</b>` },
          { label: t('common.status'), render: x => UI.badge(x.status) },
        ], rows: txs, empty: UI.empty({ icon: 'wallet', title: tt('مفيش عمليات لسه', 'No transactions yet'), text: tt('سجل أول دفعة للطالب.', 'Record the student’s first payment.') }) }), { pad: false })}`;
    } else if (tab === 'attendance') {
      body = `<div class="split">
        ${card(tt('حضور الحصص', 'Class attendance'), sessions.length ? UI.table({ cols: [
          { label: tt('الحصة', 'Session'), main: true, render: x => `<b>${sessionLabel(x)}</b><small class="muted" style="display:block">${H(L(DB.group(x.groupId).name))} · ${x.topic ? H(L(x.topic)) : ''}</small>` },
          { label: tt('المكان', 'Place'), render: x => UI.placeChip(x.place) },
          { label: t('common.status'), render: x => x.attendance[s.id] ? UI.badge(x.attendance[s.id]) : `<span class="muted small">${tt('لم يُسجل', 'Not recorded')}</span>` },
          { label: '', render: x => `<a class="btn btn-ghost btn-sm" href="#/t/attendance?session=${x.id}">${tt('فتح', 'Open')}</a>` },
        ], rows: sessions.slice(0, 20) }) : UI.empty({ icon: 'calendar', title: tt('مش مسجل في مجموعات', 'Not in any group'), text: tt('الطالب ده أونلاين بس — مفيش حصص حضور.', 'This student is online only — no class sessions.') }), { pad: false, sub: rate == null ? '' : tt(`نسبة الحضور ${rate}%`, `Attendance rate ${rate}%`) })}
        ${card(tt('مشاهدة الفيديو ≠ حضور الحصة', 'Video progress ≠ class attendance'), `${UI.alert('info', tt('مقياسين مختلفين', 'Two different measures'), tt(' الحضور = وجود الطالب في الحصة (سنتر أو لايف). التقدم = الدروس اللي خلّصها أونلاين.', ' Attendance = being in the class (center or live). Progress = lessons completed online.'))}
          <div class="col gap-16 mt-16">${s.enrollments.map(e => { const c = DB.course(e.courseId); const n = DB.lessons(c.id).length; return `<div><div class="row between small mb-8"><b>${H(L(c.title))}</b><span class="muted">${(e.done || []).length}/${n} ${tt('درس', 'lessons')}</span></div>${UI.progressLine(e.progress, 'teal')}</div>`; }).join('')}</div>`)}
      </div>`;
    } else if (tab === 'exams') {
      body = `<div class="card">${UI.table({ cols: [
        { label: tt('الامتحان', 'Exam'), main: true, render: r => `<a href="#/t/exams/${r.examId}/results" style="font-weight:600">${H(L(DB.exam(r.examId).title))}</a><small class="muted" style="display:block">${App.datetime(r.submitted)}</small>` },
        { label: tt('الدرجة', 'Score'), render: r => `<b class="num">${r.score}/${r.total}</b> <span class="muted small">(${Math.round(r.score / r.total * 100)}%)</span>` },
        { label: tt('الترتيب', 'Rank'), render: r => { const k = DB.rank(r.examId, s.id); return k ? `<span class="badge ${k <= 3 ? 'b-warning' : 'b-neutral'} no-dot">#${k} ${tt('من', 'of')} ${DB.examResults(r.examId).length}</span>` : '—'; } },
        { label: tt('النتيجة', 'Result'), render: r => r.status === 'needsGrading' ? UI.badge('needsGrading') : UI.badge(r.score / r.total * 100 >= DB.exam(r.examId).passPct ? 'pass' : 'fail') },
      ], rows: results, empty: UI.empty({ icon: 'clipboard', title: tt('مفيش امتحانات لسه', 'No exams yet') }) })}</div>`;
    } else if (tab === 'assignments') {
      const asg = App.state.assignments.filter(a => s.enrollments.some(e => e.courseId === a.courseId));
      body = `<div class="card">${UI.table({ cols: [
        { label: tt('الواجب', 'Assignment'), main: true, render: a => `<b>${H(L(a.title))}</b><small class="muted" style="display:block">${tt('التسليم', 'Due')} ${App.datetime(a.due)}</small>` },
        { label: t('common.status'), render: a => { const sub = App.state.submissions.find(x => x.assignmentId === a.id && x.studentId === s.id); return UI.badge(sub ? sub.status : (a.due < App.state.today ? 'late' : 'notSubmitted')); } },
        { label: tt('سلّم في', 'Submitted'), render: a => { const sub = App.state.submissions.find(x => x.assignmentId === a.id && x.studentId === s.id); return sub ? App.datetime(sub.at) : '—'; } },
        { label: tt('الدرجة', 'Grade'), render: a => { const sub = App.state.submissions.find(x => x.assignmentId === a.id && x.studentId === s.id); return sub && sub.grade != null ? `<b class="num">${sub.grade}/${a.marks}</b>` : '—'; } },
      ], rows: asg, empty: UI.empty({ icon: 'edit', title: tt('مفيش واجبات', 'No assignments') }) })}</div>`;
    } else if (tab === 'video') {
      body = `<div class="col gap-16">${s.enrollments.map(e => { const c = DB.course(e.courseId); const ls = DB.lessons(c.id); return card(H(L(c.title)), `<ul class="list">${ls.map(l => { const done = (e.done || []).includes(l.id); return `<li>${UI.lessonIcon(l.type)}<div class="grow"><b style="font-weight:500">${H(L(l.title))}</b><small class="muted" style="display:block">${UI.lessonTypeLabel(l.type)}${l.dur ? ' · ' + l.dur : ''}</small></div>${done ? UI.badge('done') : e.lastLesson === l.id ? UI.badge('inprogress') : `<span class="muted small">${tt('لم يبدأ', 'Not started')}</span>`}</li>`; }).join('') || `<li class="muted">${tt('مفيش دروس', 'No lessons')}</li>`}</ul>`, { pad: false, sub: `${(e.done || []).length}/${ls.length} · ${e.progress}%`, actions: `<div style="width:140px">${UI.progressLine(e.progress, 'teal')}</div>` }); }).join('')}</div>`;
    } else if (tab === 'devices') {
      body = `${s.devices.some(d => d.flagged) ? UI.alert('warning', tt('جهاز جديد غير معتاد', 'Unusual new device'), tt(' اتسجل دخول من جهاز جديد في مدينة مختلفة. لو مش الطالب، اخرجه من الجهاز.', ' A login from a new device in a different city. If it isn’t the student, sign it out.')) + '<div class="mb-16"></div>' : ''}
        ${card(tt(`الأجهزة (${s.devices.length} من ${App.state.devicePolicy.maxDevices})`, `Devices (${s.devices.length} of ${App.state.devicePolicy.maxDevices})`), s.devices.length ? `<ul class="list">${s.devices.map(d => `<li><span class="li-ic" style="${d.flagged ? 'background:var(--warning-bg);color:var(--warning)' : ''}">${UI.icon(d.type === 'laptop' ? 'laptop' : d.type === 'tablet' ? 'tablet' : 'phone')}</span><div class="grow"><b>${H(d.name)}</b> ${d.current ? `<span class="badge b-success no-dot">${tt('الجهاز الأساسي', 'Primary')}</span>` : ''} ${d.flagged ? `<span class="badge b-warning">${tt('مشبوه', 'Flagged')}</span>` : ''}<small class="muted" style="display:block">${[d.os, d.browser, L(d.city)].filter(Boolean).map(H).join(' · ')} · ${tt('آخر دخول', 'Last seen')} ${App.ago(d.last)}</small></div><button class="btn btn-danger-soft btn-sm" data-action="tc-dev-out" data-id="${s.id}" data-dev="${d.id}">${UI.icon('logout')}${tt('تسجيل خروج', 'Sign out')}</button></li>`).join('')}</ul>` : UI.empty({ icon: 'laptop', title: tt('مفيش أجهزة', 'No devices'), text: tt('الطالب هيقدر يسجل دخول من جهاز جديد.', 'The student can log in from a new device.') }), { pad: false })}`;
    } else if (tab === 'notes') {
      body = `<div class="split">${card(tt('الملاحظات', 'Notes'), (s.notes || []).length ? `<ul class="timeline">${s.notes.map(n => `<li><b style="display:block;font-weight:500;white-space:pre-wrap">${H(L(n.text))}</b><small class="muted">${DB.actorName(n.by)} · ${App.date(n.date)}</small></li>`).join('')}</ul>` : UI.empty({ icon: 'edit', title: tt('مفيش ملاحظات', 'No notes yet'), text: tt('الملاحظات داخلية — الطالب وولي الأمر مش بيشوفوها.', 'Notes are internal — students and parents don’t see them.') }))}
        ${card(tt('إضافة ملاحظة', 'Add a note'), `<form data-submit="tc-add-note"><input type="hidden" name="id" value="${s.id}">${fld('text', tt('الملاحظة', 'Note'), `<textarea class="textarea" name="text" placeholder="${tt('مثال: محتاج متابعة في التكامل…', 'e.g. Needs follow-up on integration…')}"></textarea>`, { err: tt('اكتب الملاحظة الأول', 'Write the note first'), hint: tt('داخلية — للمدرس والمساعدين فقط', 'Internal — teacher & assistants only') })}<button class="btn btn-primary" type="submit">${UI.icon('plus')}${tt('حفظ الملاحظة', 'Save note')}</button></form>`)}</div>`;
    } else if (tab === 'activity') {
      const ev = studentActivity(s);
      body = card(tt('سجل النشاط', 'Activity log'), `<ul class="timeline">${ev.slice(0, 40).map(a => `<li><b style="display:block;font-weight:500">${a.text}</b><small class="muted">${App.datetime(a.at)}</small></li>`).join('')}</ul>`, { sub: tt('مجمّع من المدفوعات والحضور والامتحانات والرسائل', 'Compiled from payments, attendance, exams and messages') });
    }
    const html = `${UI.pageHead({ title: '', crumbs: [{ label: tt('الطلاب', 'Students'), href: '#/t/students' }, { label: H(L(s.name)) }] }).replace('<h1></h1>', '')}
      <div class="card card-pad mb-16"><div class="tc-profile-head">
        ${UI.stuAvatar(s, 'xl')}
        <div class="grow" style="min-width:220px">
          <div class="row gap-6 wrap"><h1 style="font-size:22px">${H(L(s.name))}</h1>${UI.badge(s.status)}${payBadge(s.id)}</div>
          <dl class="kv mt-8"><dt>${tt('الموبايل', 'Mobile')}</dt><dd><span class="ltr">${s.phone}</span></dd><dt>${tt('ولي الأمر', 'Parent')}</dt><dd>${s.parent.phone ? `<span class="ltr">${s.parent.phone}</span> · ${H(L(s.parent.relation))}` : '—'}</dd><dt>${tt('المكان', 'Place')}</dt><dd>${UI.placeChip(s.place)}</dd><dt>${tt('المجموعات', 'Groups')}</dt><dd>${myGroups.length ? myGroups.map(g => `<a href="#/t/groups/${g.id}">${H(L(g.name))}</a>`).join('، ') : '—'}</dd><dt>${tt('الكارنيه', 'Card')}</dt><dd class="mono">${s.card}</dd></dl>
        </div>
        <div class="col gap-6" style="min-width:210px">
          <button class="btn btn-wa" data-action="tc-report-open" data-id="${s.id}">${UI.icon('whatsapp')}${tt('تقرير لولي الأمر', 'Parent report')}</button>
          <button class="btn btn-outline" data-action="tc-idcard-open" data-id="${s.id}">${UI.icon('qr')}${tt('طباعة الكارنيه', 'Print ID card')}</button>
          <button class="btn btn-outline" data-action="tc-pay-open" data-id="${s.id}">${UI.icon('cash')}${tt('تسجيل دفعة', 'Record payment')}</button>
          ${s.status === 'suspended' ? `<button class="btn btn-success" data-action="tc-stu-status" data-id="${s.id}">${UI.icon('unlock')}${tt('تفعيل الحساب', 'Activate account')}</button>` : `<button class="btn btn-danger-soft" data-action="tc-stu-status" data-id="${s.id}">${UI.icon('lock')}${tt('إيقاف الحساب', 'Suspend account')}</button>`}
        </div>
      </div></div>
      ${s.status === 'suspended' ? UI.alert('danger', tt('الحساب موقوف', 'Account suspended'), tt(' الطالب مش هيقدر يدخل المحتوى أو الامتحانات لحد ما تفعّله.', ' The student can’t access content or exams until you reactivate.')) + '<div class="mb-16"></div>' : ''}
      ${UI.tabs([['overview', tt('نظرة عامة', 'Overview')], ['courses', tt('الكورسات', 'Courses'), s.enrollments.length], ['payments', tt('المدفوعات', 'Payments')], ['attendance', tt('الحضور', 'Attendance')], ['exams', tt('الامتحانات', 'Exams'), results.length], ['assignments', tt('الواجبات', 'Assignments')], ['video', tt('تقدم الفيديو', 'Video progress')], ['devices', tt('الأجهزة', 'Devices'), s.devices.length], ['notes', tt('ملاحظات', 'Notes'), (s.notes || []).length], ['activity', tt('سجل النشاط', 'Activity')]].map(x => ({ key: x[0], label: x[1], count: x[2] })), tab)}
      ${body}`;
    return { html, title: L(s.name) };
  }, { layout: 'teacher', nav: 'students' });

  App.action('tc-stu-status', (el) => {
    const s = DB.student(el.dataset.id); if (!s) return; const suspend = s.status !== 'suspended';
    UI.confirm({ title: suspend ? tt('إيقاف حساب الطالب؟', 'Suspend this student?') : tt('تفعيل الحساب؟', 'Reactivate account?'),
      body: suspend ? tt(`${H(L(s.name))} هيتقفل عليه الدخول فورًا من كل الأجهزة. بياناته ومدفوعاته هتفضل محفوظة.`, `${H(L(s.name))} will be signed out of all devices immediately. Data and payments are kept.`) : tt(`${H(L(s.name))} هيقدر يدخل المحتوى تاني.`, `${H(L(s.name))} will regain access to content.`),
      ok: suspend ? tt('إيقاف', 'Suspend') : tt('تفعيل', 'Activate'), danger: suspend,
      onOk: () => { s.status = suspend ? 'suspended' : 'active'; App.save(); App.rerender(); UI.toast(suspend ? tt('تم إيقاف الحساب', 'Account suspended') : tt('تم تفعيل الحساب', 'Account activated'), 'success'); } });
  });
  App.action('tc-report-open', (el) => {
    const s = DB.student(el.dataset.id); if (!s) return; const text = parentReportText(s);
    UI.modal({ title: tt('تقرير ولي الأمر على واتساب', 'Parent report on WhatsApp'), body: `
      <div class="row between mb-12 wrap"><span class="muted small">${tt('إلى', 'To')}: <b class="ltr">${s.parent.phone || '—'}</b> (${H(L(s.parent.relation))})</span><span class="tag">${tt('قالب: تقرير ولي الأمر', 'Template: Parent report')}</span></div>
      <div class="wa-chat">${UI.waBubble(text)}</div>
      ${s.parent.phone ? '' : UI.alert('warning', tt('مفيش رقم ولي أمر', 'No parent number'), tt(' ضيف الرقم الأول.', ' Add one first.'))}
      <p class="muted small mt-12 mb-0">${tt('البيانات اتملت تلقائيًا من الحضور والامتحانات والمدفوعات.', 'Filled automatically from attendance, exams and payments.')}</p>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-wa" data-action="tc-report-send" data-id="${s.id}" ${s.parent.phone ? '' : 'disabled'}>${UI.icon('send')}${tt('إرسال', 'Send')}</button>` });
  });
  App.action('tc-report-send', (el) => {
    const s = DB.student(el.dataset.id); if (!s) return;
    el.disabled = true; el.innerHTML = `<span class="spinner" style="width:16px;height:16px;border-width:2px"></span>`;
    setTimeout(() => { App.state.waLog.unshift({ id: DB.uid('wl'), at: stamp(), templateId: 'w7', to: s.id, status: 'sent' }); App.save(); UI.closeModal(); UI.toast(tt('تم إرسال التقرير لولي الأمر ✓', 'Report sent to the parent ✓'), 'success'); App.rerender(); }, 800);
  });
  App.action('tc-idcard-open', (el) => {
    const s = DB.student(el.dataset.id); if (!s) return;
    UI.modal({ title: tt('كارنيه الطالب', 'Student ID card'), body: `<div class="row" style="justify-content:center;padding:10px 0">${UI.idCard(s, DB.me())}</div><p class="muted small text-center mb-0">${tt('الـ QR بيستخدمه المساعد في تسجيل الحضور والتحصيل.', 'The assistant scans the QR for attendance and cash collection.')}</p>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button><button class="btn btn-primary" data-action="tc-print">${UI.icon('print')}${tt('طباعة', 'Print')}</button>` });
  });
  App.action('tc-print', () => { UI.toast(tt('جاري فتح نافذة الطباعة…', 'Opening print dialog…'), 'info'); setTimeout(() => { try { window.print(); } catch (e) { } }, 300); });
  App.action('tc-dev-out', (el) => {
    const s = DB.student(el.dataset.id); const d = s && s.devices.find(x => x.id === el.dataset.dev); if (!d) return;
    UI.confirm({ title: tt('تسجيل خروج الجهاز؟', 'Sign out device?'), body: tt(`«${H(d.name)}» هيتشال من أجهزة الطالب ومحتاج OTP عشان يدخل تاني.`, `“${H(d.name)}” will be removed and will need an OTP to log in again.`), ok: tt('تسجيل خروج', 'Sign out'), danger: true,
      onOk: () => { s.devices = s.devices.filter(x => x.id !== d.id); App.save(); App.rerender(); UI.toast(tt('تم تسجيل خروج الجهاز', 'Device signed out'), 'success'); } });
  });
  App.submit('tc-add-note', (data, form) => {
    const s = DB.student(data.id); if (!s) return; const text = String(data.text || '').trim();
    clearErrs(form); if (!text) { setErr(form, 'text'); return; }
    s.notes = [{ date: App.state.today, by: T1, text: LL(text, text) }].concat(s.notes || []); App.save(); App.rerender(); UI.toast(tt('تم حفظ الملاحظة', 'Note saved'), 'success');
  });
  // ---- record payment
  App.action('tc-pay-open', (el) => {
    const s = DB.student(el.dataset.id); if (!s) return; const dues = DB.dues(s.id); const first = dues.find(d => d.remaining > 0) || dues[0];
    UI.modal({ title: tt('تسجيل دفعة', 'Record payment'), body: `<form data-submit="tc-record-payment" id="tc-pay-form" novalidate><input type="hidden" name="id" value="${s.id}">
      <div class="row gap-6 mb-16">${UI.stuAvatar(s, 'sm')}<b>${H(L(s.name))}</b><span class="muted small" style="margin-inline-start:auto">${tt('إجمالي المتبقي', 'Total due')} <b class="num">${App.money(DB.totalDue(s.id))}</b></span></div>
      <div class="form-grid">
        ${fld('course', tt('الكورس', 'Course'), `<select class="select" name="course">${dues.map(d => opt(d.courseId, `${L(d.course.title)} — ${tt('متبقي', 'due')} ${App.money(d.remaining)}`, first && d.courseId === first.courseId)).join('')}</select>`, { full: true })}
        ${fld('amount', tt('المبلغ', 'Amount') + ' *', `<div class="input-group"><input class="input num" type="number" min="1" name="amount" value="${first ? first.remaining || '' : ''}"><span class="addon">${tt('ج.م', 'EGP')}</span></div>`, { hint: tt('ممكن تسجل دفعة جزئية', 'Partial payments allowed'), err: tt('اكتب مبلغ أكبر من صفر', 'Enter an amount above zero') })}
        ${fld('method', tt('طريقة الدفع', 'Method'), `<select class="select" name="method">${['cash', 'instapay', 'vodafone', 'wallet'].map(m => opt(m, UI.methodLabel(m) + (m === 'wallet' ? ` (${App.money(s.wallet || 0)})` : ''), m === 'cash')).join('')}</select>`, { err: tt('رصيد المحفظة مش كفاية', 'Not enough wallet balance') })}
        ${fld('place', tt('المكان', 'Place'), `<select class="select" name="place">${placeOptions(s.place)}</select>`)}
        ${fld('coupon', tt('كوبون (اختياري)', 'Coupon (optional)'), `<input class="input mono" name="coupon" placeholder="SAVE10" style="text-transform:uppercase">`, { err: tt('الكوبون غير صالح', 'Invalid coupon'), hint: tt('بيتسجل كملاحظة على العملية', 'Saved as a note on the transaction') })}
      </div>
      ${UI.alert('neutral', tt('هيتسجل باسمك', 'Recorded under your name'), ` ${L(DB.me().short)} · ${App.date(App.state.today)}`)}</form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="tc-submit-form" data-form="tc-pay-form">${UI.icon('check')}${tt('تسجيل الدفعة', 'Record payment')}</button>` });
  });
  /** record a teacher payment; returns {ok, errors, tx, remaining} */
  const recordPayment = (data) => {
    const s = DB.student(data.id); if (!s) return { ok: false, errors: { id: 1 } };
    const errors = {}; const amount = Math.round(Number(data.amount || 0)); const code = String(data.coupon || '').trim().toUpperCase();
    if (!(amount > 0)) errors.amount = 1;
    if (data.method === 'wallet' && amount > (s.wallet || 0)) errors.method = 1;
    const cp = code ? App.state.coupons.find(c => c.code === code) : null; if (code && !cp) errors.coupon = 1;
    if (Object.keys(errors).length) return { ok: false, errors };
    if (data.method === 'wallet') { s.wallet -= amount; s.walletMoves = (s.walletMoves || []).concat([{ date: stamp(), type: 'purchase', amount: -amount, note: LL('دفعة مسجلة من المدرس', 'Payment recorded by teacher') }]); }
    if (cp) cp.uses = (cp.uses || 0) + 1;
    const tx = addTx({ studentId: s.id, courseId: data.course || (s.enrollments[0] || {}).courseId, place: data.place || s.place, amount, method: data.method || 'cash', by: T1, note: cp ? LL(`كوبون ${cp.code}`, `Coupon ${cp.code}`) : undefined });
    App.save();
    return { ok: true, tx, remaining: DB.totalDue(s.id) };
  };
  App.submit('tc-record-payment', (data, form) => {
    clearErrs(form); const r = recordPayment(data);
    if (!r.ok) { Object.keys(r.errors).forEach(k => setErr(form, k)); return; }
    UI.closeModal(); App.rerender();
    UI.toast(tt(`تم تسجيل ${App.money(r.tx.amount)} — المتبقي ${App.money(r.remaining)}`, `${App.money(r.tx.amount)} recorded — remaining ${App.money(r.remaining)}`), 'success');
  });

  // ======================================================================
  // GROUPS — list + calendar
  // ======================================================================
  const WEEK0 = '2026-12-12', WMIN = -4, WMAX = 2;
  const slotsLabel = (g) => g.slots.map(sl => `${dayLabel(sl.day)} ${App.time(sl.time)}`).join(' · ');
  App.route('/t/groups', (ctx) => {
    const tab = ctx.query.tab || 'list';
    const groups = DB.groups(T1);
    let body = '';
    if (tab === 'list') {
      body = groups.length ? `<div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${groups.map(g => {
        const n = DB.groupStudents(g.id).length; const fill = Math.round(n / g.capacity * 100); const c = DB.course(g.courseId); const rate = DB.groupAttendanceRate(g.id); const asst = g.assistantId ? DB.staff(g.assistantId) : null;
        const next = DB.sessions({ groupId: g.id, from: App.state.today }).filter(x => x.status !== 'cancelled').sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
        return `<div class="card tc-gcard"><div class="card-body col gap-6">
          <div class="row between top"><div><h3><a href="#/t/groups/${g.id}" style="color:inherit">${H(L(g.name))}</a></h3><div class="muted small">${c ? H(L(c.title)) : '—'}</div></div>${UI.placeChip(g.place)}</div>
          <div class="tc-gslots mt-4">${g.slots.map(sl => `<span class="tag">${ic('clock', 'vertical-align:-3px')} ${dayLabel(sl.day)} ${App.time(sl.time)} · ${sl.dur} ${tt('د', 'min')}</span>`).join('')}</div>
          <div class="row between small mt-8"><span class="muted">${ic('door', 'vertical-align:-3px')} ${roomName(g.place, g.roomId)}</span><span class="muted">${ic('user', 'vertical-align:-3px')} ${asst ? H(L(asst.name)) : tt('بدون مساعد', 'No assistant')}</span></div>
          <div class="mt-8"><div class="row between small mb-8"><span>${tt('الأماكن المشغولة', 'Seats taken')}</span><b class="num">${n}/${g.capacity}</b></div>${UI.progress(fill, fill >= 90 ? 'danger' : fill >= 70 ? 'warning' : 'teal')}</div>
          <div class="row between small mt-8"><span class="muted">${tt('نسبة الحضور', 'Attendance')}</span><b class="num" style="color:${rate != null && rate < 75 ? 'var(--danger)' : 'var(--success)'}">${App.pct(rate)}</b></div>
        </div><div class="card-foot row between wrap"><span class="small muted">${next ? tt('الحصة الجاية: ', 'Next: ') + sessionLabel(next) : tt('مفيش حصص قادمة', 'No upcoming sessions')}</span>
          <div class="row gap-6">${next ? `<a class="btn btn-ghost btn-sm" href="#/t/attendance?session=${next.id}">${UI.icon('check-square')}</a>` : ''}<a class="btn btn-outline btn-sm" href="#/t/groups/${g.id}">${tt('التفاصيل', 'Details')}</a></div></div></div>`;
      }).join('')}</div>` : `<div class="card">${UI.empty({ icon: 'calendar', title: tt('لسه مفيش مجموعات', 'No groups yet'), text: tt('اعمل مجموعة واربطها بكورس ومكان.', 'Create a group and link it to a course and a place.'), action: `<button class="btn btn-primary" data-action="tc-group-new">${UI.icon('plus')}${tt('مجموعة جديدة', 'New group')}</button>` })}</div>`;
    } else {
      const w = Math.max(WMIN, Math.min(WMAX, Number(ctx.query.week || 0)));
      const start = addDays(WEEK0, w * 7); const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
      const ses = DB.sessions({ teacherId: T1, from: days[0], to: days[6] });
      const hrs = ses.map(x => Number(x.time.slice(0, 2)));
      const h0 = Math.min(12, ...hrs), h1 = Math.max(21, ...hrs);
      const hours = Array.from({ length: h1 - h0 + 1 }, (_, i) => h0 + i);
      body = `<div class="row between wrap mb-16">
          <div class="row gap-6"><button class="btn btn-outline btn-sm btn-icon" data-action="tc-set-query" data-key="week" data-val="${w - 1}" ${w <= WMIN ? 'disabled' : ''} aria-label="prev"><span class="flip-ltr" style="display:inline-flex">${UI.icon('chevron-right')}</span></button>
            <b style="min-width:180px;text-align:center">${App.dateShort(days[0])} – ${App.date(days[6])}</b>
            <button class="btn btn-outline btn-sm btn-icon" data-action="tc-set-query" data-key="week" data-val="${w + 1}" ${w >= WMAX ? 'disabled' : ''} aria-label="next"><span class="flip-ltr" style="display:inline-flex">${UI.icon('chevron-left')}</span></button>
            ${w !== 0 ? `<button class="btn btn-ghost btn-sm" data-action="tc-set-query" data-key="week" data-val="all">${tt('الأسبوع ده', 'This week')}</button>` : ''}</div>
          <div class="legend">${DB.me().places.map(p => `<span><i style="background:${DB.place(p).color}"></i>${DB.placeName(p)}</span>`).join('')}<span><i style="background:var(--border-2)"></i><s>${tt('ملغاة', 'Cancelled')}</s></span></div>
        </div>
        ${ses.length ? '' : UI.alert('neutral', tt('مفيش حصص في الأسبوع ده', 'No sessions this week'), '') }
        <div class="tc-cal-wrap"><div class="calendar">
          <div class="cal-h"></div>${days.map(d => `<div class="cal-h ${d === App.state.today ? 'today' : ''}">${dayLabel(dowOf(d))}<small style="display:block;font-weight:500" class="muted">${App.dateShort(d)}</small></div>`).join('')}
          ${hours.map(h => `<div class="cal-t">${App.time(pad2(h) + ':00')}</div>${days.map(d => `<div class="cal-c">${ses.filter(x => x.date === d && Number(x.time.slice(0, 2)) === h).map(x => { const g = DB.group(x.groupId); const col = DB.place(x.place).color; return `<a class="cal-ev ${x.status === 'cancelled' ? 'cancelled' : ''}" data-action="tc-ses-open" data-id="${x.id}" style="border-color:${col};background:${col}17"><b>${H(L(g.name))}</b>${App.time(x.time)} · ${roomName(x.place, x.roomId)}<span style="display:block;margin-top:2px">${UI.badge(x.status).replace('class="badge', 'style="height:20px;font-size:11px" class="badge')}</span></a>`; }).join('')}</div>`).join('')}`).join('')}
        </div></div>`;
    }
    const html = `${UI.pageHead({ title: tt('المجموعات والجدول', 'Groups & schedule'), sub: tt('مجموعاتك في السناتر والأونلاين في مكان واحد.', 'Your center and online groups in one place.'), actions: `<button class="btn btn-primary" data-action="tc-group-new">${UI.icon('plus')}${tt('مجموعة جديدة', 'New group')}</button>` })}
      ${UI.tabs([{ key: 'list', label: tt('المجموعات', 'Groups'), icon: 'users', count: groups.length }, { key: 'calendar', label: tt('التقويم الأسبوعي', 'Weekly calendar'), icon: 'calendar' }], tab)}
      ${body}`;
    return { html, title: tt('المجموعات', 'Groups') };
  }, { layout: 'teacher', nav: 'groups' });

  // session details modal (calendar + group detail)
  App.action('tc-ses-open', (el) => {
    const x = DB.session(el.dataset.id); if (!x) return; const g = DB.group(x.groupId); const c = DB.course(g.courseId);
    const vals = Object.values(x.attendance); const cnt = (k) => vals.filter(v => v === k).length; const n = DB.groupStudents(g.id).length;
    const canAct = x.status !== 'cancelled' && x.status !== 'completed';
    UI.modal({ title: H(L(g.name)), body: `
      <div class="row gap-6 wrap mb-16">${UI.badge(x.status)}${UI.placeChip(x.place)}<span class="tag">${roomName(x.place, x.roomId)}</span></div>
      <dl class="kv"><dt>${tt('الكورس', 'Course')}</dt><dd>${c ? H(L(c.title)) : '—'}</dd><dt>${tt('الموعد', 'When')}</dt><dd>${App.weekday(x.date, true)} ${App.date(x.date)} · ${App.time(x.time)} (${x.dur} ${tt('دقيقة', 'min')})</dd><dt>${tt('الموضوع', 'Topic')}</dt><dd>${x.topic ? H(L(x.topic)) : '—'}</dd><dt>${tt('الطلاب', 'Students')}</dt><dd>${n}</dd>
        ${vals.length ? `<dt>${tt('الحضور', 'Attendance')}</dt><dd>${UI.badge('present', `${cnt('present')} ${UI.statusLabel('present')}`)} ${UI.badge('late', `${cnt('late')} ${UI.statusLabel('late')}`)} ${UI.badge('absent', `${cnt('absent')} ${UI.statusLabel('absent')}`)}</dd>` : ''}
        ${x.cancelReason ? `<dt>${tt('سبب الإلغاء', 'Cancel reason')}</dt><dd>${H(x.cancelReason)}</dd>` : ''}</dl>`,
      foot: `${canAct ? `<button class="btn btn-danger-soft" data-action="tc-ses-cancel-open" data-id="${x.id}">${UI.icon('x-circle')}${tt('إلغاء الحصة', 'Cancel session')}</button><button class="btn btn-outline" data-action="tc-ses-resched" data-id="${x.id}">${UI.icon('calendar')}${tt('تأجيل', 'Reschedule')}</button>` : ''}
        ${x.status !== 'cancelled' ? `<button class="btn btn-primary" data-action="go" data-href="#/t/attendance?session=${x.id}">${UI.icon('check-square')}${tt('سجل الحضور', 'Record attendance')}</button>` : `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button>`}` });
  });
  App.action('tc-ses-resched', (el) => {
    const x = DB.session(el.dataset.id); if (!x) return;
    UI.modal({ title: tt('تأجيل الحصة', 'Reschedule session'), size: 'sm', body: `<form data-submit="tc-ses-resched" id="tc-resched"><input type="hidden" name="id" value="${x.id}">${fld('date', tt('التاريخ الجديد', 'New date'), `<input class="input" type="date" name="date" value="${addDays(x.date, 1)}" min="${App.state.today}" max="2026-12-31">`)}${fld('time', tt('الوقت', 'Time'), `<input class="input" type="time" name="time" value="${x.time}">`)}<label class="check"><input type="checkbox" name="notify" checked>${tt('بلّغ الطلاب وأولياء الأمور على واتساب', 'Notify students & parents on WhatsApp')}</label></form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="tc-submit-form" data-form="tc-resched">${tt('تأجيل', 'Reschedule')}</button>` });
  });
  App.submit('tc-ses-resched', (data) => {
    const x = DB.session(data.id); if (!x) return;
    if (data.date) x.date = data.date; if (data.time) x.time = data.time; x.id = x.id; App.save(); UI.closeModal(); App.rerender();
    UI.toast(tt(`تم تأجيل الحصة لـ ${App.dateShort(x.date)} ${App.time(x.time)}`, `Moved to ${App.dateShort(x.date)} ${App.time(x.time)}`) + (data.notify ? tt(' — اتبعت إشعار واتساب', ' — WhatsApp notice sent') : ''), 'success');
  });
  App.action('tc-ses-cancel-open', (el) => {
    const x = DB.session(el.dataset.id); if (!x) return; const n = DB.groupStudents(x.groupId).length;
    UI.modal({ title: tt('إلغاء الحصة', 'Cancel session'), size: 'sm', body: `<form data-submit="tc-ses-cancel" id="tc-cancel-form" novalidate><input type="hidden" name="id" value="${x.id}">
      <p class="muted">${H(L(DB.group(x.groupId).name))} · ${sessionLabel(x)}</p>
      ${fld('reason', tt('سبب الإلغاء', 'Reason') + ' *', `<textarea class="textarea" name="reason" placeholder="${tt('مثال: ظرف طارئ — هيتم التعويض يوم الأحد', 'e.g. Emergency — make-up class on Sunday')}"></textarea>`, { err: tt('اكتب السبب عشان يوصل للطلاب', 'Add a reason so students know why') })}
      <label class="check"><input type="checkbox" name="notify" checked>${tt(`ابعت للطلاب (${n}) على واتساب`, `Notify the ${n} students on WhatsApp`)}</label></form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${tt('رجوع', 'Back')}</button><button class="btn btn-danger" data-action="tc-submit-form" data-form="tc-cancel-form">${tt('تأكيد الإلغاء', 'Confirm cancellation')}</button>` });
  });
  const cancelSession = (id, reason) => { const x = DB.session(id); if (!x || !String(reason || '').trim()) return false; x.status = 'cancelled'; x.cancelReason = String(reason).trim(); App.save(); return true; };
  App.submit('tc-ses-cancel', (data, form) => {
    clearErrs(form); if (!cancelSession(data.id, data.reason)) { setErr(form, 'reason'); return; }
    const n = DB.groupStudents(DB.session(data.id).groupId).length;
    UI.closeModal(); App.rerender(); UI.toast(tt('تم إلغاء الحصة', 'Session cancelled') + (data.notify ? tt(` — اتبعت رسالة لـ ${n} طالب`, ` — ${n} students notified`) : ''), 'success');
  });

  // ---- create group
  const roomOptions = (place, sel) => { const c = DB.center(place); return c ? c.rooms.map(r => opt(r.id, `${L(r.name)} (${r.cap} ${tt('مقعد', 'seats')})`, r.id === sel)).join('') : opt('', tt('أونلاين — مفيش قاعة', 'Online — no room'), true); };
  App.action('tc-group-new', () => {
    const team = App.state.team.filter(m => m.scope === 'teacher' && m.teacherId === T1);
    UI.modal({ title: tt('مجموعة جديدة', 'New group'), size: 'lg', body: `<form data-submit="tc-group-create" id="tc-group-form" novalidate><div class="form-grid">
      ${fld('name', tt('اسم المجموعة', 'Group name'), `<input class="input" name="name" placeholder="${tt('مثال: مجموعة الخميس 6 م', 'e.g. Thursday 6 PM')}">`, { hint: tt('لو سبته فاضي هنسميها باليوم والساعة', 'Leave empty to name it by day & time') })}
      ${fld('course', tt('الكورس', 'Course') + ' *', `<select class="select" name="course">${myCourses().filter(c => c.status !== 'archived').map(c => opt(c.id, L(c.title), c.id === 'co1')).join('')}</select>`)}
      ${fld('place', tt('المكان', 'Place') + ' *', `<select class="select" name="place" data-change="tc-g-place">${placeOptions('c1')}</select>`)}
      ${fld('room', tt('القاعة', 'Room'), `<select class="select" name="room" id="tc-g-room">${roomOptions('c1', 'r2')}</select>`, { err: tt('القاعة محجوزة في نفس الميعاد', 'Room already booked at that time') })}
      <div class="field full" data-f="days"><label>${tt('الأيام', 'Days')} *</label><div class="chips">${DAYS.map(d => `<label class="check" style="border:1px solid var(--border-2);border-radius:999px;padding:4px 12px"><input type="checkbox" name="days" value="${d}" ${d === 'thu' ? 'checked' : ''}>${dayLabel(d, true)}</label>`).join('')}</div><span class="err">${tt('اختار يوم واحد على الأقل', 'Pick at least one day')}</span></div>
      ${fld('time', tt('الساعة', 'Time'), `<input class="input" type="time" name="time" value="18:00">`)}
      ${fld('dur', tt('المدة', 'Duration'), `<select class="select" name="dur">${[60, 90, 120].map(m => opt(m, `${m} ${tt('دقيقة', 'min')}`, m === 120)).join('')}</select>`)}
      ${fld('capacity', tt('السعة', 'Capacity') + ' *', `<input class="input num" type="number" min="1" name="capacity" value="40">`, { err: tt('السعة لازم تكون أكبر من صفر ومش أكبر من القاعة', 'Capacity must be above zero and within the room size') })}
      ${fld('assistant', tt('المساعد', 'Assistant'), `<select class="select" name="assistant">${opt('', tt('بدون', 'None'))}${team.map(m => opt(m.id, L(m.name) + (m.status === 'invited' ? ` (${tt('دعوة معلقة', 'invite pending')})` : ''), m.id === 'a1')).join('')}</select>`)}
    </div></form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="tc-submit-form" data-form="tc-group-form">${UI.icon('plus')}${tt('إنشاء المجموعة', 'Create group')}</button>` });
  });
  App.change('tc-g-place', (el) => { const r = document.getElementById('tc-g-room'); if (r) { r.innerHTML = roomOptions(el.value); r.disabled = el.value === 'online'; } });
  const createGroup = (data) => {
    const errors = {}; const days = [].concat(data.days || []).filter(Boolean); const cap = Number(data.capacity || 0); const place = data.place || 'online';
    const center = DB.center(place); const room = center ? center.rooms.find(r => r.id === data.room) : null;
    if (!days.length) errors.days = 1;
    if (!(cap > 0) || (room && cap > room.cap)) errors.capacity = room && cap > room.cap ? tt(`القاعة سعتها ${room.cap} بس`, `The room only seats ${room.cap}`) : 1;
    if (room) { const clash = App.state.groups.find(g => g.place === place && g.roomId === room.id && g.slots.some(sl => days.includes(sl.day) && sl.time === data.time)); if (clash) errors.room = tt(`محجوزة لـ «${L(clash.name)}» في نفس الميعاد`, `Booked by “${L(clash.name)}” at that time`); }
    if (Object.keys(errors).length) return { ok: false, errors };
    const name = String(data.name || '').trim();
    const g = { id: nextId('g', App.state.groups), teacherId: T1, courseId: data.course, place, roomId: room ? room.id : null,
      name: name ? LL(name, name) : LL(`مجموعة ${dayLabel(days[0], true)} ${App.time(data.time || '18:00')}`, `${days.map(d => dayLabel(d)).join('/')} ${data.time || '18:00'}`),
      slots: days.map(d => ({ day: d, time: data.time || '18:00', dur: Number(data.dur || 120) })), capacity: cap, assistantId: data.assistant || null };
    if (!name) { const en = days.map(d => ({ sat: 'Sat', sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri' }[d])).join('/'); const ar = days.map(d => ({ sat: 'السبت', sun: 'الأحد', mon: 'الإثنين', tue: 'الثلاثاء', wed: 'الأربعاء', thu: 'الخميس', fri: 'الجمعة' }[d])).join('/'); const tm = data.time || '18:00'; const h = Number(tm.slice(0, 2)); g.name = LL(`مجموعة ${ar} ${((h + 11) % 12) + 1} ${h >= 12 ? 'م' : 'ص'}`, `${en} ${((h + 11) % 12) + 1} ${h >= 12 ? 'PM' : 'AM'}`); }
    App.state.groups.push(g);
    for (let d = App.state.today; d <= '2026-12-31'; d = addDays(d, 1)) g.slots.forEach(sl => { if (sl.day === dowOf(d)) App.state.sessions.push({ id: 'ss-' + g.id + '-' + d, groupId: g.id, teacherId: T1, place, roomId: g.roomId, date: d, time: sl.time, dur: sl.dur, status: 'scheduled', attendance: {}, topic: null }); });
    App.save(); return { ok: true, group: g };
  };
  App.submit('tc-group-create', (data, form) => {
    clearErrs(form); const r = createGroup(data);
    if (!r.ok) { Object.entries(r.errors).forEach(([k, v]) => setErr(form, k, typeof v === 'string' ? v : '')); return; }
    UI.closeModal(); UI.toast(tt(`تم إنشاء «${H(L(r.group.name))}» وإضافة حصصها للجدول`, `“${H(L(r.group.name))}” created and its sessions added to the calendar`), 'success'); App.go('#/t/groups/' + r.group.id);
  });

  // ---- group detail
  const studentRateIn = (sid, gid) => { const ses = App.state.sessions.filter(x => x.groupId === gid && x.status === 'completed' && x.attendance[sid]); if (!ses.length) return null; return Math.round(ses.filter(x => x.attendance[sid] !== 'absent').length / ses.length * 100); };
  App.route('/t/groups/:id', (ctx) => {
    const g = DB.group(ctx.params.id); if (!g || g.teacherId !== T1) return notFound(['المجموعة', 'Group'], '#/t/groups');
    const c = DB.course(g.courseId); const studs = DB.groupStudents(g.id); const all = DB.sessions({ groupId: g.id }).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    const upcoming = all.filter(x => x.date >= App.state.today).slice(0, 6); const past = all.filter(x => x.date < App.state.today).reverse().slice(0, 8);
    const rate = DB.groupAttendanceRate(g.id); const asst = g.assistantId ? DB.staff(g.assistantId) : null;
    const sesRow = (x) => { const v = Object.values(x.attendance); const p = v.filter(a => a !== 'absent').length; return `<li><span class="li-ic">${UI.icon(x.status === 'cancelled' ? 'x-circle' : x.status === 'completed' ? 'check-circle' : 'calendar')}</span><div class="grow"><b style="font-weight:600;${x.status === 'cancelled' ? 'text-decoration:line-through;color:var(--muted)' : ''}">${sessionLabel(x)}</b><small class="muted" style="display:block">${x.topic ? H(L(x.topic)) : ''}${v.length ? ` · ${p}/${v.length} ${tt('حضروا', 'attended')}` : ''}</small></div>${UI.badge(x.status)}${x.status !== 'cancelled' ? `<button class="btn btn-ghost btn-sm" data-action="tc-ses-open" data-id="${x.id}">${UI.icon('more')}</button>` : ''}</li>`; };
    const html = `${UI.pageHead({ title: H(L(g.name)), sub: `${c ? H(L(c.title)) : ''} · ${slotsLabel(g)}`, crumbs: [{ label: tt('المجموعات', 'Groups'), href: '#/t/groups' }, { label: H(L(g.name)) }],
        actions: `<button class="btn btn-outline" data-action="tc-add-student-open" data-course="${g.courseId}" data-group="${g.id}" data-place="${g.place}">${UI.icon('user-plus')}${tt('إضافة طالب', 'Add student')}</button>${upcoming[0] ? `<a class="btn btn-primary" href="#/t/attendance?session=${upcoming[0].id}">${UI.icon('check-square')}${tt('سجل الحضور', 'Record attendance')}</a>` : ''}` })}
      <div class="grid-4 mb-16">
        ${UI.stat({ label: tt('الطلاب', 'Students'), value: `${studs.length}/${g.capacity}`, icon: 'users', sub: tt(`${Math.max(0, g.capacity - studs.length)} مكان فاضي`, `${Math.max(0, g.capacity - studs.length)} seats left`) })}
        ${UI.stat({ label: tt('نسبة الحضور', 'Attendance rate'), value: App.pct(rate), icon: 'check-square', tone: rate != null && rate < 75 ? 'danger' : 'teal', sub: tt('حضور الحصص فقط', 'Class attendance only') })}
        ${UI.stat({ label: tt('المكان', 'Place'), value: `<span style="font-size:16px">${DB.placeName(g.place)}</span>`, icon: 'pin', sub: roomName(g.place, g.roomId) })}
        ${UI.stat({ label: tt('المساعد', 'Assistant'), value: `<span style="font-size:16px">${asst ? H(L(asst.name)) : '—'}</span>`, icon: 'user', sub: asst ? `<span class="ltr">${asst.phone}</span>` : '' })}
      </div>
      <div class="split">
        ${card(tt('طلاب المجموعة', 'Students'), UI.table({ cols: [
          { label: tt('الطالب', 'Student'), main: true, render: s => `<div class="cell-user">${UI.stuAvatar(s, 'sm')}<div><b>${H(L(s.name))}</b><small class="ltr">${s.phone}</small></div></div>` },
          { label: tt('الحضور', 'Attendance'), render: s => { const r = studentRateIn(s.id, g.id); return r == null ? '—' : `<div style="min-width:110px">${UI.progressLine(r, r < 75 ? 'danger' : 'success')}</div>`; } },
          { label: tt('الدفع', 'Payment'), render: s => payBadge(s.id) },
          { label: tt('الحساب', 'Account'), render: s => UI.badge(s.status) },
        ], rows: studs, rowHref: s => `#/t/students/${s.id}`, empty: UI.empty({ icon: 'users', title: tt('مفيش طلاب في المجموعة', 'No students in this group') }) }), { pad: false })}
        <div class="col gap-16">
          ${card(tt('الحصص القادمة', 'Upcoming sessions'), upcoming.length ? `<ul class="list">${upcoming.map(sesRow).join('')}</ul>` : `<p class="muted card-body mb-0">${tt('مفيش حصص قادمة', 'No upcoming sessions')}</p>`, { pad: false })}
          ${card(tt('الحصص السابقة', 'Past sessions'), past.length ? `<ul class="list">${past.map(sesRow).join('')}</ul>` : `<p class="muted card-body mb-0">${tt('لسه مفيش حصص', 'No sessions yet')}</p>`, { pad: false })}
        </div>
      </div>`;
    return { html, title: L(g.name) };
  }, { layout: 'teacher', nav: 'groups' });

  // ======================================================================
  // ATTENDANCE
  // ======================================================================
  let attDraft = { sid: null, marks: {} };
  let attJustSaved = null;
  const defaultSessionFor = (gid) => {
    const list = DB.sessions({ groupId: gid }).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    return list.find(x => x.date === App.state.today) || list.filter(x => x.date < App.state.today && x.status !== 'cancelled').pop() || list[0];
  };
  /** save attendance marks for a session; appends audit entries for edited values */
  const saveAttendance = (sid, marks, by = T1) => {
    const x = DB.session(sid); if (!x || x.status === 'cancelled') return { ok: false };
    let changed = 0;
    Object.entries(marks).forEach(([stu, v]) => { const old = x.attendance[stu]; if (old && old !== v) { App.state.auditLog.push({ at: stamp(), by, sessionId: sid, studentId: stu, from: old, to: v, note: null }); changed++; } });
    x.attendance = Object.assign({}, x.attendance, marks);
    if (x.date <= App.state.today) x.status = 'completed';
    App.save(); return { ok: true, changed };
  };
  const attCounts = (marks, total) => { const c = { present: 0, absent: 0, late: 0, excused: 0 }; Object.values(marks).forEach(v => { if (c[v] != null) c[v]++; }); c.none = total - Object.keys(marks).length; return c; };
  const countersHtml = (marks, total) => { const c = attCounts(marks, total); return ATT.map(k => `<span class="tc-counter"><i style="background:${ATT_COLOR[k]}"></i>${UI.statusLabel(k)} <b class="num">${c[k]}</b></span>`).join('') + `<span class="tc-counter"><i style="background:var(--border-2)"></i>${tt('لم يُسجل', 'Not marked')} <b class="num">${c.none}</b></span>`; };
  App.route('/t/attendance', (ctx) => {
    const q = ctx.query; const tab = q.tab || 'record';
    let ses = q.session ? DB.session(q.session) : null;
    if (!ses) ses = DB.session('ss-g1-' + App.state.today) || defaultSessionFor('g1');
    if (!ses) return { html: UI.empty({ icon: 'calendar', title: tt('مفيش حصص', 'No sessions') }) };
    const g = DB.group(ses.groupId); const c = DB.course(g.courseId);
    const myGroups = DB.groups(T1); const courseIds = [...new Set(myGroups.map(x => x.courseId))];
    const studs = DB.groupStudents(g.id);
    if (attDraft.sid !== ses.id) attDraft = { sid: ses.id, marks: Object.assign({}, ses.attendance) };
    const future = ses.date > App.state.today; const cancelled = ses.status === 'cancelled';
    const sesList = DB.sessions({ groupId: g.id }).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    const picker = `<div class="card card-pad mb-16"><div class="grid-3">
        ${fld('course', tt('الكورس', 'Course'), `<select class="select" data-change="tc-att-pick" data-key="course">${courseIds.map(id => opt(id, L(DB.course(id).title), id === g.courseId)).join('')}</select>`)}
        ${fld('group', tt('المجموعة', 'Group'), `<select class="select" data-change="tc-att-pick" data-key="group">${myGroups.filter(x => x.courseId === g.courseId).map(x => opt(x.id, `${L(x.name)} — ${DB.placeName(x.place)}`, x.id === g.id)).join('')}</select>`)}
        ${fld('session', tt('الحصة', 'Session'), `<select class="select" data-change="tc-att-pick" data-key="session">${sesList.map(x => opt(x.id, `${sessionLabel(x)}${x.date === App.state.today ? ' — ' + tt('النهارده', 'today') : ''} · ${UI.statusLabel(x.status)}`, x.id === ses.id)).join('')}</select>`)}
      </div></div>`;
    let body = '';
    if (tab === 'record') {
      const audit = App.state.auditLog.filter(a => a.sessionId === ses.id).sort((a, b) => b.at.localeCompare(a.at));
      const absentees = studs.filter(s => ses.attendance[s.id] === 'absent');
      body = `${attJustSaved === ses.id ? `<div class="mb-16">${UI.alert('success', tt('تم حفظ الحضور ✓', 'Attendance saved ✓'), tt(` ${absentees.length} غايبين — تحب تبلغ أولياء أمورهم؟`, ` ${absentees.length} absent — notify their parents?`), absentees.length ? `<button class="btn btn-wa btn-sm" data-action="tc-att-wa" data-id="${ses.id}">${UI.icon('whatsapp')}${tt('واتساب للغايبين', 'WhatsApp absentees')}</button>` : '')}</div>` : ''}
        ${cancelled ? `<div class="mb-16">${UI.alert('danger', tt('الحصة دي ملغاة', 'This session was cancelled'), ses.cancelReason ? ' ' + H(ses.cancelReason) : '')}</div>` : future ? `<div class="mb-16">${UI.alert('info', tt('الحصة لسه مجتش', 'This session hasn’t happened yet'), tt(' تقدر تسجل الحضور يوم الحصة.', ' You can record attendance on the day.'))}</div>` : ''}
        <div class="split">
          <div class="card">
            <div class="card-head"><div><h3>${H(L(g.name))} · ${sessionLabel(ses)}</h3><div class="muted small">${UI.placeChip(ses.place)} ${roomName(ses.place, ses.roomId)} · ${studs.length} ${tt('طالب', 'students')} · ${UI.badge(ses.status)}</div></div>
              <button class="btn btn-soft btn-sm" data-action="tc-att-all" ${cancelled || future ? 'disabled' : ''}>${UI.icon('check')}${tt('الكل حاضر', 'Mark all present')}</button></div>
            <div style="padding:12px 16px;border-bottom:1px solid var(--border)"><div class="tc-counters" id="tc-att-counters">${countersHtml(attDraft.marks, studs.length)}</div></div>
            <div id="tc-att-rows">${studs.length ? studs.map(s => { const v = attDraft.marks[s.id]; const due = DB.totalDue(s.id); return `<div class="tc-att-row ${v && ses.attendance[s.id] && v !== ses.attendance[s.id] ? 'tc-changed' : ''}" data-stu="${s.id}">
                ${UI.stuAvatar(s, 'sm')}<div class="grow"><b><a href="#/t/students/${s.id}" style="color:inherit">${H(L(s.name))}</a></b><small class="muted">${s.card}${due ? ` · <span style="color:var(--danger)">${tt('عليه', 'owes')} ${App.money(due)}</span>` : ''}${s.status === 'suspended' ? ' · ' + UI.statusLabel('suspended') : ''}</small></div>
                <div class="att-btns">${ATT.map(k => `<button class="att-btn ${k} ${v === k ? 'on' : ''}" data-action="tc-att-mark" data-stu="${s.id}" data-st="${k}" ${cancelled || future ? 'disabled' : ''}>${UI.statusLabel(k)}</button>`).join('')}</div></div>`; }).join('') : UI.empty({ icon: 'users', title: tt('مفيش طلاب في المجموعة', 'No students in this group') })}</div>
            <div class="card-foot row between wrap"><span class="small muted" id="tc-att-dirty">${tt('التغييرات بتتحفظ لما تضغط حفظ', 'Changes are saved when you press Save')}</span>
              <button class="btn btn-primary" data-action="tc-att-save" data-id="${ses.id}" ${cancelled || future || !studs.length ? 'disabled' : ''}>${UI.icon('check-circle')}${tt('حفظ الحضور', 'Save attendance')}</button></div>
          </div>
          <div class="col gap-16">
            ${card(tt('سجل التعديلات', 'Edit history'), audit.length ? `<ul class="timeline">${audit.map(a => { const s = DB.student(a.studentId); return `<li><b style="display:block;font-weight:500">${DB.actorName(a.by)} ${tt('غيّر', 'changed')} ${s ? H(L(s.name)) : ''}: ${UI.badge(a.from)} → ${UI.badge(a.to)}</b><small class="muted">${App.datetime(a.at)}${a.note ? ' · ' + H(L(a.note)) : ''}</small></li>`; }).join('')}</ul>` : `<p class="muted mb-0 small">${tt('مفيش تعديلات على الحصة دي. أي تعديل بعد الحفظ هيظهر هنا: مين، إمتى، ومن إيه لإيه.', 'No edits for this session. Any change after saving appears here: who, when, from → to.')}</p>`, { sub: tt('للمراجعة والشفافية', 'For accountability') })}
            ${UI.alert('info', tt('ده حضور الحصة', 'This is class attendance'), tt(' مش مشاهدة الفيديوهات. تقدم الفيديو موجود في ملف كل طالب.', ' — not video watching. Video progress lives in each student’s profile.'))}
          </div>
        </div>`;
    } else {
      const rows = studs.map(s => ({ s, r: studentRateIn(s.id, g.id), n: App.state.sessions.filter(x => x.groupId === g.id && x.status === 'completed' && x.attendance[s.id]).length })).sort((a, b) => (a.r ?? 101) - (b.r ?? 101));
      body = `${UI.alert('info', tt('حضور الحصص ≠ مشاهدة الفيديو', 'Class attendance ≠ video watching'), tt(' التقرير ده بيحسب الحضور الفعلي في السنتر أو اللايف (حاضر/متأخر/بعذر). مشاهدة الفيديوهات بتظهر كـ«تقدم» في ملف الطالب وتقارير الكورس.', ' This report counts real attendance at the center or live (present/late/excused). Video watching shows as “progress” in student profiles and course reports.'))}
        <div class="split mt-16">
          ${card(tt(`حضور الطلاب — ${L(g.name)}`, `Students — ${L(g.name)}`), UI.table({ cols: [
            { label: tt('الطالب', 'Student'), main: true, render: x => `<div class="cell-user">${UI.stuAvatar(x.s, 'sm')}<div><b>${H(L(x.s.name))}</b><small>${x.n} ${tt('حصة', 'sessions')}</small></div></div>` },
            { label: tt('نسبة الحضور', 'Attendance'), render: x => x.r == null ? '—' : `<div style="min-width:140px">${UI.progressLine(x.r, x.r < 75 ? 'danger' : x.r < 85 ? 'warning' : 'success')}</div>` },
            { label: tt('تقدم الفيديو', 'Video progress'), render: x => `<span class="muted small">${studentProgress(x.s)}%</span>` },
          ], rows, rowHref: x => `#/t/students/${x.s.id}?tab=attendance` }), { pad: false, sub: tt('الأقل حضورًا الأول', 'Lowest attendance first') })}
          ${card(tt('حسب المجموعة', 'By group'), UI.hbars(myGroups.map(x => { const r = DB.groupAttendanceRate(x.id); return { label: H(L(x.name)), value: r || 0, display: App.pct(r), color: r != null && r < 75 ? 'var(--danger)' : DB.place(x.place).color }; })), { sub: tt('كل الحصص المكتملة', 'All completed sessions') })}
        </div>`;
    }
    const html = `${UI.pageHead({ title: tt('الحضور', 'Attendance'), sub: tt('سجل حضور الحصص لكل مجموعة — حاضر، غايب، متأخر، بعذر.', 'Record class attendance per group — present, absent, late, excused.'), actions: `<a class="btn btn-outline" href="#/t/assistant">${UI.icon('scan')}${tt('مسح الكارنيهات (وضع المساعد)', 'Scan cards (assistant mode)')}</a>` })}
      ${UI.tabs([{ key: 'record', label: tt('تسجيل الحضور', 'Record'), icon: 'check-square' }, { key: 'report', label: tt('تقرير الحضور', 'Report'), icon: 'chart' }], tab)}
      ${picker}${body}`;
    return { html, title: tt('الحضور', 'Attendance') };
  }, { layout: 'teacher', nav: 'attendance' });

  App.change('tc-att-pick', (el) => {
    const key = el.dataset.key; let sid = null;
    if (key === 'session') sid = el.value;
    else { const gid = key === 'group' ? el.value : (DB.groups(T1).find(g => g.courseId === el.value) || {}).id; const s = gid && defaultSessionFor(gid); sid = s && s.id; }
    attJustSaved = null; if (sid) App.setQuery({ session: sid });
  });
  const refreshAttUI = () => {
    const ses = DB.session(attDraft.sid); if (!ses) return; const total = DB.groupStudents(ses.groupId).length;
    const box = document.getElementById('tc-att-counters'); if (box) box.innerHTML = countersHtml(attDraft.marks, total);
    let dirty = 0;
    document.querySelectorAll('#tc-att-rows .tc-att-row').forEach(row => { const sid = row.dataset.stu; const v = attDraft.marks[sid]; row.querySelectorAll('.att-btn').forEach(b => b.classList.toggle('on', b.dataset.st === v)); const changed = v !== ses.attendance[sid]; row.classList.toggle('tc-changed', changed && !!ses.attendance[sid]); if (changed) dirty++; });
    const d = document.getElementById('tc-att-dirty'); if (d) d.innerHTML = dirty ? `<b style="color:var(--warning)">${tt(`${dirty} تغيير مش محفوظ`, `${dirty} unsaved change(s)`)}</b>` : tt('مفيش تغييرات', 'No changes');
  };
  App.action('tc-att-mark', (el) => { attDraft.marks[el.dataset.stu] = el.dataset.st; refreshAttUI(); });
  App.action('tc-att-all', () => { const ses = DB.session(attDraft.sid); if (!ses) return; DB.groupStudents(ses.groupId).forEach(s => { attDraft.marks[s.id] = 'present'; }); refreshAttUI(); UI.toast(tt('الكل اتعلم حاضر — راجع وبعدين احفظ', 'Everyone marked present — review, then save'), 'info'); });
  App.action('tc-att-save', (el) => {
    const r = saveAttendance(el.dataset.id, attDraft.marks); if (!r.ok) { UI.toast(tt('مينفعش تحفظ حضور حصة ملغاة', 'Can’t save attendance for a cancelled session'), 'error'); return; }
    attJustSaved = el.dataset.id; App.rerender();
    UI.toast(tt('تم حفظ الحضور', 'Attendance saved') + (r.changed ? tt(` — ${r.changed} تعديل اتسجل في السجل`, ` — ${r.changed} edit(s) logged`) : ''), 'success');
  });
  App.action('tc-att-wa', (el) => {
    const ses = DB.session(el.dataset.id); if (!ses) return; const abs = DB.groupStudents(ses.groupId).filter(s => ses.attendance[s.id] === 'absent');
    abs.forEach(s => App.state.waLog.unshift({ id: DB.uid('wl'), at: stamp(), templateId: 'w4', to: s.id, status: 'sent' })); App.save();
    attJustSaved = null; App.rerender(); UI.toast(tt(`اتبعت رسالة غياب لأولياء أمور ${abs.length} طالب`, `Absence alert sent to ${abs.length} parents`), 'success');
  });

  // ======================================================================
  // ASSISTANT MODE (Karim, a1) — mobile-first
  // ======================================================================
  const AST = 'a1';
  const astSession = () => DB.session('ss-g1-' + App.state.today) || DB.todaySessions({ teacherId: T1 })[0];
  const openShift = () => App.state.shifts.find(s => s.staffId === AST && s.date === App.state.today && s.status === 'open');
  const ensureShift = () => { let sh = openShift(); if (!sh) { sh = { id: nextId('sh-', App.state.shifts), staffId: AST, place: 'c1', date: App.state.today, cash: 0, count: 0, status: 'open' }; App.state.shifts.push(sh); } return sh; };
  const offline = () => !!App.state.session.tcOffline;
  /** next student to "scan": unmarked g1 students, Youssef (owes money) first, then Mohamed, then the rest */
  const scanQueue = (ses) => {
    const studs = DB.groupStudents(ses.groupId).filter(s => s.status === 'active');
    const pri = (s) => s.id === 's3' ? 0 : s.id === 's1' ? 1 : 2;
    return studs.filter(s => !ses.attendance[s.id]).sort((a, b) => pri(a) - pri(b));
  };
  const markPresent = (sid, ses) => { ses = ses || astSession(); if (!ses) return false; const prev = ses.attendance[sid]; if (prev && prev !== 'present') App.state.auditLog.push({ at: stamp(), by: AST, sessionId: ses.id, studentId: sid, from: prev, to: 'present', note: null }); ses.attendance[sid] = 'present'; if (offline()) App.state.session.tcSyncQueue = (App.state.session.tcSyncQueue || 0) + 1; App.save(); return true; };
  /** cash collection by assistant: spreads amount over courses with a remaining balance */
  const collectCash = (sid, amount) => {
    const s = DB.student(sid); amount = Math.round(Number(amount || 0)); const due = DB.totalDue(sid);
    if (!s || !(amount > 0)) return { ok: false, error: 'amount' };
    if (amount > due) return { ok: false, error: 'over' };
    let left = amount; const txs = [];
    DB.dues(sid).filter(d => d.remaining > 0).forEach(d => { if (left <= 0) return; const part = Math.min(left, d.remaining); left -= part; txs.push(addTx({ studentId: sid, courseId: d.courseId, place: 'c1', amount: part, method: 'cash', by: AST, note: LL('تحصيل في السنتر — وضع المساعد', 'Collected at center — assistant mode') })); });
    const sh = ensureShift(); sh.cash += amount; sh.count += 1;
    if (offline()) App.state.session.tcSyncQueue = (App.state.session.tcSyncQueue || 0) + 1;
    App.save(); return { ok: true, txs, remaining: DB.totalDue(sid), shift: sh };
  };

  App.route('/t/assistant', (ctx) => {
    const tab = ctx.query.tab || 'now'; const me = DB.staff(AST); const ses = astSession();
    const g = ses ? DB.group(ses.groupId) : null; const studs = g ? DB.groupStudents(g.id) : [];
    const present = ses ? Object.values(ses.attendance).filter(v => v === 'present' || v === 'late').length : 0;
    const sh = openShift(); const queue = App.state.session.tcSyncQueue || 0;
    let body = '';
    if (tab === 'now') {
      body = ses ? `
        <div class="tc-ast-now">
          <div class="row between"><span class="small" style="opacity:.85">${tt('الحصة دلوقتي', 'Session now')}</span>${UI.badge(ses.status === 'completed' ? 'completed' : 'live', ses.status === 'completed' ? '' : tt('جارية', 'Ongoing'))}</div>
          <h2 style="color:#fff;margin:6px 0 2px">${H(L(g.name))}</h2>
          <div class="small" style="opacity:.9">${DB.placeName(ses.place)} · ${roomName(ses.place, ses.roomId)} · ${App.time(ses.time)}</div>
          <div class="row between mt-16 mb-8"><span>${tt('الحاضرين', 'Present')}</span><b style="font-size:22px" class="num">${present} <span style="font-size:14px;opacity:.8">/ ${studs.length}</span></b></div>
          ${UI.progress(studs.length ? present / studs.length * 100 : 0)}
        </div>
        <button class="tc-scan-btn" data-action="tc-ast-scan">${UI.icon('scan')}${tt('امسح كارنيه الطالب', 'Scan student card')}</button>
        <div class="card"><div class="card-head"><h3>${tt('بحث يدوي', 'Manual search')}</h3><span class="muted small">${tt('لو الكارنيه مش معاه', 'If the card is missing')}</span></div>
          <div style="padding:12px 16px;border-bottom:1px solid var(--border)"><div class="search">${UI.icon('search')}<input class="input" placeholder="${tt('اسم أو رقم موبايل…', 'Name or mobile…')}" data-change="tc-ast-search" inputmode="search"></div></div>
          <ul class="list" id="tc-ast-list">${studs.map(s => { const v = ses.attendance[s.id]; const due = DB.totalDue(s.id); return `<li class="tc-ast-stu" data-q="${H((s.name.ar + ' ' + s.name.en + ' ' + s.phone + ' ' + s.card).toLowerCase())}">${UI.stuAvatar(s, 'sm')}<div class="grow"><b style="font-weight:600;display:block">${H(L(s.name))}</b><small class="muted"><span class="ltr">${App.phoneMask(s.phone)}</span>${due ? ` · <span style="color:var(--danger);font-weight:600">${tt('عليه', 'owes')} ${App.money(due)}</span>` : ''}</small></div>${v ? UI.badge(v) : `<button class="btn btn-success btn-sm" data-action="tc-ast-mark" data-id="${s.id}">${UI.icon('check')}${tt('حاضر', 'Present')}</button>`}</li>`; }).join('')}</ul>
          <div id="tc-ast-empty" class="hidden">${UI.empty({ icon: 'search', title: tt('مفيش طالب بالاسم ده في المجموعة', 'No student with that name in this group') })}</div>
        </div>` : `<div class="card">${UI.empty({ icon: 'calendar', title: tt('مفيش حصة دلوقتي', 'No session right now'), text: tt('هتظهر هنا الحصة الجاية أول ما يبدأ ميعادها.', 'The next session appears here when it starts.') })}</div>`;
    } else {
      const todayTx = App.state.transactions.filter(x => x.by === AST && x.method === 'cash' && x.date.startsWith(App.state.today));
      const others = App.state.shifts.filter(s => s !== sh).sort((a, b) => b.date.localeCompare(a.date));
      body = `${sh ? `<div class="card mb-16"><div class="card-body">
          <div class="row between"><div><b>${tt('ورديتي النهارده', 'My shift today')}</b><div class="muted small">${DB.placeName(sh.place)} · ${App.date(sh.date)}</div></div>${shiftBadge(sh.status)}</div>
          <div class="tc-kpi-mini mt-16"><div><b class="num">${App.money(sh.cash)}</b><small>${tt('نقدي', 'Cash')}</small></div><div><b class="num">${sh.count}</b><small>${tt('عملية', 'Transactions')}</small></div><div><b class="num">${present}</b><small>${tt('حضور', 'Check-ins')}</small></div></div>
          ${todayTx.length ? `<ul class="list mt-12" style="margin-inline:-20px">${todayTx.map(x => `<li><span class="li-ic">${UI.icon('cash')}</span><div class="grow"><b style="font-weight:600">${H(L(DB.student(x.studentId).name))}</b><small class="muted" style="display:block">${App.time(x.date)} · ${x.id}</small></div><b class="num">${App.money(x.amount)}</b></li>`).join('')}</ul>` : `<p class="muted small mt-12 mb-0">${tt('لسه مفيش تحصيل في الوردية دي.', 'No collections in this shift yet.')}</p>`}
        </div><div class="card-foot"><button class="btn btn-primary btn-block" data-action="tc-shift-close" data-id="${sh.id}">${UI.icon('send')}${tt('إغلاق الوردية وتسليم الفلوس', 'Close shift & hand over')}</button></div></div>`
        : UI.alert('success', tt('مفيش وردية مفتوحة', 'No open shift'), tt(' اتسلمت للمدرس. أي تحصيل جديد هيفتح وردية جديدة.', ' It has been handed over. Any new collection opens a new shift.')) + '<div class="mb-16"></div>'}
        <div class="section-title" style="margin-top:0"><h2>${tt('الورديات السابقة', 'Past shifts')}</h2></div>
        <div class="card"><ul class="list">${others.map(s => `<li><span class="li-ic">${UI.icon('cash')}</span><div class="grow"><b style="font-weight:600">${H(L(DB.staff(s.staffId).name))} · ${DB.placeName(s.place)}</b><small class="muted" style="display:block">${App.date(s.date)} · ${s.count} ${tt('عملية', 'tx')} · <b class="num">${App.money(s.cash)}</b></small></div>
          <div class="col gap-4" style="align-items:flex-end">${shiftBadge(s.status)}${s.status === 'submitted' ? `<button class="btn btn-success btn-sm" data-action="tc-shift-confirm" data-id="${s.id}">${UI.icon('check')}${tt('تأكيد الاستلام (المدرس)', 'Confirm receipt (teacher)')}</button>` : ''}</div></li>`).join('')}</ul></div>`;
    }
    const html = `<div class="tc-ast">
      <div class="tc-ast-head">${UI.avatar(me.name, '#0E9F9A')}<div class="grow"><b>${H(L(me.name))}</b><small>${tt('وضع المساعد', 'Assistant mode')} · ${L(DB.me().short)}</small></div>
        <label class="row gap-6 small" style="color:#CBD5E1;cursor:pointer">${UI.icon('wifi-off').replace('<svg', '<svg style="width:16px;height:16px"')}${tt('أوفلاين', 'Offline')} ${UI.switch('offline', offline(), 'data-change="tc-ast-offline"')}</label></div>
      ${offline() ? `<div class="tc-offline">${UI.icon('wifi-off')}<span class="grow">${tt('إنت أوفلاين — هنزامن بعدين', 'You’re offline — will sync later')}</span>${queue ? `<span class="badge b-warning no-dot">${queue} ${tt('في الانتظار', 'queued')}</span>` : ''}</div>` : ''}
      ${UI.tabs([{ key: 'now', label: tt('الحصة دلوقتي', 'Now'), icon: 'scan' }, { key: 'shifts', label: tt('الورديات', 'Shifts'), icon: 'cash', count: App.state.shifts.filter(s => s.status === 'submitted').length || null }], tab)}
      ${body}
      <p class="muted small text-center mt-16">${tt('الواجهة دي معمولة للموبايل — المساعد مش بيشوف التقارير المالية.', 'Built for phones — assistants can’t see financial reports.')}</p>
    </div>`;
    return { html, title: tt('وضع المساعد', 'Assistant mode') };
  }, { layout: 'teacher', nav: 'assistant' });

  App.change('tc-ast-offline', (el) => {
    App.state.session.tcOffline = el.checked; const q = App.state.session.tcSyncQueue || 0;
    if (!el.checked) App.state.session.tcSyncQueue = 0; App.save(); App.rerender();
    UI.toast(el.checked ? tt('وضع أوفلاين (محاكاة) — هنحفظ على الجهاز', 'Offline mode (simulated) — saving on device') : (q ? tt(`رجع النت — اتزامن ${q} تسجيل`, `Back online — ${q} record(s) synced`) : tt('رجع النت ✓', 'Back online ✓')), el.checked ? 'warning' : 'success');
  });
  App.change('tc-ast-search', (el) => {
    const q = el.value.trim().toLowerCase(); let n = 0;
    document.querySelectorAll('#tc-ast-list .tc-ast-stu').forEach(li => { const hit = !q || li.dataset.q.includes(q); li.classList.toggle('hidden', !hit); if (hit) n++; });
    const e = document.getElementById('tc-ast-empty'); if (e) e.classList.toggle('hidden', n > 0);
  });
  const scanResultHtml = (s, already) => {
    const due = DB.totalDue(s.id);
    return `<div class="tc-scan-card">${UI.stuAvatar(s, 'xl')}<h2>${H(L(s.name))}</h2><div class="muted small mb-12"><span class="mono">${s.card}</span> · ${groupsLabel(s)}</div>
      ${already ? UI.badge('present', tt('متسجل حاضر قبل كده', 'Already marked present')) : UI.badge('present', tt(`حاضر ✓ ${App.time(stamp())}`, `Present ✓ ${App.time(stamp())}`))}
      ${s.status === 'suspended' ? `<div class="mt-12">${UI.alert('danger', tt('الحساب موقوف', 'Account suspended'), tt(' بلّغ المدرس.', ' Inform the teacher.'))}</div>` : ''}
      ${due ? `<div class="mt-16" style="text-align:start">${UI.alert('danger', tt(`عليه ${App.money(due)}`, `Owes ${App.money(due)}`), tt(' حصّل دلوقتي — ممكن دفعة جزئية.', ' Collect now — partial payment allowed.'), `<button class="btn btn-danger btn-sm" data-action="tc-ast-collect-open" data-id="${s.id}">${UI.icon('cash')}${tt('حصّل دلوقتي', 'Collect now')}</button>`)}</div>` : `<p class="small mt-12 mb-0" style="color:var(--success)">${ic('check-circle', 'vertical-align:-3px')} ${tt('مفيش عليه مستحقات', 'No balance due')}</p>`}
    </div>`;
  };
  const astFoot = () => `<button class="btn btn-ghost" data-action="close-modal">${tt('تم', 'Done')}</button><button class="btn btn-primary" data-action="tc-ast-scan">${UI.icon('scan')}${tt('امسح التالي', 'Scan next')}</button>`;
  const showResult = (s, already) => UI.modal({ title: tt('نتيجة المسح', 'Scan result'), size: 'sm', body: scanResultHtml(s, already), foot: astFoot() });
  App.action('tc-ast-scan', () => {
    const ses = astSession(); if (!ses) { UI.toast(tt('مفيش حصة دلوقتي', 'No session right now'), 'warning'); return; }
    UI.modal({ title: tt('مسح الكارنيه', 'Scan card'), size: 'sm', body: `<div class="scan-frame"></div><p class="text-center muted mt-16 mb-0" id="tc-scan-msg">${tt('وجّه الكاميرا على الـ QR اللي في الكارنيه…', 'Point the camera at the card’s QR…')}</p>`, foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button>` });
    setTimeout(() => {
      const modal = document.getElementById('modal'); if (!modal || !modal.querySelector('.scan-frame')) return;
      const q = scanQueue(ses); let s, already = false;
      if (q.length) s = q[0]; else { const all = DB.groupStudents(ses.groupId); const i = (App.state.session.tcScanIdx || 0) % Math.max(1, all.length); App.state.session.tcScanIdx = i + 1; s = all[i]; already = true; }
      if (!s) return; if (!already) markPresent(s.id, ses);
      showResult(s, already); App.rerender();
    }, 1200);
  });
  App.action('tc-ast-mark', (el) => { const s = DB.student(el.dataset.id); if (!s) return; markPresent(s.id); App.rerender(); if (DB.totalDue(s.id)) showResult(s, false); else UI.toast(tt(`${H(L(s.name))} اتسجل حاضر`, `${H(L(s.name))} marked present`), 'success'); });
  App.action('tc-ast-collect-open', (el) => {
    const s = DB.student(el.dataset.id); if (!s) return; const due = DB.totalDue(s.id);
    UI.modal({ title: tt('تحصيل نقدي', 'Collect cash'), size: 'sm', body: `<form data-submit="tc-ast-collect" id="tc-ast-collect-form" novalidate><input type="hidden" name="id" value="${s.id}">
      <div class="row gap-6 mb-16">${UI.stuAvatar(s, 'sm')}<b>${H(L(s.name))}</b><span class="muted small" style="margin-inline-start:auto">${tt('المتبقي', 'Due')} <b class="num" style="color:var(--danger)">${App.money(due)}</b></span></div>
      ${fld('amount', tt('المبلغ المستلم', 'Amount received'), `<div class="input-group"><input class="input num" type="number" min="1" max="${due}" name="amount" value="${due}" style="font-size:22px;height:52px;font-weight:700"><span class="addon">${tt('ج.م', 'EGP')}</span></div>`, { hint: tt('ممكن دفعة جزئية', 'Partial payment allowed'), err: tt(`المبلغ لازم يكون بين 1 و ${App.num(due)}`, `Amount must be between 1 and ${App.num(due)}`) })}
      <div class="row gap-6 wrap">${UI.badge('neutral', UI.methodLabel('cash'))}${UI.placeChip('c1')}<span class="tag">${tt('بواسطة', 'By')} ${H(L(DB.staff(AST).name))}</span></div></form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-success" data-action="tc-submit-form" data-form="tc-ast-collect-form">${UI.icon('check')}${tt('تأكيد الاستلام', 'Confirm receipt')}</button>` });
  });
  App.submit('tc-ast-collect', (data, form) => {
    clearErrs(form); const r = collectCash(data.id, data.amount); if (!r.ok) { setErr(form, 'amount'); return; }
    const s = DB.student(data.id); const amt = r.txs.reduce((a, x) => a + x.amount, 0);
    UI.modal({ title: tt('تم التحصيل ✓', 'Collected ✓'), size: 'sm', body: `<div class="tc-scan-card"><div class="empty-ic" style="width:64px;height:64px;border-radius:20px;background:var(--success-bg);color:var(--success);display:grid;place-items:center;margin:0 auto 12px">${UI.icon('check-circle').replace('<svg', '<svg style="width:30px;height:30px"')}</div>
      <h2 class="num">${App.money(amt)}</h2><p class="muted">${H(L(s.name))} · ${UI.methodLabel('cash')} · ${DB.placeName('c1')} · ${tt('بواسطة', 'by')} ${H(L(DB.staff(AST).name))}</p>
      <dl class="kv" style="text-align:start;justify-content:center"><dt>${tt('رقم العملية', 'Transaction')}</dt><dd class="mono">${r.txs.map(x => x.id).join(', ')}</dd><dt>${tt('المتبقي', 'Remaining')}</dt><dd class="num" style="${r.remaining ? 'color:var(--danger)' : 'color:var(--success)'}">${App.money(r.remaining)}</dd><dt>${tt('إجمالي الوردية', 'Shift total')}</dt><dd class="num">${App.money(r.shift.cash)}</dd></dl></div>`,
      foot: `<button class="btn btn-wa" data-action="tc-ast-receipt" data-id="${s.id}" data-tx="${r.txs[0].id}">${UI.icon('whatsapp')}${tt('ابعت الإيصال واتساب', 'Send receipt on WhatsApp')}</button><button class="btn btn-primary" data-action="tc-ast-scan">${UI.icon('scan')}${tt('امسح التالي', 'Scan next')}</button>` });
    App.rerender(); UI.toast(offline() ? tt('اتسجل على الجهاز — هيتزامن لما النت يرجع', 'Saved on device — will sync when online') : tt('تم تسجيل الدفعة', 'Payment recorded'), offline() ? 'warning' : 'success');
  });
  App.action('tc-ast-receipt', (el) => {
    App.state.waLog.unshift({ id: DB.uid('wl'), at: stamp(), templateId: 'w2', to: el.dataset.id, status: 'sent' }); App.save();
    el.disabled = true; el.innerHTML = `${UI.icon('check')}${tt('اتبعت', 'Sent')}`;
    UI.toast(tt(`اتبعت الإيصال ${el.dataset.tx} لولي الأمر على واتساب`, `Receipt ${el.dataset.tx} sent to the parent on WhatsApp`), 'success');
  });
  const closeShift = (id) => { const sh = App.state.shifts.find(s => s.id === id); if (!sh || sh.status !== 'open') return false; sh.status = 'submitted'; sh.submittedAt = stamp(); App.save(); return true; };
  const confirmShift = (id) => { const sh = App.state.shifts.find(s => s.id === id); if (!sh || sh.status !== 'submitted') return false; sh.status = 'confirmed'; sh.confirmedBy = T1; sh.confirmedAt = stamp(); App.save(); return true; };
  App.action('tc-shift-close', (el) => {
    const sh = App.state.shifts.find(s => s.id === el.dataset.id); if (!sh) return;
    UI.confirm({ title: tt('إغلاق الوردية وتسليمها؟', 'Close & hand over shift?'), body: tt(`هتسلّم ${App.money(sh.cash)} (${sh.count} عملية) — الحالة هتبقى «بانتظار تأكيد المدرس».`, `You’re handing over ${App.money(sh.cash)} (${sh.count} transactions) — status becomes “Awaiting teacher confirmation”.`), ok: tt('تسليم', 'Hand over'),
      onOk: () => { closeShift(sh.id); App.rerender(); UI.toast(tt('اتسلمت الوردية — بانتظار تأكيد المدرس', 'Shift handed over — awaiting teacher confirmation'), 'success'); } });
  });
  App.action('tc-shift-confirm', (el) => {
    const sh = App.state.shifts.find(s => s.id === el.dataset.id); if (!sh) return;
    UI.confirm({ title: tt('تأكيد استلام الفلوس؟', 'Confirm cash received?'), body: tt(`استلمت ${App.money(sh.cash)} من ${H(L(DB.staff(sh.staffId).name))} (${DB.placeName(sh.place)} · ${App.date(sh.date)}).`, `You received ${App.money(sh.cash)} from ${H(L(DB.staff(sh.staffId).name))} (${DB.placeName(sh.place)} · ${App.date(sh.date)}).`), ok: tt('تأكيد', 'Confirm'),
      onOk: () => { confirmShift(sh.id); App.rerender(); UI.toast(tt('تم تأكيد الوردية ✓', 'Shift confirmed ✓'), 'success'); } });
  });

  // expose pure helpers for smoke tests (namespaced, no globals clobbered)
  window.__tc = { createStudent, saveCourse, duplicateCourse, saveLesson, moveLesson, moveModule, recordPayment, createGroup, cancelSession, saveAttendance, markPresent, collectCash, closeShift, confirmShift, parentReportText, filterStudents, scanQueue };
})();
