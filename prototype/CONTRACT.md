# Prototype contract (for anyone writing a view file)

Static SPA, no build step, no libraries, no network calls. Opens from `index.html`, hash routing (`#/path?query`).
Load order: `data.js` → `core.js` → `ui.js` → `views/*.js` → `App.boot()`.

**Read before writing:** `assets/js/core.js`, `assets/js/ui.js` (all components + layouts), `assets/js/data.js` (mock data + `DB` helpers), `assets/css/app.css` (all classes), `../docs/user-stories.md` (what each screen must do), `../docs/brief-v1.1.md`.

## Shared files are read-only
Do **not** edit `core.js`, `ui.js`, `data.js`, `app.css`, `index.html`. If you need:
- **CSS** → `UI.css('<file>-css', \`...\`)` once at the top of your file.
- **Extra mock data** → at the top of your file, add **new** keys to `MOCK` (e.g. `MOCK.studentNotifs = [...]`) before boot. Never change existing keys. If you need a field added to existing records, derive it in your file.
- **A shared bug fix** → don't fix it; list it in your final report.

## Wrap your file
```js
(function () {
  // UI.css(...), MOCK additions, App.route(...), App.action(...)
})();
```

## Strings
- Every visible string must be bilingual: `tt('عربي', 'English')`. Arabic is the default (RTL), English is LTR. Use natural Egyptian Arabic for friendly copy and clear standard Arabic for labels.
- Data objects are `{ar, en}` → render with `L(obj)`.
- Escape user or data text with `App.esc()` when you put it into HTML yourself.
- Formatting: `App.money(n)` (EGP), `App.num`, `App.pct`, `App.date(iso)`, `App.dateShort`, `App.time('16:00' | iso)`, `App.datetime(iso)`, `App.ago(iso)`, `App.weekday(iso)`.
- "Today" is fixed at `App.state.today` = `2026-12-12` (Saturday). Never use the real current date.

## Routing
```js
App.route('/t/students/:id', (ctx) => ({ html, title, after(root, ctx) {} }), { layout: 'teacher', nav: 'students' });
```
- `ctx.params`, `ctx.query`, `ctx.path`.
- Layouts: `teacher`, `center`, `student`, `site` (needs `out.site`, see `App.layouts.site` in ui.js), `marketing`, `bare`.
- Nav keys (sidebar highlight):
  - teacher: `dashboard`, `courses`, `exams`, `questions`, `students`, `groups`, `attendance`, `assistant`, `payments`, `reports`, `whatsapp`, `notifications`, `settings`
  - center: `c-dashboard`, `c-teachers`, `c-schedule`, `c-attendance`, `c-staff`, `c-settlement`, `c-codes`, `c-site`
  - student: `s-dashboard`, `s-courses`, `s-exams`, `s-schedule`, `s-payments`
- Tabs: `UI.tabs([{key,label,count,icon}], ctx.query.tab || 'first')`. They set `?tab=` on the current path.
- Navigate in code with `App.go('#/x')`. Change the query with `App.setQuery({tab:'x'})`.

## Interactivity (event delegation; no inline onclick)
- `<button data-action="tc-save" data-id="..">` → `App.action('tc-save', (el, e, data) => {...})`
- `<form data-submit="tc-add-student">` → `App.submit('tc-add-student', (data, form) => {...})`. `data` is the FormData object.
- `<input data-change="tc-filter">` → `App.change('tc-filter', (el) => {...})`. It fires on every input. Keep the input's value in `App.state.session` or the query and rerender with care. For search inputs, use `data-enter="action"` (fires on Enter) or filter the DOM directly without rerendering, so focus isn't lost.
- **Prefix every action, submit and change name with your file's prefix:**
  - `mk-` marketing.js, `ct-` center.js, `tc-` teacher-core.js, `tm-` teacher-more.js, `si-` site.js, `st-` student.js
- Built-ins you can use:
  - `lang`, `toast` (`data-msg`, `data-type`), `go` (`data-href`), `back`, `copy` (`data-text`), `dd` (`data-dd`=dropdown id), `close-modal`, `reset-demo`, `switch-student` (`data-id`), `set-place` (`data-place`), `mark-all-read`, `export`, `scroll` (`data-to`)
- Mutating data: change `App.state...`, then `App.save()`, then `App.rerender()`, then `UI.toast(msg,'success')`.
- **Every button must visibly do something:** navigate, open a modal, change state, or show a toast that explains it's simulated.

## Components (ui.js)
- Basics: `UI.icon(name)`. Names are in `UI.iconNames`, e.g. home, book, users, user, user-plus, calendar, check-square, clipboard, file-text, card, chart, bell, settings, whatsapp, qr, scan, phone, laptop, tablet, building, layers, plus, search, filter, chevron-*, arrow-*, x, check, check-circle, x-circle, clock, play, play-circle, pause, lock, unlock, download, upload, eye, eye-off, edit, copy, trash, archive, more, logout, globe, palette, star, trophy, alert, info, wallet, ticket, receipt, video, radio, grip, menu, shield, shield-check, link, external, image, sigma, refresh, send, mail, pin, help, wifi-off, list, grid, zap, box, gift, sparkles, target, percent, cash, bank, moon, map, door, flag, hash, print, key, volume, maximize, gauge, skip-back, skip-fwd, bookmark, paperclip, rocket, heart, graduation
- Layout pieces: `UI.pageHead({title, sub, actions, crumbs})`, `UI.stat({label,value,sub,icon,tone,trend,href})`, `UI.table({cols:[{label,render,main,cls}], rows, rowHref, empty})` (it turns into cards on mobile), `UI.pagination(shown,total)`, `UI.empty({icon,title,text,action})`, `UI.alert(type,title,text,actions)`, `UI.switch(name,checked)`, `UI.seg(items,active,action)`
- Overlays: `UI.modal({title, body, foot, size})`, `UI.closeModal()`, `UI.confirm({title, body, ok, danger, onOk})`, `UI.toast(msg, type)`
- Status and labels: `UI.badge(status)` (status keys are listed in ui.js `S`), `UI.statusLabel`, `UI.method(m)` / `UI.methodLabel(m)`, `UI.saleTypeLabel`, `UI.lessonIcon(type)` / `UI.lessonTypeLabel`, `UI.placeChip(placeId)`
- People: `UI.avatar(nameObj,color,size)`, `UI.stuAvatar(student,size)`
- Progress: `UI.progress(pct)`, `UI.progressLine(pct)`
- Charts: `UI.barChart(pts,{height,format})`, `UI.lineChart(pts)`, `UI.hbars(items)`, `UI.monthLabel('2026-11')`
- Content: `UI.math("text with $x^2$")` (renders `\frac \sqrt \int \lim_{} ^{} _{} \sin` etc.), `UI.qr(seed,size)`, `UI.idCard(student, teacher)`, `UI.receiptImage(receipt)`, `UI.waBubble(text)`
- Theming: `UI.themeAttrs(themeObj)` for a `.themed` wrapper, `UI.courseCover(course)`
- States: `UI.skeletonPage()`

## CSS classes (app.css)
- Layout: `.row .col .grow .between .wrap .gap-*`, `.grid-2/3/4 .grid-auto .split .span-2`, `.mt-* .mb-*`, `.muted .small .num .mono .ltr`
- Controls: `.btn` + `.btn-primary/-outline/-ghost/-soft/-danger/-danger-soft/-success/-wa/-teal` + `.btn-sm/-lg/-block/-icon`; `.chip(.active)`, `.chips`
- Containers: `.card .card-pad .card-head .card-body .card-foot .hoverable`, `.section-title`
- Forms: `.field label .input .select .textarea .hint .err` (`.field.invalid`), `.form-grid .full`, `.input-group .addon`, `.search`, `.check`, `.radio-cards .radio-card(.active) .rc-ic`, `.upload`, `.seg`
- Lists and info: `.list > li .li-ic`, `.timeline`, `.kv dt dd`, `.tag`, `.badge b-success|warning|danger|info|primary|neutral|purple`, `.alert-*`
- Tables: `.toolbar`, `.table-wrap .table`
- Product pieces: `.calendar .cal-h .cal-t .cal-c .cal-ev`, `.builder-lesson .bl-ic .drag-handle`, `.att-btns .att-btn.on.present|absent|late|excused`, `.theme-tile .tt-prev .tt-meta`, `.swatch`, `.code-card`, `.scan-frame`, `.receipt-img`, `.wa-chat .wa-bubble`, `.qr`, `.id-card`, `.player ...`, `.math`
- Frames: `.browser .browser-bar .url`, `.phone .phone-screen`
- Auth and wizard: `.auth .auth-side .auth-main .auth-box`, `.wizard .wizard-form .wizard-preview .steps span.done|current`, `.otp`, `.state-page .state-box .state-ic`
- Themed surfaces (public site and student app): wrapper `.themed` + attributes from `UI.themeAttrs`; inside it use `.s-container .s-section .s-section-title .s-hero .s-card .btn-brand .btn-brand-soft .badge.b-brand`. Use the CSS vars `--brand --brand-2 --s-surface --s-border --s-muted --s-radius`.
- Marketing: `.mk-container .mk-section(.alt) .mk-eyebrow .mk-title .mk-lead`

## Data (`DB` in data.js — always use these so numbers never contradict)
- Who's who:
  - `DB.me()` is teacher t1, Mr. Ahmed.
  - `DB.currentStudent()` is the student chosen in the demo hub (s1 Mohamed Ali by default).
- Lookups: `DB.course/courses/lessons/lesson/courseStudents/courseRevenue`, `DB.student/students/groups/group/groupStudents/staff/actorName(by)`, `DB.center/centerBySlug/teacher/teacherBySlug/place/placeName/siteUrl`
- Money (Pending is never counted as Paid):
  - `DB.dues(studentId)` → `[{course, required, paid, pending, remaining, status}]`
  - `DB.payStatus(id)`, `DB.totalDue(id)`, `DB.tx({studentId,status,place})`, `DB.sumPaid`, `DB.sumRefunded`, `DB.revenueByMonth(place)`, `DB.enrollmentsByWeek()`, `DB.centerShare(centerId, teacherId, txList)`, `DB.pendingReceipts()`
- Sessions and attendance: `DB.sessions({teacherId,groupId,place,from,to})`, `DB.session(id)`, `DB.todaySessions()`, `DB.attendanceRate(sid)`, `DB.groupAttendanceRate(gid)`, `DB.overallAttendance(place)`
- Exams: `DB.q(id)`, `DB.exam(id)`, `DB.examTotal(e)`, `DB.examResults(examId)`, `DB.studentResults(sid)`, `DB.rank(examId,sid)`, `DB.avgScorePct()`, `DB.assignment(id)`
- Misc: `DB.unreadCount()`, `DB.activeStudents()`, `DB.uid(prefix)`
- Place filter: `App.state.session.placeFilter` (`'all'|'online'|'c1'|'c2'`). The built-in `set-place` action changes it.

## Demo story to keep consistent
- **Mr. Ahmed** (math, theme "modern" indigo) teaches online, at Al-Nour (c1, Nasr City, center takes 20%) and at Al-Awael (c2, Maadi, EGP 50 per student per session).
- **Al-Nour** also hosts Ms. Mona (chemistry, theme "vivid" green), Mr. Tarek (physics, theme "formal") and Ms. Nada (pending invite).
- **Students and their states:**
  - Mohamed Ali s1: paid via code, group g1, the hero student, wallet EGP 150
  - Sara s2: pending InstaPay receipt RC-301 for EGP 1,200
  - Youssef s3: partial, paid 600 cash at Al-Nour, has a flagged new iPad device
  - Menna s4: refunded
  - Abdelrahman s7: receipt amount mismatch, 400 vs 450
  - Ziad s9: possible duplicate receipt
  - Habiba s10: suspended, unpaid
- **Today's session:** g1 Saturday 16:00 at Al-Nour, Hall 1, assistant Karim (a1).
- **Codes:** demo code `FSL-DEMO-2026` is unused and unlocks co2 (Calculus revision).
- **Exams:** e2 (Calculus revision) is open; Mohamed hasn't taken it yet.

## Quality bar
- A modern SaaS product, not an admin template. Clear hierarchy, generous spacing, real Egyptian demo content.
- Responsive: desktop, tablet, and 375px mobile. Avoid fixed widths; wrap tables in cards; check at narrow widths mentally.
- Include Empty, Loading (spinner or `setTimeout` for simulated actions), Error, Success and Disabled states wherever they fit naturally.
- No broken links: only link to routes that exist (see the route ownership list in your brief).
- Run `node --check <yourfile>` when done.
