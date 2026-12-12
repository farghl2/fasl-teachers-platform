/* =========================================================
   Fasl prototype — teacher-more.js (prefix tm-)
   Exams, builder, results, question bank, payments, reports,
   notifications, WhatsApp, settings (incl. theme editor)
   ========================================================= */
(function () {
  'use strict';

  // ---------------------------------------------------------------- CSS
  UI.css('tm-css', `
  .tm-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  .tm-stats{display:grid;gap:14px;grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:18px}
  @media(max-width:1100px){.tm-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(max-width:420px){.tm-stats{grid-template-columns:minmax(0,1fr)}}
  .tm-q{border:1px solid var(--border);border-radius:14px;background:var(--surface);padding:14px 16px;display:flex;gap:12px;align-items:flex-start;margin-bottom:10px}
  .tm-q:hover{border-color:var(--border-2)}
  .tm-q-num{width:30px;height:30px;border-radius:9px;background:var(--primary-50);color:var(--primary);display:grid;place-items:center;font-weight:700;flex:none;font-size:13px}
  .tm-q-text{font-size:15px;line-height:1.9;word-break:break-word}
  .tm-q-tools{display:flex;flex-direction:column;gap:2px;flex:none}
  @media(max-width:640px){.tm-q{flex-wrap:wrap}.tm-q-tools{flex-direction:row;width:100%;justify-content:flex-end;border-top:1px solid var(--border);padding-top:8px}}
  .tm-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:10px}
  @media(max-width:640px){.tm-opts{grid-template-columns:minmax(0,1fr)}}
  .tm-opt{display:flex;gap:8px;align-items:center;padding:7px 10px;border:1px solid var(--border);border-radius:10px;font-size:13.5px;background:var(--surface)}
  .tm-opt svg{width:16px;height:16px;flex:none}
  .tm-opt.ok{border-color:var(--success-bd);background:var(--success-bg);color:#14532D}
  .tm-opt.bad{border-color:var(--danger-bd);background:var(--danger-bg);color:#7F1D1D}
  .tm-opt.mine{box-shadow:inset 0 0 0 1.5px currentColor}
  .tm-l{width:22px;height:22px;border-radius:6px;background:var(--neutral-bg);display:grid;place-items:center;font-size:12px;font-weight:700;flex:none;color:var(--text-2)}
  .tm-mathbar{display:flex;flex-wrap:wrap;gap:4px;padding:6px;border:1px solid var(--border-2);border-bottom:0;border-radius:10px 10px 0 0;background:var(--surface-2)}
  .tm-mathbar button{height:30px;min-width:34px;padding:0 8px;border:1px solid var(--border);background:var(--surface);border-radius:7px;cursor:pointer;font:inherit;font-size:13px;color:var(--text)}
  .tm-mathbar button:hover{border-color:var(--primary);color:var(--primary)}
  .tm-mathbar .math{background:none;padding:0}
  .tm-mathbar + .textarea{border-radius:0 0 10px 10px}
  .tm-prev{border:1px dashed var(--border-2);border-radius:12px;padding:12px 14px;background:var(--surface-2);min-height:52px;line-height:1.9}
  .tm-prev .tm-opts{margin-top:6px}
  .tm-fig{display:block;max-width:280px;width:100%;margin-top:10px;border:1px solid var(--border);border-radius:12px;background:#fff}
  .tm-hw{flex-wrap:wrap;gap:8px 12px}
  @media(max-width:1100px){.split.tm-split{grid-template-columns:minmax(0,1fr)}}
  .tm-sticky{position:sticky;top:calc(var(--topbar-h) + 16px)}
  @media(max-width:1100px){.tm-sticky{position:static}}
  .tm-big{font-size:30px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}
  .tm-saved{font-size:12px;color:var(--success);opacity:0;transition:opacity .3s}
  .tm-saved.on{opacity:1}
  .tm-bank-item{display:flex;gap:12px;align-items:flex-start;padding:12px;border:1.5px solid var(--border);border-radius:12px;cursor:pointer;background:var(--surface)}
  .tm-bank-item.on{border-color:var(--primary);background:var(--primary-50)}
  .tm-bank-item input{margin-top:5px;width:17px;height:17px;accent-color:var(--primary);flex:none}
  .tm-qcard{display:flex;flex-direction:column}
  .tm-qcard .card-body{flex:1}
  .tm-podium{display:flex;align-items:flex-end;justify-content:center;gap:12px;padding:8px 0 0}
  .tm-pod{flex:1;max-width:180px;text-align:center;min-width:0}
  .tm-pod .avatar{margin:0 auto 6px}
  .tm-pod b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13.5px}
  .tm-pod-bar{border-radius:14px 14px 0 0;display:grid;place-items:center;color:#fff;font-size:28px;font-weight:800;margin-top:8px}
  .tm-pod.p1 .tm-pod-bar{height:132px;background:linear-gradient(180deg,#FBBF24,#D97706)}
  .tm-pod.p2 .tm-pod-bar{height:100px;background:linear-gradient(180deg,#CBD5E1,#64748B)}
  .tm-pod.p3 .tm-pod-bar{height:78px;background:linear-gradient(180deg,#FDBA74,#C2410C)}
  .tm-share{border-radius:22px;padding:22px;color:#fff;max-width:420px;margin:0 auto;position:relative;overflow:hidden;box-shadow:var(--shadow-lg)}
  .tm-share::after{content:"";position:absolute;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.08);top:-80px;inset-inline-end:-70px}
  .tm-share-row{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:rgba(255,255,255,.14);margin-top:8px;position:relative;z-index:1}
  .tm-share-row .medal{width:28px;text-align:center;font-size:18px;font-weight:800}
  .tm-hand{border-radius:12px;overflow:hidden;border:1px solid var(--border);background:#2b2b2b;padding:14px}
  .tm-hand-paper{background:#FFFEF7;border-radius:4px;transform:rotate(-1.2deg);box-shadow:0 6px 18px rgba(0,0,0,.35)}
  .tm-hand-cap{color:#ddd;font-size:12px;margin-top:10px;display:flex;align-items:center;gap:6px}
  .tm-hand-cap svg{width:14px;height:14px}
  .tm-rq{border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:10px}
  .tm-rq.ok{border-inline-start:4px solid var(--success)}
  .tm-rq.bad{border-inline-start:4px solid var(--danger)}
  .tm-rq.wait{border-inline-start:4px solid #F59E0B;background:#FFFCF5}
  .tm-rc{display:flex;flex-direction:column;gap:12px}
  .tm-rc-amt{font-size:24px;font-weight:800;font-variant-numeric:tabular-nums}
  .tm-rc-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:22px;align-items:start}
  @media(max-width:760px){.tm-rc-grid{grid-template-columns:minmax(0,1fr)}}
  .tm-rc-img{background:repeating-linear-gradient(45deg,#F1F3F8,#F1F3F8 10px,#F7F8FB 10px,#F7F8FB 20px);border-radius:14px;padding:22px 14px}
  .tm-rc-img .receipt-img{transform:scale(1.04);max-width:340px}
  .tm-cmp{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .tm-cmp>div{border:1px solid var(--border);border-radius:12px;padding:12px 14px}
  .tm-cmp .v{font-size:20px;font-weight:800;font-variant-numeric:tabular-nums}
  .tm-cmp .bad{border-color:var(--warning-bd);background:var(--warning-bg)}
  .tm-cmp .good{border-color:var(--success-bd);background:var(--success-bg)}
  .tm-pend{color:var(--warning);border-bottom:1.5px dashed currentColor;font-weight:600;white-space:nowrap}
  .tm-strike{text-decoration:line-through;color:var(--muted)}
  .tm-codes-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px}
  .tm-codes-grid .code-card{display:flex;flex-direction:column;align-items:center;gap:4px}
  .tm-codes-grid .qr{padding:3px}
  .tm-notif{display:flex;gap:12px;padding:14px 18px;border-bottom:1px solid var(--border);cursor:pointer;align-items:flex-start;transition:background .15s}
  .tm-notif:hover{background:var(--surface-2)}
  .tm-notif:last-child{border-bottom:0}
  .tm-notif.unread{background:color-mix(in srgb,var(--primary) 5%,#fff)}
  .tm-notif.unread .tm-n-text{font-weight:600}
  .tm-notif .li-ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;flex:none}
  .tm-notif .li-ic svg{width:18px;height:18px}
  .tm-n-dot{width:9px;height:9px;border-radius:50%;background:var(--primary);flex:none;margin-top:14px}
  .tm-day{padding:10px 18px;font-size:12px;font-weight:700;color:var(--muted);background:var(--surface-2);border-bottom:1px solid var(--border);text-transform:uppercase;letter-spacing:.03em}
  .tm-set{display:grid;grid-template-columns:230px minmax(0,1fr);gap:24px;align-items:start}
  .tm-set-nav{display:flex;flex-direction:column;gap:2px;position:sticky;top:calc(var(--topbar-h) + 16px);background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:8px}
  .tm-set-nav a{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:9px;color:var(--text-2);font-weight:500;text-decoration:none!important;white-space:nowrap;font-size:14px}
  .tm-set-nav a:hover{background:var(--neutral-bg)}
  .tm-set-nav a svg{width:18px;height:18px;color:var(--muted);flex:none}
  .tm-set-nav a.active{background:var(--primary-50);color:var(--primary);font-weight:600}
  .tm-set-nav a.active svg{color:var(--primary)}
  @media(max-width:900px){.tm-set{grid-template-columns:minmax(0,1fr);gap:14px}.tm-set-nav{flex-direction:row;overflow-x:auto;position:static;padding:6px;scrollbar-width:none}.tm-set-nav::-webkit-scrollbar{display:none}}
  .tm-perm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}
  .tm-perm{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;font-size:13.5px}
  .tm-perm.risk{border-color:var(--warning-bd);background:#FFFCF5}
  .tm-sec-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid var(--border);border-radius:10px;margin-bottom:6px;background:var(--surface)}
  .tm-sec-row.off{opacity:.55}
  .tm-sec-row .grow{font-weight:600;font-size:13.5px}
  .tm-th-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:20px;align-items:start}
  @media(max-width:1200px){.tm-th-grid{grid-template-columns:minmax(0,1fr)}
    .tm-ms .ms-nav{display:none}}
  .tm-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  @media(max-width:420px){.tm-tiles{grid-template-columns:minmax(0,1fr)}}
  .theme-tile .tt-prev{overflow:hidden}
  .tm-tile.themed{min-height:0;height:110px;padding:0;display:flex;flex-direction:column;font-size:10px}
  .tm-tile .tl-head{height:18px;display:flex;align-items:center;gap:5px;padding:0 8px;background:var(--s-header-bg);border-bottom:1px solid var(--s-border)}
  .tm-tile[data-theme=formal] .tl-head{background:var(--brand);border:0}
  .tm-tile .tl-head i{width:9px;height:9px;border-radius:3px;background:var(--brand)}
  .tm-tile[data-theme=formal] .tl-head i{background:#fff}
  .tm-tile .tl-head span{height:4px;width:40px;border-radius:9px;background:var(--s-muted);opacity:.5}
  .tm-tile .tl-hero{background:var(--s-hero);padding:9px 10px;display:flex;flex-direction:column;gap:4px}
  .tm-tile[data-theme=vivid] .tl-hero{align-items:center;margin:4px 6px 0;border-radius:12px}
  .tm-tile .tl-hero span{height:6px;width:60%;border-radius:9px;background:rgba(255,255,255,.85)}
  .tm-tile .tl-hero span.s2{width:40%;opacity:.6}
  .tm-tile[data-theme=dark] .tl-hero span{background:var(--s-text)}
  .tm-tile .tl-hero b{height:9px;width:34px;border-radius:var(--s-btn-radius);background:#fff;display:block;margin-top:2px}
  .tm-tile[data-theme=dark] .tl-hero b{background:var(--brand)}
  .tm-tile .tl-cards{display:flex;gap:5px;padding:7px 8px;flex:1}
  .tm-tile .tl-cards i{flex:1;border-radius:calc(var(--s-radius) / 3);background:var(--s-surface);border:1px solid var(--s-border);box-shadow:var(--s-shadow);position:relative;overflow:hidden}
  .tm-tile .tl-cards i::before{content:"";position:absolute;inset:0 0 50% 0;background:linear-gradient(135deg,var(--brand),var(--brand-2));opacity:.85}
  .tm-ms.themed{min-height:0;font-size:12.5px;line-height:1.55}
  .tm-ms .ms-head{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--s-header-bg);border-bottom:1px solid var(--s-border);color:var(--s-header-text)}
  .tm-ms[data-theme=formal] .ms-head{background:var(--brand);color:#fff;border:0}
  .tm-ms .ms-head b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .tm-ms .ms-mark{width:28px;height:28px;border-radius:calc(var(--s-radius) / 2);background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;flex:none}
  .tm-ms .ms-mark svg{width:16px;height:16px}
  .tm-ms[data-theme=formal] .ms-mark{background:#fff;color:var(--brand)}
  .tm-ms .ms-nav{display:flex;gap:12px;margin-inline-start:auto;opacity:.75;font-weight:600;font-size:11.5px;white-space:nowrap}
  .tm-ms .ms-cta{padding:5px 11px;border-radius:var(--s-btn-radius);background:var(--brand);color:#fff;font-weight:700;font-size:11px;white-space:nowrap}
  .tm-ms[data-theme=formal] .ms-cta{background:#fff;color:var(--brand)}
  .tm-ms.mob .ms-nav{display:none}
  .tm-ms.mob .ms-cta{margin-inline-start:auto}
  .tm-ms .ms-hero{background:var(--s-hero);color:var(--s-hero-text);padding:26px 18px;display:flex;gap:16px;align-items:center}
  .tm-ms[data-theme=dark] .ms-hero{color:var(--s-text)}
  .tm-ms[data-theme=vivid] .ms-hero{flex-direction:column;text-align:center;margin:10px 10px 0;border-radius:var(--s-radius)}
  .tm-ms .ms-hero h2{font-size:19px;color:inherit;margin-bottom:6px;font-family:var(--s-head-font)}
  .tm-ms.mob .ms-hero{flex-direction:column;text-align:center}
  .tm-ms .ms-hero p{opacity:.88;margin:0 0 12px}
  .tm-ms .ms-btn{display:inline-block;padding:7px 14px;border-radius:var(--s-btn-radius);background:#fff;color:var(--brand);font-weight:700;font-size:11.5px;margin-inline-end:6px}
  .tm-ms[data-theme=dark] .ms-btn{background:var(--brand);color:#fff}
  .tm-ms .ms-btn.o{background:transparent;color:inherit;border:1px solid currentColor}
  .tm-ms .ms-portrait{width:96px;height:96px;border-radius:calc(var(--s-radius));background:rgba(255,255,255,.18);display:grid;place-items:center;font-size:36px;font-weight:800;flex:none;border:3px solid rgba(255,255,255,.5)}
  .tm-ms[data-theme=vivid] .ms-portrait{border-radius:50%}
  .tm-ms[data-theme=dark] .ms-portrait{background:color-mix(in srgb,var(--brand) 35%,transparent);box-shadow:0 0 40px color-mix(in srgb,var(--brand) 60%,transparent)}
  .tm-ms .ms-chips{display:flex;gap:6px;flex-wrap:wrap}
  .tm-ms[data-theme=vivid] .ms-chips{justify-content:center}
  .tm-ms .ms-chips span{background:rgba(255,255,255,.16);border-radius:999px;padding:3px 10px;font-size:11px;font-weight:600}
  .tm-ms .ms-sec{padding:16px 18px}
  .tm-ms .ms-title{font-size:15px;font-weight:800;margin-bottom:10px;font-family:var(--s-head-font);color:var(--s-text)}
  .tm-ms[data-theme=formal] .ms-title{border-inline-start:3px solid var(--brand);padding-inline-start:8px}
  .tm-ms[data-theme=vivid] .ms-title::after{content:"";display:block;width:38px;height:4px;border-radius:9px;background:var(--brand-2);margin-top:5px}
  .tm-ms .ms-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .tm-ms.mob .ms-cards{grid-template-columns:minmax(0,1fr)}
  .tm-ms .ms-card{background:var(--s-surface);border:1px solid var(--s-border);border-radius:var(--s-radius);box-shadow:var(--s-shadow);padding:8px;color:var(--s-text);min-width:0}
  .tm-ms .ms-card .course-cover{font-size:11px;padding:8px;border-radius:calc(var(--s-radius) - 4px)}
  .tm-ms .ms-card .course-cover span:last-child{font-size:11px!important}
  .tm-ms .ms-card .cc-ic{width:26px;height:26px;top:8px;inset-inline-end:8px;border-radius:8px}
  .tm-ms .ms-card .cc-ic svg{width:14px;height:14px}
  .tm-ms .ms-price{color:var(--brand);font-weight:800}
  .tm-ms[data-theme=dark] .ms-price{color:color-mix(in srgb,var(--brand) 50%,#fff)}
  .tm-ms .ms-muted{color:var(--s-muted)}
  .tm-ms .ms-foot{padding:12px 18px;border-top:1px solid var(--s-border);color:var(--s-muted);font-size:11px}
  .tm-ms .ms-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .tm-ms .ms-pill{padding:4px 10px;border-radius:999px;background:color-mix(in srgb,var(--brand) 12%,transparent);color:var(--brand);font-weight:700;font-size:11px}
  .tm-ms[data-theme=dark] .ms-pill{color:color-mix(in srgb,var(--brand) 50%,#fff)}
  .tm-prev-frame .browser{box-shadow:var(--shadow)}
  .tm-prev-frame .browser .tm-scroll{max-height:640px;overflow-y:auto}
  .tm-prev-frame .phone{width:300px;max-width:100%}
  .tm-font-card{font-size:17px;font-weight:700}
  .tm-wa-head{display:flex;align-items:center;gap:10px;background:#075E54;color:#fff;padding:10px 14px;border-radius:14px 14px 0 0}
  .tm-wa-head + .wa-chat{border-radius:0 0 14px 14px}
  .tm-wa-head .avatar{background:#128C7E}
  .tm-var{font-family:ui-monospace,Menlo,monospace;font-size:12px;height:28px;padding:0 10px}
  .tm-progress{height:10px;border-radius:999px;background:var(--neutral-bg);overflow:hidden}
  .tm-progress span{display:block;height:100%;background:var(--wa);transition:width .18s}
  .tm-plan{position:relative}
  .tm-plan.cur{border-color:var(--primary);box-shadow:0 0 0 3px var(--primary-50)}
  .tm-plan .tm-price{font-size:28px;font-weight:800}
  .tm-tick{list-style:none;padding:0;margin:12px 0;display:flex;flex-direction:column;gap:6px;font-size:13.5px}
  .tm-tick li{display:flex;gap:8px;align-items:center}
  .tm-tick svg{width:16px;height:16px;color:var(--success);flex:none}
  .tm-center-logo{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:#fff;font-weight:800;font-size:18px;flex:none}
  .tm-matrix th,.tm-matrix td{text-align:center}
  .tm-matrix th:first-child,.tm-matrix td:first-child{text-align:start}
  .tm-matrix input{width:17px;height:17px;accent-color:var(--primary)}
  .tm-rcpt{border:1px solid var(--border);border-radius:16px;overflow:hidden}
  .tm-rcpt-top{padding:18px;color:#fff;display:flex;align-items:center;gap:12px}
  .tm-rcpt-amt{text-align:center;padding:18px;border-bottom:1px dashed var(--border-2)}
  .tm-rcpt-amt .v{font-size:30px;font-weight:800}
  .tm-mini-list{list-style:none;margin:0;padding:0}
  .tm-mini-list li{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)}
  .tm-mini-list li:last-child{border-bottom:0}
  .tm-spin-sm{width:15px;height:15px;border-width:2px;vertical-align:middle}
  .tm-stu-prev.themed{min-height:0;border-radius:16px;padding:16px}
  .tm-stu-prev .s-card{padding:16px;margin-bottom:12px}
  .tm-chip-btn{cursor:pointer}
  .tm-hide-sm{}
  @media(max-width:640px){.tm-hide-sm{display:none!important}}
  `);

  // ---------------------------------------------------------------- MOCK additions
  const B = (ar, en) => ({ ar, en });
  const ADD = {
    tmSettlements: { c1: { status: 'unsettled', last: '2026-11-30', history: [] }, c2: { status: 'unsettled', last: '2026-11-30', history: [] } },
    tmCenterRequests: [{ id: 'cr1', name: B('سنتر المستقبل', 'Al-Mostaqbal Center'), area: B('الهرم', 'Haram'), owner: B('أ. وليد سمير', 'Mr. Walid Samir'), deal: { type: 'percent', value: 25 }, collector: 'center', at: '2026-12-11T13:20', status: 'pending' }],
    tmPlaces: [],
    tmPayMethods: { card: true, fawry: true, instapay: true, vodafone: true, cash: true, code: true, wallet: true, instapayHandle: 'mr.ahmed@instapay', vodafoneNumber: '01000000101', manualReview: true, partial: true },
    tmReg: { open: true, otp: true, parentPhone: true, approve: false, grades: ['g10', 'g11', 'g12'], askSchool: true },
    tmNotifPrefs: null,
    tmSite: { subdomain: 'ahmed', title: '', desc: '', visible: true, maintenance: false },
  };
  Object.keys(ADD).forEach(k => { if (!(k in MOCK)) MOCK[k] = ADD[k]; });
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const ensure = () => { Object.keys(ADD).forEach(k => { if (App.state[k] === undefined) App.state[k] = clone(ADD[k]); }); };
  const R = (pattern, fn, nav) => App.route(pattern, (ctx) => { ensure(); return fn(ctx); }, { layout: 'teacher', nav });

  // ---------------------------------------------------------------- helpers
  const esc = (s) => App.esc(s);
  const I = (n) => UI.icon(n);
  const opt = (v, label, sel, dis) => `<option value="${esc(v)}"${sel ? ' selected' : ''}${dis ? ' disabled' : ''}>${label}</option>`;
  const fld = (label, ctrl, hint = '', cls = '', id = '', err = '') => `<div class="field ${cls}"${id ? ` id="${id}"` : ''}>${label ? `<label>${label}</label>` : ''}${ctrl}${hint ? `<span class="hint">${hint}</span>` : ''}${err ? `<span class="err">${err}</span>` : ''}</div>`;
  const card = (title, body, o = {}) => `<div class="card ${o.cls || ''}"${o.id ? ` id="${o.id}"` : ''}>${title ? `<div class="card-head"><h3>${title}</h3>${o.actions ? `<div class="row gap-6 wrap">${o.actions}</div>` : ''}</div>` : ''}${o.pad === false ? body : `<div class="card-body">${body}</div>`}${o.foot ? `<div class="card-foot">${o.foot}</div>` : ''}</div>`;
  const stu = (id) => DB.student(id) || { id, name: B('طالب محذوف', 'Removed student'), color: '#64748B', groups: [], enrollments: [], parent: { phone: '', relation: B('', '') }, place: 'online', walletMoves: [], wallet: 0, phone: '', status: 'inactive' };
  const sName = (id) => esc(L(stu(id).name));
  const stuCell = (id, sub = '') => { const s = stu(id); return `<div class="cell-user">${UI.stuAvatar(s, 'sm')}<div><b>${esc(L(s.name))}</b>${sub ? `<small>${sub}</small>` : ''}</div></div>`; };
  const cTitle = (id) => { const c = DB.course(id); return c ? esc(L(c.title)) : '—'; };
  const val = (id) => { const e = document.getElementById(id); return e ? e.value : ''; };
  const setHTML = (id, html) => { const e = document.getElementById(id); if (e) e.innerHTML = html; };
  const invalid = (id, on = true) => { const e = document.getElementById(id); if (e && e.classList) e.classList.toggle('invalid', on); };
  const pad2 = (n) => String(n).padStart(2, '0');
  const NOW = () => { const d = new Date(); return App.state.today + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
  const hsh = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; };
  const fill = (tpl, vars) => String(tpl || '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
  const maxNum = (arr) => arr.reduce((m, x) => { const n = parseInt(String(x).replace(/\D/g, ''), 10); return isNaN(n) ? m : Math.max(m, n); }, 0);
  const nextTx = () => 'TX-' + (maxNum(App.state.transactions.map(t => t.id)) + 1);
  const sum = (arr, f) => arr.reduce((a, x) => a + (f ? f(x) : x), 0);
  const placeF = () => App.state.session.placeFilter || 'all';
  const placeBar = () => `<div class="chips">${['all', 'online', 'c1', 'c2'].map(p => `<button class="chip ${placeF() === p ? 'active' : ''}" data-action="set-place" data-place="${p}">${p === 'all' ? tt('كل الأماكن', 'All places') : `<span class="place-dot" style="background:${DB.place(p).color}"></span>${esc(DB.placeName(p))}`}</button>`).join('')}</div>`;
  const busy = (el, fn, ms = 900, label) => {
    const ok = el && el.classList && typeof el.innerHTML === 'string';
    let old = '';
    if (ok) { old = el.innerHTML; el.disabled = true; el.innerHTML = `<span class="spinner tm-spin-sm"></span>${label || tt('جارٍ التنفيذ…', 'Working…')}`; }
    setTimeout(() => { if (ok) { el.disabled = false; el.innerHTML = old; } fn(); }, ms);
  };
  const LET = () => App.lang === 'ar' ? ['أ', 'ب', 'ج', 'د', 'هـ', 'و'] : ['A', 'B', 'C', 'D', 'E', 'F'];
  const pctTone = (p) => p >= 75 ? 'var(--success)' : p >= 50 ? '#F59E0B' : 'var(--danger)';
  const statBox = (o) => UI.stat(o);
  const waTpl = (id) => App.state.waTemplates.find(t => t.id === id);
  const emptyRow = (msg) => `<div class="muted small text-center" style="padding:18px">${msg}</div>`;

  App.action('tm-go', (el) => { UI.closeModal(); App.go(el.dataset.href); });
  App.change('tm-qf', (el) => App.setQuery({ [el.dataset.k]: el.value }));
  App.action('tm-qa', (el) => App.setQuery({ [el.dataset.k]: el.dataset.v }));
  App.action('tm-simulated', (el) => UI.toast(el.dataset.msg || tt('تم (محاكاة في النموذج)', 'Done (simulated in the prototype)'), el.dataset.type || 'success'));
  // live DOM filter for search boxes (no rerender → focus is kept)
  App.change('tm-live', (el) => {
    const v = el.value.trim().toLowerCase();
    document.querySelectorAll(el.dataset.scope || '[data-search]').forEach(r => { const hay = r.dataset.search != null ? r.dataset.search : (r.textContent || '').toLowerCase(); r.classList.toggle('hidden', !!v && !hay.includes(v)); });
  });
  const srch = (...parts) => esc(parts.map(p => (typeof p === 'object' && p) ? (p.ar + ' ' + p.en) : String(p ?? '')).join(' ').toLowerCase());

  // ---------------------------------------------------------------- question helpers
  const TYPES = { mcq: ['اختيار من متعدد', 'Multiple choice', 'list'], tf: ['صح وغلط', 'True / False', 'check-circle'], short: ['إجابة قصيرة', 'Short answer', 'edit'], essay: ['مقالي', 'Essay', 'file-text'] };
  const typeLabel = (t) => TYPES[t] ? tt(TYPES[t][0], TYPES[t][1]) : t;
  const typeBadge = (t) => `<span class="badge b-primary no-dot">${typeLabel(t)}</span>`;
  const DIFF = { easy: ['سهل', 'Easy', 'b-success'], medium: ['متوسط', 'Medium', 'b-warning'], hard: ['صعب', 'Hard', 'b-danger'] };
  const diffLabel = (d) => DIFF[d] ? tt(DIFF[d][0], DIFF[d][1]) : d;
  const diffBadge = (d) => `<span class="badge ${(DIFF[d] || [0, 0, 'b-neutral'])[2]} no-dot">${diffLabel(d)}</span>`;
  const unitName = (u) => { const x = (App.state.units || {})[u]; return x ? L(x) : tt('بدون وحدة', 'No unit'); };
  const marksTag = (m) => `<span class="tag num">${m} ${tt('درجة', m === 1 ? 'mark' : 'marks')}</span>`;
  const tfLabel = (v) => v ? tt('صح', 'True') : tt('خطأ', 'False');

  const figure = (key) => {
    if (key === 'curve') {
      const pts = []; for (let i = 0; i <= 64; i++) { const x = -2.2 + 4.4 * i / 64; const y = x * x * x - 3 * x; pts.push(`${(130 + x * 50).toFixed(1)},${(92 - y * 18).toFixed(1)}`); }
      let grid = ''; for (let gx = 30; gx <= 230; gx += 25) grid += `<line x1="${gx}" y1="8" x2="${gx}" y2="176" stroke="#EEF0F5"/>`; for (let gy = 20; gy <= 170; gy += 18) grid += `<line x1="8" y1="${gy}" x2="252" y2="${gy}" stroke="#EEF0F5"/>`;
      return `<svg class="tm-fig" viewBox="0 0 260 184" role="img" aria-label="graph of x^3-3x" style="direction:ltr">${grid}<line x1="8" y1="92" x2="252" y2="92" stroke="#94A3B8" stroke-width="1.2"/><line x1="130" y1="6" x2="130" y2="178" stroke="#94A3B8" stroke-width="1.2"/><polyline fill="none" stroke="#3B3FD8" stroke-width="2.6" stroke-linecap="round" points="${pts.join(' ')}"/><line x1="80" y1="56" x2="80" y2="92" stroke="#C62828" stroke-dasharray="3 3"/><circle cx="80" cy="56" r="4.5" fill="#C62828"/><text x="58" y="46" font-size="11" fill="#C62828" font-family="sans-serif">(-1, 2)</text><circle cx="180" cy="128" r="4.5" fill="#0E9F9A"/><text x="168" y="148" font-size="11" fill="#0E9F9A" font-family="sans-serif">(1, -2)</text><text x="244" y="86" font-size="11" fill="#64748B">x</text><text x="135" y="16" font-size="11" fill="#64748B">y</text><text x="168" y="26" font-size="12" font-style="italic" fill="#3B3FD8" font-family="serif">y = x³ − 3x</text></svg>`;
    }
    if (key === 'planes') {
      return `<svg class="tm-fig" viewBox="0 0 260 170" role="img" aria-label="plane through three points" style="direction:ltr"><polygon points="20,128 170,128 240,62 90,62" fill="rgba(59,63,216,.10)" stroke="#3B3FD8" stroke-width="1.6"/><polygon points="60,150 140,150 200,30 120,30" fill="rgba(14,159,154,.06)" stroke="#0E9F9A" stroke-width="1.2" stroke-dasharray="5 4"/><polyline points="88,112 170,100 128,76 88,112" fill="none" stroke="#C62828" stroke-dasharray="3 3"/><circle cx="88" cy="112" r="4.5" fill="#C62828"/><circle cx="170" cy="100" r="4.5" fill="#C62828"/><circle cx="128" cy="76" r="4.5" fill="#C62828"/><text x="74" y="126" font-size="12" font-weight="700" fill="#0F172A" font-family="serif">A</text><text x="176" y="112" font-size="12" font-weight="700" fill="#0F172A" font-family="serif">B</text><text x="120" y="70" font-size="12" font-weight="700" fill="#0F172A" font-family="serif">C</text><text x="208" y="80" font-size="13" font-style="italic" fill="#3B3FD8" font-family="serif">π</text></svg>`;
    }
    if (key === 'upload') {
      return `<svg class="tm-fig" viewBox="0 0 260 150" role="img" aria-label="uploaded image"><rect width="260" height="150" fill="#F1F5F9"/><circle cx="196" cy="42" r="16" fill="#FBBF24"/><path d="M0 150 L80 70 L130 118 L170 86 L260 150 Z" fill="#94A3B8"/><path d="M0 150 L80 70 L120 110 L60 150Z" fill="#64748B"/><rect x="8" y="8" width="94" height="20" rx="6" fill="rgba(15,23,42,.6)"/><text x="16" y="22" font-size="11" fill="#fff" font-family="sans-serif">figure-01.png</text></svg>`;
    }
    return '';
  };

  /** display a question body. opts: { answer:true|false, sheet:{chosen, correct} } */
  const qBody = (q, o = {}) => {
    const showAns = o.answer !== false; const sh = o.sheet;
    let h = `<div class="tm-q-text">${UI.math(q.text)}</div>`;
    if (q.image) h += figure(q.image);
    const optRow = (label, content, isCorrect, isChosen) => {
      const cls = (showAns && isCorrect) ? 'ok' : (isChosen && !isCorrect && sh ? 'bad' : '');
      const icon = sh ? (isChosen ? (isCorrect ? I('check-circle') : I('x-circle')) : (isCorrect ? I('check') : '')) : (showAns && isCorrect ? I('check') : '');
      return `<div class="tm-opt ${cls} ${isChosen ? 'mine' : ''}"><span class="tm-l">${label}</span><span class="grow">${content}</span>${isChosen ? `<small class="muted">${tt('إجابة الطالب', 'Student')}</small>` : ''}${icon}</div>`;
    };
    if (q.type === 'mcq') h += `<div class="tm-opts">${(q.options || []).map((op, i) => optRow(LET()[i], UI.math(op), i === q.correct, sh && sh.chosen === i)).join('')}</div>`;
    if (q.type === 'tf') h += `<div class="tm-opts">${[true, false].map((v, i) => optRow(LET()[i], tfLabel(v), v === q.correct, sh && sh.chosen === v)).join('')}</div>`;
    if (q.type === 'short') h += sh ? `<div class="tm-opts"><div class="tm-opt ${sh.correct ? 'ok' : 'bad'} mine"><span class="grow">${tt('إجابة الطالب:', 'Student answer:')} <b class="ltr">${esc(sh.chosen)}</b></span>${sh.correct ? I('check-circle') : I('x-circle')}</div><div class="tm-opt ok"><span class="grow">${tt('الإجابة النموذجية:', 'Model answer:')} <b class="ltr">${esc(q.answer)}</b></span></div></div>` : (showAns ? `<div class="tm-opts"><div class="tm-opt ok"><span class="grow">${tt('الإجابة النموذجية:', 'Model answer:')} <b class="ltr">${UI.math(q.answer || '—')}</b></span>${I('check')}</div></div>` : '');
    if (q.type === 'essay' && !sh) h += `<div class="small muted mt-8 row gap-6">${I('edit').replace('<svg', '<svg style="width:15px;height:15px"')}${tt('يُصحَّح يدويًا — الطالب يقدر يرفع صورة حلّه', 'Graded manually — students can upload a photo of their solution')}</div>`;
    return h;
  };

  // ---------------------------------------------------------------- question editor (builder + bank)
  let ED = null; // editor state
  let lastMath = null;
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('focusin', (e) => { if (e.target && e.target.dataset && e.target.dataset.math) lastMath = e.target; });
  const MATHKEYS = ['$x^2$', '$x^{n}$', '$\\frac{a}{b}$', '$\\sqrt{x}$', '$\\int f(x)\\,dx$', '$\\lim_{x\\to0}$', '$\\pi$', '$\\theta$', '$\\sin x$', '$\\cos x$', '$\\infty$', '$\\le$', '$\\ge$', '$\\ne$', '$\\pm$', '$\\times$'];
  const mathbar = (target) => `<div class="tm-mathbar" role="toolbar" aria-label="math">${MATHKEYS.map(k => `<button type="button" data-action="tm-ins" data-ins="${esc(k)}" data-target="${target}" title="${esc(k)}">${UI.math(k)}</button>`).join('')}</div>`;
  const edFrom = (q, extra) => Object.assign({
    qId: q ? q.id : null, type: q ? q.type : 'mcq', text: q ? L(q.text) : '',
    options: q && q.options ? [0, 1, 2, 3].map(i => q.options[i] != null ? L(q.options[i]) : '') : ['', '', '', ''],
    correct: q && q.correct != null ? q.correct : 0, answer: q ? (q.answer || '') : '', marks: q ? q.marks : 2,
    diff: q ? q.diff : 'medium', unit: q ? q.unit : 'u1', image: q ? (q.image || '') : '', rubric: q ? (q.rubric || '') : '',
  }, extra || {});
  const edPreview = () => {
    if (!ED) return '';
    const q = { type: ED.type, text: ED.text || tt('اكتب نص السؤال عشان تشوف المعاينة…', 'Type the question to see the preview…'), options: ED.options.filter(o => o !== ''), correct: ED.type === 'mcq' ? ED.options.slice(0, +ED.correct).filter(o => o !== '').length : ED.correct, answer: ED.answer, image: ED.image };
    if (ED.type === 'mcq' && ED.options[+ED.correct] === '') q.correct = -1;
    return qBody(q);
  };
  const edHtml = () => {
    const e = ED; const L4 = LET();
    let ans = '';
    if (e.type === 'mcq') ans = `<div class="col gap-6">${e.options.map((o, i) => `<div class="row gap-6"><label class="check" title="${tt('الإجابة الصحيحة', 'Correct answer')}"><input type="radio" name="correct" value="${i}" ${+e.correct === i ? 'checked' : ''} data-change="tm-ed-live"></label><span class="tm-l">${L4[i]}</span><input class="input" name="opt${i}" id="tm-ed-opt${i}" data-math="1" data-change="tm-ed-live" value="${esc(o)}" placeholder="${tt('الاختيار', 'Option')} ${L4[i]}"></div>`).join('')}<span class="hint">${tt('علّم الدائرة جنب الإجابة الصحيحة. المعادلات تتكتب بين علامتي $…$ أو من شريط الرموز.', 'Tick the circle next to the correct answer. Write math between $…$ or use the symbol bar.')}</span></div>`;
    if (e.type === 'tf') ans = `<div class="radio-cards" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[true, false].map(v => `<label class="radio-card ${e.correct === v ? 'active' : ''}"><input type="radio" name="correct" value="${v}" ${e.correct === v ? 'checked' : ''} data-change="tm-ed-live" style="accent-color:var(--primary)"><b>${tfLabel(v)}</b></label>`).join('')}</div>`;
    if (e.type === 'short') ans = `<input class="input ltr" style="display:block" name="answer" id="tm-ed-answer" data-math="1" data-change="tm-ed-live" value="${esc(e.answer)}" placeholder="${tt('مثال: 5', 'e.g. 5')}"><span class="hint">${tt('هتتقارن إجابة الطالب بالإجابة دي تلقائيًا.', 'Student answers are auto-compared with this.')}</span>`;
    if (e.type === 'essay') ans = `${UI.alert('neutral', tt('سؤال مقالي — تصحيح يدوي', 'Essay — manual grading'), `<span class="small">${tt('الطالب يكتب الحل أو يرفع صورة الورقة، وانت بتصحح من صفحة النتائج.', 'Students type or upload a photo; you grade it from the results page.')}</span>`)}<textarea class="textarea mt-8" name="rubric" data-change="tm-ed-live" rows="2" placeholder="${tt('نموذج الإجابة / توزيع الدرجات (اختياري)', 'Model answer / rubric (optional)')}">${esc(e.rubric)}</textarea>`;
    const imgBtn = (k, label, icon) => `<button type="button" class="chip ${e.image === k ? 'active' : ''}" data-action="tm-ed-img" data-key="${k}">${I(icon)}${label}</button>`;
    return `<form data-submit="tm-q-save" id="tm-ed-form" novalidate>
      <div class="field"><label>${tt('نوع السؤال', 'Question type')}</label><div style="overflow-x:auto">${UI.seg(Object.keys(TYPES).map(k => ({ key: k, label: typeLabel(k) })), e.type, 'tm-ed-type')}</div></div>
      <div class="field" id="tm-f-text"><label>${tt('نص السؤال', 'Question text')}</label>${mathbar('tm-ed-text')}<textarea class="textarea" name="text" id="tm-ed-text" data-math="1" data-change="tm-ed-live" rows="3" placeholder="${tt('مثال: أوجد $\\frac{dy}{dx}$ إذا كان $y=x^3$', 'e.g. Find $\\frac{dy}{dx}$ if $y=x^3$')}">${esc(e.text)}</textarea><span class="err">${tt('اكتب نص السؤال', 'Write the question text')}</span></div>
      <div class="field"><label class="row gap-6">${tt('معاينة مباشرة', 'Live preview')} <span class="badge b-info no-dot">${tt('زي ما الطالب هيشوفه', 'As students see it')}</span></label><div class="tm-prev" id="tm-ed-prev">${edPreview()}</div></div>
      <div class="field" id="tm-f-ans"><label>${e.type === 'essay' ? tt('التصحيح', 'Grading') : tt('الإجابة الصحيحة', 'Correct answer')}</label>${ans}<span class="err">${e.type === 'short' ? tt('اكتب الإجابة النموذجية', 'Enter the model answer') : tt('محتاج اختيارين على الأقل وتحديد الإجابة الصحيحة', 'Add at least two options and mark the correct one')}</span></div>
      <div class="form-grid">
        ${fld(tt('الدرجة', 'Marks'), `<input class="input" type="number" name="marks" min="0.5" step="0.5" value="${esc(e.marks)}" data-change="tm-ed-live">`)}
        ${fld(tt('الصعوبة', 'Difficulty'), `<select class="select" name="diff" data-change="tm-ed-live">${Object.keys(DIFF).map(d => opt(d, diffLabel(d), e.diff === d)).join('')}</select>`)}
        ${fld(tt('الوحدة', 'Unit'), `<select class="select" name="unit" data-change="tm-ed-live">${Object.keys(App.state.units).map(u => opt(u, esc(unitName(u)), e.unit === u)).join('')}</select>`)}
        ${fld(tt('صورة للسؤال (اختياري)', 'Question image (optional)'), `<div class="chips">${imgBtn('', tt('بدون', 'None'), 'x')}${imgBtn('upload', tt('رفع صورة', 'Upload'), 'upload')}${imgBtn('curve', tt('رسم منحنى', 'Curve graph'), 'chart')}${imgBtn('planes', tt('شكل مستويات', 'Planes figure'), 'layers')}</div>`)}
      </div>
      <input type="hidden" name="type" value="${e.type}"><input type="hidden" name="image" value="${e.image}">
    </form>`;
  };
  const edSync = () => {
    if (!ED || typeof document === 'undefined') return;
    const f = document.getElementById('tm-ed-form'); if (!f || typeof FormData === 'undefined') return;
    const fd = new FormData(f); const g = (k, d) => fd.has(k) ? fd.get(k) : d;
    ED.text = g('text', ED.text); ED.marks = g('marks', ED.marks); ED.diff = g('diff', ED.diff); ED.unit = g('unit', ED.unit); ED.answer = g('answer', ED.answer); ED.rubric = g('rubric', ED.rubric);
    if (ED.type === 'mcq') { ED.options = [0, 1, 2, 3].map(i => g('opt' + i, ED.options[i])); if (fd.has('correct')) ED.correct = +fd.get('correct'); }
    if (ED.type === 'tf' && fd.has('correct')) ED.correct = fd.get('correct') === 'true';
  };
  const edRedraw = () => setHTML('tm-ed-wrap', edHtml());
  App.change('tm-ed-live', (el) => {
    edSync(); setHTML('tm-ed-prev', edPreview());
    if (el && el.type === 'radio' && ED && ED.type === 'tf') edRedraw();
  });
  App.action('tm-ed-type', (el) => {
    if (!ED) return; edSync(); const k = el.dataset.key; ED.type = k;
    if (k === 'tf' && typeof ED.correct !== 'boolean') ED.correct = true;
    if (k === 'mcq' && typeof ED.correct !== 'number') ED.correct = 0;
    edRedraw();
  });
  App.action('tm-ed-img', (el) => {
    if (!ED) return; edSync(); ED.image = el.dataset.key;
    if (ED.image === 'upload') UI.toast(tt('تم رفع الصورة (محاكاة)', 'Image uploaded (simulated)'), 'success');
    edRedraw();
  });
  App.action('tm-ins', (el) => {
    const f = (lastMath && document.body && document.body.contains(lastMath)) ? lastMath : document.getElementById(el.dataset.target);
    if (!f) return;
    let ins = el.dataset.ins;
    const s = f.selectionStart != null ? f.selectionStart : f.value.length; const e2 = f.selectionEnd != null ? f.selectionEnd : s;
    const before = f.value.slice(0, s);
    if (((before.match(/\$/g) || []).length % 2) === 1) ins = ins.replace(/^\$|\$$/g, ''); // already inside $…$
    f.value = before + ins + f.value.slice(e2);
    const pos = s + ins.length; f.focus(); try { f.setSelectionRange(pos, pos); } catch (x) { /* ignore */ }
    f.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const nextQid = () => 'q' + (maxNum(App.state.qb.map(q => q.id)) + 1);
  const openEdModal = () => {
    const used = ED.qId ? App.state.exams.filter(e => e.qIds.includes(ED.qId)).length : 0;
    UI.modal({
      title: ED.qId ? tt('تعديل سؤال', 'Edit question') : tt('سؤال جديد', 'New question'), size: 'lg',
      body: `${used > 1 ? `<div class="mb-16">${UI.alert('info', tt(`السؤال ده مستخدم في ${used} امتحانات`, `This question is used in ${used} exams`), `<span class="small">${tt('التعديل هيظهر في كل الامتحانات اللي فيها السؤال.', 'Changes apply to every exam that uses it.')}</span>`)}</div>` : ''}${ED.qId ? `<div class="small muted mb-12">${tt('بتعدّل نسخة اللغة الحالية من النص.', 'You are editing the current-language version of the text.')}</div>` : ''}<div id="tm-ed-wrap">${edHtml()}</div>`,
      foot: `<button class="btn btn-ghost" data-action="tm-ed-cancel">${t('common.cancel')}</button><button class="btn btn-primary" type="submit" form="tm-ed-form">${I('check')}${tt('حفظ السؤال', 'Save question')}</button>`,
    });
  };
  App.action('tm-ed-cancel', () => { ED = null; UI.closeModal(); App.rerender(); });
  App.submit('tm-q-save', (d) => {
    if (!ED) ED = edFrom(null, { mode: 'bank' });
    const type = d.type || ED.type; const text = String(d.text || '').trim();
    const opts = [0, 1, 2, 3].map(i => String(d['opt' + i] ?? '').trim());
    let ok = true; invalid('tm-f-text', false); invalid('tm-f-ans', false);
    if (!text) { invalid('tm-f-text'); ok = false; }
    if (type === 'mcq') { const c = parseInt(d.correct, 10); if (opts.filter(Boolean).length < 2 || isNaN(c) || !opts[c]) { invalid('tm-f-ans'); ok = false; } }
    if (type === 'tf' && d.correct !== 'true' && d.correct !== 'false') { invalid('tm-f-ans'); ok = false; }
    if (type === 'short' && !String(d.answer || '').trim()) { invalid('tm-f-ans'); ok = false; }
    if (!ok) { UI.toast(tt('راجع الحقول المعلّمة بالأحمر', 'Please check the highlighted fields'), 'error'); return; }
    const marks = Math.max(0.5, parseFloat(d.marks) || 1);
    let q = ED.qId ? DB.q(ED.qId) : null; const isNew = !q;
    if (!q) { q = { id: nextQid(), unit: d.unit || 'u1', type, diff: d.diff || 'medium', marks, text: B(text, text) }; App.state.qb.push(q); }
    else q.text = (q.text && typeof q.text === 'object') ? Object.assign({}, q.text, { [App.lang]: text }) : B(text, text);
    q.type = type; q.marks = marks; q.diff = d.diff || q.diff; q.unit = d.unit || q.unit;
    if (type === 'mcq') {
      const list = []; let corr = 0; const prevOpts = q.options || [];
      opts.forEach((o, i) => { if (!o) return; if (i === parseInt(d.correct, 10)) corr = list.length; const prev = prevOpts[i]; list.push(prev && typeof prev === 'object' ? Object.assign({}, prev, { [App.lang]: o }) : o); });
      q.options = list; q.correct = corr; delete q.answer; delete q.rubric;
    } else if (type === 'tf') { q.correct = d.correct === 'true'; delete q.options; delete q.answer; delete q.rubric; }
    else if (type === 'short') { q.answer = String(d.answer).trim(); delete q.options; delete q.correct; delete q.rubric; }
    else { q.rubric = String(d.rubric || ''); delete q.options; delete q.correct; delete q.answer; }
    if (d.image) q.image = d.image; else delete q.image;
    if (isNew && ED.examId) { const ex = DB.exam(ED.examId); if (ex && !ex.qIds.includes(q.id)) ex.qIds.push(q.id); }
    const inExam = !!ED.examId;
    ED = null; App.save(); UI.closeModal(); App.rerender();
    UI.toast(isNew ? (inExam ? tt('اتضاف السؤال للامتحان وبنك الأسئلة', 'Question added to the exam and the bank') : tt('اتضاف السؤال لبنك الأسئلة', 'Question added to the bank')) : tt('تم حفظ التعديلات', 'Changes saved'), 'success');
  });

  // =================================================================== EXAMS LIST
  const groupNames = (ids) => (ids || []).map(g => { const x = DB.group(g); return x ? esc(L(x.name)) : g; }).join('، ');
  const modeChip = (m) => m === 'paper' ? `<span class="tag">${I('file-text').replace('<svg', '<svg style="width:12px;height:12px;vertical-align:-2px"')} ${tt('ورقي', 'Paper')}</span>` : `<span class="tag">${I('laptop').replace('<svg', '<svg style="width:12px;height:12px;vertical-align:-2px"')} ${tt('أونلاين', 'Online')}</span>`;
  const examNotFound = () => ({ html: `<div class="card">${UI.empty({ icon: 'clipboard', title: tt('الامتحان مش موجود', 'Exam not found'), text: tt('ممكن يكون اتحذف. ارجع لقائمة الامتحانات.', 'It may have been deleted. Go back to the exams list.'), action: `<a class="btn btn-primary" href="#/t/exams">${tt('كل الامتحانات', 'All exams')}</a>` })}</div>`, title: tt('غير موجود', 'Not found') });
  const newExam = (o) => Object.assign({ id: 'e' + (maxNum(App.state.exams.map(e => e.id)) + 1), courseId: 'co1', groupIds: [], title: B('امتحان جديد', 'New exam'), qIds: [], duration: 30, attempts: 1, passPct: 50, shuffle: true, showResult: 'instant', opens: null, closes: null, status: 'draft', mode: 'online', created: App.state.today }, o || {});

  R('/t/exams', (ctx) => {
    const tab = ctx.query.tab || 'exams';
    const exams = App.state.exams; const needs = App.state.results.filter(r => r.status === 'needsGrading');
    const head = UI.pageHead({
      title: tt('الامتحانات والواجبات', 'Exams & assignments'), sub: tt('ابنِ امتحانات أونلاين أو ورقية، صحّح، وتابع الواجبات.', 'Build online or paper exams, grade them, and track homework.'),
      actions: `<a class="btn btn-outline" href="#/t/questions">${I('sigma')}${tt('بنك الأسئلة', 'Question bank')}</a>${tab === 'assignments' ? `<button class="btn btn-primary" data-action="tm-asg-new">${I('plus')}${tt('واجب جديد', 'New assignment')}</button>` : `<button class="btn btn-primary" data-action="tm-exam-new">${I('plus')}${tt('امتحان جديد', 'New exam')}</button>`}`,
    });
    const tabs = UI.tabs([{ key: 'exams', label: tt('الامتحانات', 'Exams'), count: exams.length, icon: 'clipboard' }, { key: 'assignments', label: tt('الواجبات', 'Assignments'), count: App.state.assignments.length, icon: 'edit' }, { key: 'paper-grades', label: tt('درجات الامتحانات الورقية', 'Paper exam grades'), icon: 'file-text' }], tab);
    let body = '';
    if (tab === 'assignments') body = assignmentsTab();
    else if (tab === 'paper-grades') body = paperTab(ctx);
    else {
      const st = ctx.query.st || '';
      const list = exams.filter(e => !st || e.status === st);
      const stats = `<div class="tm-stats">
        ${statBox({ label: tt('كل الامتحانات', 'All exams'), value: exams.length, icon: 'clipboard', sub: tt(`${exams.filter(e => e.status === 'draft').length} مسودة`, `${exams.filter(e => e.status === 'draft').length} drafts`) })}
        ${statBox({ label: tt('متاحة الآن', 'Open now'), value: exams.filter(e => e.status === 'open').length, icon: 'play-circle', tone: 'success', sub: tt(`${exams.filter(e => e.status === 'scheduled').length} مجدولة`, `${exams.filter(e => e.status === 'scheduled').length} scheduled`) })}
        ${statBox({ label: tt('تحتاج تصحيح', 'Needs grading'), value: needs.length, icon: 'edit', tone: needs.length ? 'warning' : 'success', sub: needs.length ? tt('إجابات مقالية', 'Essay answers') : tt('كله متصحح', 'All graded'), href: needs.length ? `#/t/exams/${needs[0].examId}/results` : null })}
        ${statBox({ label: tt('متوسط الدرجات', 'Average score'), value: App.pct(DB.avgScorePct()), icon: 'chart', tone: 'teal', sub: tt('كل الامتحانات المصححة', 'Across graded exams') })}
      </div>`;
      const chips = `<div class="chips">${[['', tt('الكل', 'All')], ['draft', UI.statusLabel('draft')], ['scheduled', UI.statusLabel('scheduled')], ['open', UI.statusLabel('open')], ['closed', UI.statusLabel('closed')]].map(([k, l]) => `<button class="chip ${st === k ? 'active' : ''}" data-action="tm-qa" data-k="st" data-v="${k}">${l}</button>`).join('')}</div>`;
      const table = UI.table({
        rows: list,
        empty: UI.empty({ icon: 'clipboard', title: tt('مفيش امتحانات هنا', 'No exams here'), text: tt('غيّر الفلتر أو ابدأ امتحان جديد.', 'Change the filter or create a new exam.'), action: `<button class="btn btn-primary" data-action="tm-exam-new">${I('plus')}${tt('امتحان جديد', 'New exam')}</button>` }),
        cols: [
          { label: tt('الامتحان', 'Exam'), main: true, render: e => `<div><a href="#/t/exams/${e.id}/builder"><b>${esc(L(e.title))}</b></a><div class="row gap-6 mt-4">${modeChip(e.mode)}</div></div>` },
          { label: tt('الكورس / المجموعات', 'Course / groups'), render: e => `<div class="small"><div>${cTitle(e.courseId)}</div><div class="muted">${groupNames(e.groupIds) || tt('كل طلاب الكورس', 'All course students')}</div></div>` },
          { label: tt('الأسئلة', 'Questions'), cls: 'num', render: e => e.qIds.length },
          { label: tt('الدرجة', 'Total'), cls: 'num', render: e => DB.examTotal(e) },
          { label: tt('المدة', 'Duration'), render: e => `${e.duration} ${tt('د', 'min')}` },
          { label: tt('يفتح / يقفل', 'Opens / closes'), render: e => e.opens ? `<div class="small"><div>${App.datetime(e.opens)}</div><div class="muted">${App.datetime(e.closes)}</div></div>` : '<span class="muted">—</span>' },
          { label: tt('سلّموا', 'Submitted'), render: e => { const r = DB.examResults(e.id); const n = r.filter(x => x.status === 'needsGrading').length; return `<span class="num">${r.length}</span>${n ? ` <span class="badge b-warning no-dot" data-tip="${tt('تحتاج تصحيح', 'Needs grading')}">${n}</span>` : ''}`; } },
          { label: t('common.status'), render: e => UI.badge(e.status) },
          {
            label: t('common.actions'), render: e => `<div class="btn-group"><a class="btn btn-sm btn-soft" href="#/t/exams/${e.id}/builder">${I('edit')}${tt('المحرر', 'Builder')}</a><a class="btn btn-sm btn-outline" href="#/t/exams/${e.id}/results">${I('chart')}${tt('النتائج', 'Results')}</a><button class="btn btn-sm btn-ghost btn-icon" data-action="tm-exam-dup" data-id="${e.id}" data-tip="${tt('نسخ', 'Duplicate')}" aria-label="duplicate">${I('copy')}</button>${e.status === 'draft' ? `<button class="btn btn-sm btn-ghost btn-icon" style="color:var(--danger)" data-action="tm-exam-del" data-id="${e.id}" data-tip="${tt('حذف المسودة', 'Delete draft')}" aria-label="delete">${I('trash')}</button>` : ''}</div>`,
          },
        ],
      });
      body = `${stats}${needs.length ? `<div class="mb-16">${UI.alert('warning', tt(`${needs.length} إجابات مقالية مستنية تصحيحك`, `${needs.length} essay answers are waiting for your grading`), `<span class="small">${tt('الطلاب مش هيشوفوا الدرجة النهائية غير بعد التصحيح.', 'Students only see their final score after grading.')}</span>`, `<a class="btn btn-sm btn-primary" href="#/t/exams/${needs[0].examId}/results">${tt('صحّح الآن', 'Grade now')}</a>`)}</div>` : ''}<div class="card"><div class="toolbar">${chips}</div>${table}</div>`;
    }
    return { title: tt('الامتحانات', 'Exams'), html: head + tabs + body };
  }, 'exams');

  App.action('tm-exam-new', () => {
    const e = newExam(); App.state.exams.unshift(e); App.save();
    UI.toast(tt('اتعملت مسودة امتحان جديدة', 'New draft exam created'), 'success'); App.go('#/t/exams/' + e.id + '/builder');
  });
  App.action('tm-exam-dup', (el) => {
    const src = DB.exam(el.dataset.id); if (!src) return;
    const e = newExam(Object.assign(clone(src), { id: undefined, status: 'draft', opens: null, closes: null, lbName: undefined }));
    e.id = 'e' + (maxNum(App.state.exams.map(x => x.id)) + 1);
    e.title = B((src.title.ar || '') + ' (نسخة)', (src.title.en || '') + ' (copy)');
    App.state.exams.unshift(e); App.save(); App.rerender();
    UI.toast(tt('اتعملت نسخة كمسودة — النتائج مش بتتنسخ', 'Duplicated as a draft — results are not copied'), 'success');
  });
  App.action('tm-exam-del', (el) => {
    const e = DB.exam(el.dataset.id); if (!e) return;
    if (e.status !== 'draft') { UI.toast(tt('مينفعش تحذف امتحان منشور', 'Published exams cannot be deleted'), 'error'); return; }
    UI.confirm({ title: tt('حذف المسودة؟', 'Delete draft?'), body: tt(`هيتم حذف «${esc(L(e.title))}». الأسئلة هتفضل في بنك الأسئلة.`, `“${esc(L(e.title))}” will be deleted. Its questions stay in the question bank.`), ok: t('common.delete'), danger: true, onOk: () => { App.state.exams = App.state.exams.filter(x => x.id !== e.id); App.save(); App.rerender(); UI.toast(tt('تم حذف المسودة', 'Draft deleted'), 'success'); } });
  });

  // ---------------------------------------------------------------- assignments
  const subsOf = (aid) => App.state.submissions.filter(x => x.assignmentId === aid);
  const assignmentsTab = () => {
    const list = App.state.assignments;
    if (!list.length) return `<div class="card">${UI.empty({ icon: 'edit', title: tt('مفيش واجبات لسه', 'No assignments yet'), text: tt('أنشئ واجب واربطه بكورس.', 'Create an assignment and link it to a course.'), action: `<button class="btn btn-primary" data-action="tm-asg-new">${I('plus')}${tt('واجب جديد', 'New assignment')}</button>` })}</div>`;
    return `<div class="grid-2">${list.map(a => {
      const subs = subsOf(a.id); const enrolled = DB.courseStudents(a.courseId).filter(s => s.status === 'active').length;
      const graded = subs.filter(x => x.status === 'graded'); const toGrade = subs.length - graded.length;
      const avg = graded.length ? sum(graded, x => x.grade || 0) / graded.length : null;
      const open = a.due >= App.state.today;
      return `<div class="card"><div class="card-body col gap-12">
        <div class="row between top"><div><h3>${esc(L(a.title))}</h3><div class="muted small">${cTitle(a.courseId)}</div></div>${open ? UI.badge('open') : UI.badge('closed')}</div>
        <p class="muted small mb-0">${esc(L(a.desc))}</p>
        <div class="row wrap gap-6"><span class="tag">${I('clock').replace('<svg', '<svg style="width:12px;height:12px;vertical-align:-2px"')} ${tt('التسليم', 'Due')} ${App.datetime(a.due)}</span><span class="tag">${a.type === 'upload' ? tt('رفع صورة/ملف', 'Photo / file upload') : tt('إجابة مكتوبة', 'Written answer')}</span>${marksTag(a.marks)}</div>
        <div><div class="row between small mb-8"><span>${tt('سلّموا', 'Submitted')} <b class="num">${subs.length}</b> / ${enrolled}</span><span class="muted">${tt('متصحح', 'Graded')} ${graded.length}${avg != null ? ` · ${tt('المتوسط', 'avg')} ${avg.toFixed(1)}/${a.marks}` : ''}</span></div>${UI.progress(enrolled ? subs.length / enrolled * 100 : 0, 'teal')}</div>
      </div><div class="card-foot row between wrap gap-6"><span class="small ${toGrade ? '' : 'muted'}">${toGrade ? `<span class="badge b-warning">${tt(`${toGrade} محتاجين تصحيح`, `${toGrade} to grade`)}</span>` : tt('كل التسليمات متصححة', 'All submissions graded')}</span><div class="btn-group"><button class="btn btn-sm btn-outline" data-action="tm-asg-remind" data-id="${a.id}">${I('whatsapp')}${tt('تذكير اللي ما سلّموش', 'Remind non-submitters')}</button><button class="btn btn-sm btn-primary" data-action="tm-asg-grade" data-id="${a.id}">${I('check-square')}${tt('التصحيح', 'Grade')}</button></div></div></div>`;
    }).join('')}</div>`;
  };
  const asgModal = (id) => {
    const a = DB.assignment(id); if (!a) return;
    const subs = subsOf(id).slice().sort((x, y) => (x.status === 'graded') - (y.status === 'graded') || y.at.localeCompare(x.at));
    const subIds = new Set(subs.map(x => x.studentId));
    const missing = DB.courseStudents(a.courseId).filter(s => s.status === 'active' && !subIds.has(s.id));
    const rows = subs.map(x => {
      const late = x.at > a.due;
      return `<div class="tm-q" style="flex-wrap:wrap">
        <div class="grow" style="min-width:200px">${stuCell(x.studentId, `${App.datetime(x.at)}${late ? ` · <span style="color:var(--warning)">${tt('متأخر', 'late')}</span>` : ''}`)}
          ${a.type === 'upload' ? `<button class="chip mt-8" data-action="tm-asg-file" data-s="${x.studentId}" data-a="${a.id}">${I('paperclip')}solution_${x.studentId}.jpg</button>` : `<div class="small muted mt-8" style="max-width:420px">“${tt('التفاضل بيستخدم في حساب السرعة اللحظية للعربية من عداد السرعة…', 'Calculus is used to compute a car’s instantaneous speed from the speedometer…')}”</div>`}</div>
        <div class="row gap-6 wrap" style="align-items:flex-end">
          <div class="field mb-0" style="width:90px" id="tm-gf-${x.studentId}"><label class="small">${tt('الدرجة', 'Grade')} /${a.marks}</label><input class="input" type="number" min="0" max="${a.marks}" step="0.5" id="tm-g-${x.studentId}" value="${x.grade ?? ''}"></div>
          <div class="field mb-0" style="width:220px;max-width:100%"><label class="small">${tt('ملاحظة للطالب', 'Feedback')}</label><input class="input" id="tm-fb-${x.studentId}" value="${esc(L(x.feedback) || '')}" placeholder="${tt('مثال: حل ممتاز 👏', 'e.g. Excellent work 👏')}"></div>
          <div class="col gap-4" style="align-items:flex-end">${UI.badge(x.status)}<button class="btn btn-sm ${x.status === 'graded' ? 'btn-outline' : 'btn-primary'}" data-action="tm-asg-save" data-a="${a.id}" data-s="${x.studentId}">${x.status === 'graded' ? tt('تحديث', 'Update') : tt('حفظ الدرجة', 'Save grade')}</button></div>
        </div></div>`;
    }).join('');
    UI.modal({
      title: `${tt('تصحيح', 'Grade')}: ${esc(L(a.title))}`, size: 'xl',
      body: `<div class="row wrap gap-6 mb-16"><span class="badge b-info no-dot">${tt('سلّموا', 'Submitted')} ${subs.length}</span><span class="badge b-success no-dot">${tt('متصحح', 'Graded')} ${subs.filter(x => x.status === 'graded').length}</span><span class="badge b-neutral no-dot">${tt('ما سلّموش', 'Not submitted')} ${missing.length}</span></div>
        ${rows || UI.empty({ icon: 'edit', title: tt('مفيش تسليمات لسه', 'No submissions yet'), text: tt('أول ما الطلاب يسلّموا هتظهر هنا.', 'Submissions appear here as students hand in.') })}
        ${missing.length ? `<div class="section-title"><h2>${tt('لم يسلّموا', 'Not submitted')}</h2><button class="btn btn-sm btn-wa" data-action="tm-asg-remind" data-id="${a.id}">${I('whatsapp')}${tt('ابعت تذكير', 'Send reminder')}</button></div><div class="chips">${missing.slice(0, 24).map(s => `<span class="tag">${esc(L(s.name))}</span>`).join('')}${missing.length > 24 ? `<span class="tag">+${missing.length - 24}</span>` : ''}</div>` : ''}`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button>`,
    });
  };
  App.action('tm-asg-grade', (el) => asgModal(el.dataset.id));
  App.action('tm-asg-file', (el) => UI.modal({ title: `solution_${el.dataset.s}.jpg`, size: 'lg', body: handPhoto(DB.student(el.dataset.s), { id: 'asg' }), foot: `<button class="btn btn-outline" data-action="tm-simulated" data-msg="${tt('تم التنزيل (محاكاة)', 'Downloaded (simulated)')}">${I('download')}${tt('تنزيل', 'Download')}</button><button class="btn btn-primary" data-action="tm-asg-grade" data-id="${el.dataset.a}">${tt('رجوع للتصحيح', 'Back to grading')}</button>` }));
  App.action('tm-asg-save', (el) => {
    const a = DB.assignment(el.dataset.a); const x = subsOf(el.dataset.a).find(s => s.studentId === el.dataset.s); if (!a || !x) return;
    const raw = val('tm-g-' + x.studentId); const g = parseFloat(raw);
    if (raw === '' || isNaN(g) || g < 0 || g > a.marks) { invalid('tm-gf-' + x.studentId); UI.toast(tt(`الدرجة لازم تكون من 0 لـ ${a.marks}`, `Grade must be between 0 and ${a.marks}`), 'error'); return; }
    x.grade = g; const fb = val('tm-fb-' + x.studentId).trim(); x.feedback = fb ? B(fb, fb) : null; x.status = 'graded';
    App.save(); asgModal(a.id); App.rerender();
    UI.toast(tt(`اتحفظت درجة ${sName(x.studentId)}: ${g}/${a.marks}`, `Saved ${sName(x.studentId)}’s grade: ${g}/${a.marks}`), 'success');
  });
  App.action('tm-asg-remind', (el) => {
    const a = DB.assignment(el.dataset.id); if (!a) return;
    const subIds = new Set(subsOf(a.id).map(x => x.studentId));
    const missing = DB.courseStudents(a.courseId).filter(s => s.status === 'active' && !subIds.has(s.id));
    if (!missing.length) { UI.toast(tt('كل الطلاب سلّموا 👏', 'Everyone has submitted 👏'), 'info'); return; }
    busy(el, () => { UI.toast(tt(`اتبعت تذكير واتساب لـ ${missing.length} طالب`, `WhatsApp reminder sent to ${missing.length} students`), 'success'); }, 900, tt('بيتبعت…', 'Sending…'));
  });
  App.action('tm-asg-new', () => UI.modal({
    title: tt('واجب جديد', 'New assignment'),
    body: `<form data-submit="tm-asg-create" id="tm-asg-form" novalidate>
      ${fld(tt('عنوان الواجب', 'Title'), `<input class="input" name="title" placeholder="${tt('مثال: واجب التكامل 2', 'e.g. Integration homework 2')}">`, '', '', 'tm-af-title', tt('العنوان مطلوب', 'Title is required'))}
      <div class="form-grid">${fld(tt('الكورس', 'Course'), `<select class="select" name="courseId">${DB.courses().filter(c => c.status !== 'archived').map(c => opt(c.id, esc(L(c.title)), c.id === 'co1')).join('')}</select>`)}
      ${fld(tt('موعد التسليم', 'Due'), `<input class="input" type="datetime-local" name="due" value="2026-12-19T23:59">`, '', '', 'tm-af-due', tt('اختار موعد في المستقبل', 'Pick a future date'))}
      ${fld(tt('الدرجة', 'Marks'), `<input class="input" type="number" name="marks" value="10" min="1">`)}
      ${fld(tt('طريقة التسليم', 'Submission type'), `<select class="select" name="type">${opt('upload', tt('رفع صورة/ملف', 'Photo / file upload'), true)}${opt('text', tt('إجابة مكتوبة', 'Written answer'))}</select>`)}</div>
      ${fld(tt('الوصف', 'Description'), `<textarea class="textarea" name="desc" rows="3"></textarea>`)}
    </form>`,
    foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" type="submit" form="tm-asg-form">${tt('نشر الواجب', 'Publish assignment')}</button>`,
  }));
  App.submit('tm-asg-create', (d) => {
    const title = String(d.title || '').trim(); let ok = true;
    if (!title) { invalid('tm-af-title'); ok = false; }
    if (!d.due || d.due <= App.state.today) { invalid('tm-af-due'); ok = false; }
    if (!ok) return;
    const a = { id: 'as' + (maxNum(App.state.assignments.map(x => x.id)) + 1), courseId: d.courseId || 'co1', title: B(title, title), desc: B(d.desc || '', d.desc || ''), due: d.due, marks: Math.max(1, parseInt(d.marks, 10) || 10), type: d.type || 'upload' };
    App.state.assignments.unshift(a); App.save(); UI.closeModal(); App.rerender();
    UI.toast(tt('اتنشر الواجب واتبعت إشعار للطلاب', 'Assignment published and students notified'), 'success');
  });

  // ---------------------------------------------------------------- paper grades
  const paperTab = (ctx) => {
    const paper = App.state.exams.filter(e => e.mode === 'paper');
    const pe = DB.exam(ctx.query.pe) || paper[0];
    if (!pe) return `<div class="card">${UI.empty({ icon: 'file-text', title: tt('مفيش امتحانات ورقية', 'No paper exams'), text: tt('اعمل امتحان واختار نوعه «ورقي» من إعدادات المحرر.', 'Create an exam and set its mode to “paper” in the builder settings.') })}</div>`;
    const total = DB.examTotal(pe);
    const gids = pe.groupIds.length ? pe.groupIds : ['g1'];
    const studs = []; gids.forEach(g => DB.groupStudents(g).forEach(s => { if (!studs.includes(s)) studs.push(s); }));
    const resOf = (sid) => App.state.results.find(r => r.examId === pe.id && r.studentId === sid);
    const entered = studs.filter(s => resOf(s.id)).length;
    const g0 = DB.group(gids[0]);
    const rows = studs.map(s => {
      const r = resOf(s.id); const p = r ? r.score / total * 100 : null;
      return `<tr data-search="${srch(s.name, s.phone)}"><td class="cell-main" data-label="${tt('الطالب', 'Student')}">${stuCell(s.id, `<span class="mono">${s.card}</span>`)}</td>
        <td data-label="${tt('الدرجة', 'Score')}"><div class="row gap-6"><input class="input num" style="width:96px" type="number" min="0" max="${total}" step="0.5" name="sc_${s.id}" value="${r ? r.score : ''}" placeholder="—" data-change="tm-paper-live" data-sid="${s.id}" data-total="${total}"><span class="muted">/ ${total}</span></div></td>
        <td data-label="%" id="tm-pp-${s.id}" style="font-weight:700;color:${p == null ? 'var(--muted)' : pctTone(p)}">${p == null ? '—' : App.pct(p)}</td>
        <td data-label="${t('common.status')}">${r ? UI.badge(r.score / total * 100 >= pe.passPct ? 'pass' : 'fail') : `<span class="badge b-neutral no-dot">${tt('لم تُدخل', 'Not entered')}</span>`}</td></tr>`;
    }).join('');
    return `<div class="card mb-16"><div class="card-body row wrap between gap-16">
        <div class="col gap-4"><div class="row gap-6 wrap"><select class="select" style="width:auto" data-change="tm-qf" data-k="pe">${paper.map(e => opt(e.id, esc(L(e.title)), e.id === pe.id)).join('')}</select>${UI.badge(pe.status)}</div>
        <div class="muted small">${App.datetime(pe.opens)} · ${g0 ? esc(L(g0.name)) : ''} · ${g0 ? UI.placeChip(g0.place) : ''} · ${tt('الدرجة الكلية', 'Total')} ${total} · ${tt('النجاح', 'Pass')} ${pe.passPct}%</div></div>
        <div class="row gap-16"><div><div class="muted small">${tt('اتدخلت', 'Entered')}</div><div class="tm-big">${entered}<span class="muted" style="font-size:16px">/${studs.length}</span></div></div><div style="width:160px">${UI.progressLine(studs.length ? entered / studs.length * 100 : 0, 'teal')}</div></div>
      </div></div>
      <form class="card" data-submit="tm-paper-save" data-id="${pe.id}">
        <div class="toolbar"><div class="search">${I('search')}<input class="input" placeholder="${tt('ابحث باسم الطالب…', 'Search student…')}" data-change="tm-live" data-scope="#tm-paper-body tr"></div><span class="muted small">${tt('سيب الخانة فاضية لو الطالب غاب.', 'Leave empty if the student was absent.')}</span></div>
        <div class="table-wrap"><table class="table responsive"><thead><tr><th>${tt('الطالب', 'Student')}</th><th>${tt('الدرجة', 'Score')}</th><th>%</th><th>${t('common.status')}</th></tr></thead><tbody id="tm-paper-body">${rows}</tbody></table></div>
        <div class="card-foot row between wrap gap-6"><a class="btn btn-ghost" href="#/t/exams/${pe.id}/results">${I('chart')}${tt('عرض النتائج والترتيب', 'View results & ranking')}</a><button class="btn btn-primary" type="submit">${I('check')}${tt('حفظ الدرجات', 'Save grades')}</button></div>
      </form>`;
  };
  App.change('tm-paper-live', (el) => {
    const tot = +el.dataset.total; const v = parseFloat(el.value); const cell = document.getElementById('tm-pp-' + el.dataset.sid); if (!cell) return;
    if (el.value === '' || isNaN(v)) { cell.textContent = '—'; cell.style.color = 'var(--muted)'; return; }
    if (v < 0 || v > tot) { cell.textContent = tt('غير صالحة', 'Invalid'); cell.style.color = 'var(--danger)'; return; }
    const p = v / tot * 100; cell.textContent = App.pct(p); cell.style.color = pctTone(p);
  });
  App.submit('tm-paper-save', (d, form) => {
    const e = DB.exam((form && form.dataset && form.dataset.id) || 'e4'); if (!e) return;
    const total = DB.examTotal(e); const bad = []; let n = 0;
    Object.keys(d).filter(k => k.startsWith('sc_')).forEach(k => {
      const sid = k.slice(3); const raw = String(d[k]).trim(); if (raw === '') return;
      const v = parseFloat(raw); if (isNaN(v) || v < 0 || v > total) { bad.push(sName(sid)); return; }
      let r = App.state.results.find(x => x.examId === e.id && x.studentId === sid);
      if (!r) { r = { id: 'res-' + e.id + '-' + sid, examId: e.id, studentId: sid, total, submitted: e.closes || e.opens || NOW(), durationUsed: e.duration, attempt: 1 }; App.state.results.push(r); }
      r.score = v; r.total = total; r.status = 'graded'; n++;
    });
    if (bad.length) { UI.toast(tt(`درجات غير صالحة (لازم من 0 لـ ${total}): ${bad.join('، ')}`, `Invalid scores (must be 0–${total}): ${bad.join(', ')}`), 'error'); return; }
    App.save(); App.rerender(); UI.toast(tt(`تم حفظ ${n} درجة`, `${n} grades saved`), 'success');
  });

  // =================================================================== EXAM BUILDER
  const nowIso = () => App.state.today + 'T12:00';
  R('/t/exams/:id/builder', (ctx) => {
    const e = DB.exam(ctx.params.id); if (!e) return examNotFound();
    const qs = e.qIds.map(id => DB.q(id)).filter(Boolean); const total = DB.examTotal(e);
    const editing = ED && ED.examId === e.id && ED.mode === 'inline';
    const head = UI.pageHead({
      crumbs: [{ label: tt('الامتحانات', 'Exams'), href: '#/t/exams' }, { label: esc(L(e.title)) }],
      title: `<span id="tm-b-title">${esc(L(e.title))}</span> ${UI.badge(e.status)}`,
      sub: `${modeChip(e.mode)} · ${cTitle(e.courseId)} · ${qs.length} ${tt('سؤال', 'questions')} · ${total} ${tt('درجة', 'marks')}`,
      actions: `<button class="btn btn-outline" data-action="tm-b-preview" data-id="${e.id}">${I('eye')}${tt('معاينة', 'Preview')}</button>${e.id === 'e2' ? `<a class="btn btn-ghost" href="#/s/exam/e2">${I('external')}${tt('تجربة كطالب', 'Try as student')}</a>` : ''}${e.status !== 'draft' ? `<a class="btn btn-ghost" href="#/t/exams/${e.id}/results">${I('chart')}${tt('النتائج', 'Results')}</a>` : ''}<button class="btn btn-primary" data-action="tm-b-publish" data-id="${e.id}">${I('send')}${e.status === 'draft' ? tt('نشر الامتحان', 'Publish exam') : tt('تحديث النشر', 'Update publishing')}</button>`,
    });
    const qList = qs.length ? qs.map((q, i) => `<div class="tm-q"><span class="tm-q-num">${i + 1}</span><div class="grow" style="min-width:0"><div class="row wrap gap-6 mb-8">${typeBadge(q.type)}${diffBadge(q.diff)}<span class="tag">${esc(unitName(q.unit))}</span>${marksTag(q.marks)}</div>${qBody(q)}</div>
        <div class="tm-q-tools"><button class="btn btn-ghost btn-icon btn-sm" data-action="tm-b-move" data-id="${e.id}" data-i="${i}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="up" data-tip="${tt('لفوق', 'Move up')}">${I('chevron-up')}</button><button class="btn btn-ghost btn-icon btn-sm" data-action="tm-b-move" data-id="${e.id}" data-i="${i}" data-d="1" ${i === qs.length - 1 ? 'disabled' : ''} aria-label="down" data-tip="${tt('لتحت', 'Move down')}">${I('chevron-down')}</button><button class="btn btn-ghost btn-icon btn-sm" data-action="tm-b-editq" data-id="${e.id}" data-q="${q.id}" aria-label="edit" data-tip="${t('common.edit')}">${I('edit')}</button><button class="btn btn-ghost btn-icon btn-sm" style="color:var(--danger)" data-action="tm-b-delq" data-id="${e.id}" data-i="${i}" aria-label="remove" data-tip="${tt('إزالة من الامتحان', 'Remove from exam')}">${I('trash')}</button></div></div>`).join('')
      : UI.empty({ icon: 'clipboard', title: tt('الامتحان لسه فاضي', 'No questions yet'), text: tt('أضف سؤال جديد بمحرر المعادلات أو اختار من بنك الأسئلة.', 'Add a new question with the equation editor or pick from the question bank.') });
    const addRow = editing ? '' : `<div class="row wrap gap-6 mt-12"><button class="btn btn-soft" data-action="tm-b-addq" data-id="${e.id}">${I('plus')}${tt('سؤال جديد', 'New question')}</button><button class="btn btn-outline" data-action="tm-bank-open" data-id="${e.id}">${I('sigma')}${tt('إضافة من بنك الأسئلة', 'Add from question bank')}</button></div>`;
    const editor = editing ? `<div class="card mt-16" style="border-color:var(--primary);box-shadow:0 0 0 3px var(--primary-50)"><div class="card-head"><h3>${I('plus').replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-3px"')} ${tt('سؤال جديد', 'New question')} — ${tt('رقم', 'no.')} ${qs.length + 1}</h3></div><div class="card-body" id="tm-ed-wrap">${edHtml()}</div><div class="card-foot row end gap-6"><button class="btn btn-ghost" data-action="tm-ed-cancel">${t('common.cancel')}</button><button class="btn btn-primary" type="submit" form="tm-ed-form">${I('check')}${tt('إضافة للامتحان', 'Add to exam')}</button></div></div>` : '';
    const courseGroups = DB.groups().filter(g => !e.courseId || g.courseId === e.courseId);
    const dateBad = e.opens && e.closes && e.closes <= e.opens;
    const S = (k, extra = '') => `data-change="tm-bset" data-id="${e.id}" data-k="${k}" ${extra}`;
    const settings = `<div class="card tm-sticky"><div class="card-head"><h3>${I('settings').replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-3px"')} ${tt('إعدادات الامتحان', 'Exam settings')}</h3><span class="tm-saved" id="tm-saved">${I('check').replace('<svg', '<svg style="width:13px;height:13px;vertical-align:-2px"')} ${tt('اتحفظ', 'Saved')}</span></div><div class="card-body">
        <div class="row between mb-16" style="background:var(--primary-50);border-radius:12px;padding:12px 14px"><div><div class="muted small">${tt('الدرجة الكلية (تلقائي)', 'Total marks (auto)')}</div><div class="tm-big" style="color:var(--primary)">${total}</div></div><div class="text-end"><div class="muted small">${tt('الأسئلة', 'Questions')}</div><div class="tm-big">${qs.length}</div></div></div>
        ${fld(tt('اسم الامتحان', 'Exam title'), `<input class="input" value="${esc(L(e.title))}" ${S('title')}>`)}
        <div class="form-grid">
          ${fld(tt('الكورس', 'Course'), `<select class="select" ${S('courseId')}>${DB.courses().filter(c => c.status !== 'archived').map(c => opt(c.id, esc(L(c.title)), c.id === e.courseId)).join('')}</select>`)}
          ${fld(tt('نوع الامتحان', 'Mode'), `<select class="select" ${S('mode')}>${opt('online', tt('أونلاين', 'Online'), e.mode === 'online')}${opt('paper', tt('ورقي في السنتر', 'Paper, in center'), e.mode === 'paper')}</select>`)}
          ${fld(tt('المدة (دقيقة)', 'Duration (min)'), `<input class="input" type="number" min="1" value="${e.duration}" ${S('duration')}>`)}
          ${fld(tt('عدد المحاولات', 'Attempts'), `<input class="input" type="number" min="1" max="10" value="${e.attempts}" ${S('attempts')}>`)}
          ${fld(tt('درجة النجاح %', 'Pass mark %'), `<input class="input" type="number" min="0" max="100" value="${e.passPct}" ${S('passPct')}>`)}
          ${fld(tt('ترتيب عشوائي', 'Shuffle questions'), `<div class="row gap-6" style="height:40px">${UI.switch('shuffle', e.shuffle, S('shuffle'))}<span class="small muted">${tt('لكل طالب', 'per student')}</span></div>`)}
        </div>
        ${fld(tt('إظهار النتيجة', 'Show result'), `<div class="col gap-6"><label class="check"><input type="radio" name="showResult" value="instant" ${e.showResult === 'instant' ? 'checked' : ''} ${S('showResult')}>${tt('فورًا بعد التسليم', 'Instantly after submitting')}</label><label class="check"><input type="radio" name="showResult" value="afterGrading" ${e.showResult === 'afterGrading' ? 'checked' : ''} ${S('showResult')}>${tt('بعد ما أصحح وأعتمد', 'After I grade & release')}</label></div>`)}
        <div class="form-grid">
          ${fld(tt('يفتح', 'Opens'), `<input class="input ltr" style="display:block" type="datetime-local" value="${e.opens || ''}" ${S('opens')}>`)}
          ${fld(tt('يقفل', 'Closes'), `<input class="input ltr" style="display:block" type="datetime-local" value="${e.closes || ''}" ${S('closes')}>`)}
        </div>
        <div id="tm-date-warn">${dateBad ? UI.alert('danger', tt('ميعاد القفل قبل ميعاد الفتح', 'Close time is before open time'), '') : (!e.opens ? `<div class="hint mb-12">${tt('لو سبت ميعاد الفتح فاضي، الامتحان يفتح فور النشر.', 'Leave “opens” empty to open immediately on publish.')}</div>` : '')}</div>
        ${fld(tt('المجموعات المستهدفة', 'Target groups'), `<div class="col gap-6">${courseGroups.length ? courseGroups.map(g => `<label class="check"><input type="checkbox" ${e.groupIds.includes(g.id) ? 'checked' : ''} ${S('group', `data-g="${g.id}"`)}>${esc(L(g.name))} ${UI.placeChip(g.place)}</label>`).join('') : `<span class="muted small">${tt('مفيش مجموعات للكورس ده — هيظهر لكل المشتركين.', 'No groups for this course — all enrolled students will see it.')}</span>`}</div>`, tt('لو مختارتش مجموعة، كل طلاب الكورس هيشوفوه.', 'If none is selected, all course students can see it.'))}
      </div></div>`;
    return { title: tt('محرر الامتحان', 'Exam builder'), html: `${head}<div class="split tm-split"><div><div class="card"><div class="card-head"><h3>${tt('الأسئلة', 'Questions')} <span class="muted">(${qs.length})</span></h3><span class="badge b-primary no-dot num">${total} ${tt('درجة', 'marks')}</span></div><div class="card-body">${qList}${addRow}</div></div>${editor}</div><div>${settings}</div></div>` };
  }, 'exams');

  const flashSaved = () => { const s = document.getElementById('tm-saved'); if (!s) return; s.classList.add('on'); clearTimeout(flashSaved._t); flashSaved._t = setTimeout(() => s.classList.remove('on'), 1200); };
  App.change('tm-bset', (el) => {
    const e = DB.exam(el.dataset.id); if (!e) return; const k = el.dataset.k;
    let v = el.type === 'checkbox' ? el.checked : el.value;
    if (k === 'title') { const tv = String(v).trim(); if (!tv) return; e.title = Object.assign({}, typeof e.title === 'object' ? e.title : {}, { [App.lang]: tv }); setHTML('tm-b-title', esc(tv)); }
    else if (k === 'group') { const g = el.dataset.g; e.groupIds = el.checked ? Array.from(new Set(e.groupIds.concat(g))) : e.groupIds.filter(x => x !== g); }
    else if (['duration', 'attempts', 'passPct'].includes(k)) { const n = parseInt(v, 10); if (isNaN(n)) return; e[k] = k === 'passPct' ? Math.max(0, Math.min(100, n)) : Math.max(1, n); }
    else if (k === 'opens' || k === 'closes') { e[k] = v || null; const bad = e.opens && e.closes && e.closes <= e.opens; setHTML('tm-date-warn', bad ? UI.alert('danger', tt('ميعاد القفل قبل ميعاد الفتح', 'Close time is before open time'), '') : ''); }
    else e[k] = v;
    App.save(); flashSaved();
    if (k === 'courseId' || k === 'mode') App.rerender();
  });
  App.action('tm-b-move', (el) => {
    const e = DB.exam(el.dataset.id); const i = +el.dataset.i; const j = i + (+el.dataset.d); if (!e || j < 0 || j >= e.qIds.length) return;
    edSync(); [e.qIds[i], e.qIds[j]] = [e.qIds[j], e.qIds[i]]; App.save(); App.rerender();
  });
  App.action('tm-b-delq', (el) => {
    const e = DB.exam(el.dataset.id); const i = +el.dataset.i; if (!e) return;
    UI.confirm({ title: tt('إزالة السؤال من الامتحان؟', 'Remove question from exam?'), body: tt('السؤال هيفضل موجود في بنك الأسئلة.', 'The question stays in the question bank.'), ok: tt('إزالة', 'Remove'), danger: true, onOk: () => { edSync(); e.qIds.splice(i, 1); App.save(); App.rerender(); UI.toast(tt('اتشال السؤال من الامتحان', 'Question removed from the exam'), 'success'); } });
  });
  App.action('tm-b-addq', (el) => { ED = edFrom(null, { examId: el.dataset.id, mode: 'inline' }); App.rerender(); setTimeout(() => { const f = document.getElementById('tm-ed-text'); if (f) { f.focus(); f.scrollIntoView && f.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }, 60); });
  App.action('tm-b-editq', (el) => { const q = DB.q(el.dataset.q); if (!q) return; ED = edFrom(q, { examId: el.dataset.id, mode: 'modal' }); openEdModal(); });
  App.action('tm-b-publish', (el) => {
    const e = DB.exam(el.dataset.id); if (!e) return; const errs = [];
    if (!e.qIds.length) errs.push(tt('أضف سؤال واحد على الأقل', 'Add at least one question'));
    if (!e.courseId) errs.push(tt('اختار الكورس', 'Choose a course'));
    if (e.opens && e.closes && e.closes <= e.opens) errs.push(tt('ميعاد القفل لازم يكون بعد ميعاد الفتح', 'Close time must be after open time'));
    if (!e.duration || e.duration < 1) errs.push(tt('حدد مدة الامتحان', 'Set a duration'));
    if (errs.length) { UI.modal({ title: tt('لسه مينفعش ننشر', 'Not ready to publish'), size: 'sm', body: UI.alert('danger', tt('صلّح الحاجات دي الأول:', 'Fix these first:'), `<ul class="small" style="margin:6px 0 0;padding-inline-start:18px">${errs.map(x => `<li>${x}</li>`).join('')}</ul>`), foot: `<button class="btn btn-primary" data-action="close-modal">${tt('تمام', 'OK')}</button>` }); return; }
    const now = nowIso(); const opens = e.opens || now; const st = opens > now ? 'scheduled' : (e.closes && e.closes < now ? 'closed' : 'open');
    const who = e.groupIds.length ? groupNames(e.groupIds) : tt('كل طلاب الكورس', 'all course students');
    UI.confirm({
      title: e.status === 'draft' ? tt('نشر الامتحان؟', 'Publish exam?') : tt('تحديث النشر؟', 'Update publishing?'),
      body: `${tt('هيظهر لـ', 'Visible to')} <b>${who}</b> — ${st === 'scheduled' ? tt(`مجدول يفتح ${App.datetime(opens)}`, `scheduled to open ${App.datetime(opens)}`) : st === 'open' ? tt('متاح فورًا', 'open immediately') : tt('ميعاده عدّى وهيتقفل', 'its window has passed, it will be closed')}. ${tt(`${e.qIds.length} سؤال · ${DB.examTotal(e)} درجة · ${e.duration} دقيقة.`, `${e.qIds.length} questions · ${DB.examTotal(e)} marks · ${e.duration} min.`)}`,
      ok: tt('نشر', 'Publish'),
      onOk: () => { e.opens = opens; e.status = st; App.save(); App.rerender(); UI.toast(st === 'scheduled' ? tt('اتجدول الامتحان واتبعت إشعار للطلاب', 'Exam scheduled and students notified') : st === 'open' ? tt('الامتحان متاح دلوقتي للطلاب', 'Exam is now open to students') : tt('اتحفظ — الامتحان مقفول', 'Saved — exam is closed'), 'success'); },
    });
  });

  // bank picker
  let bankSel = new Set(); let bankF = { unit: '', diff: '', type: '' }; let bankExam = null;
  const bankList = () => {
    const e = DB.exam(bankExam); if (!e) return '';
    const list = App.state.qb.filter(q => !e.qIds.includes(q.id) && (!bankF.unit || q.unit === bankF.unit) && (!bankF.diff || q.diff === bankF.diff) && (!bankF.type || q.type === bankF.type));
    if (!list.length) return UI.empty({ icon: 'sigma', title: tt('مفيش أسئلة مطابقة', 'No matching questions'), text: tt('غيّر الفلاتر أو كل الأسئلة دي موجودة فعلًا في الامتحان.', 'Change filters — or these are all already in the exam.') });
    return list.map(q => `<label class="tm-bank-item ${bankSel.has(q.id) ? 'on' : ''}"><input type="checkbox" value="${q.id}" data-change="tm-bank-pick" ${bankSel.has(q.id) ? 'checked' : ''}><div class="grow" style="min-width:0"><div class="row wrap gap-6 mb-8">${typeBadge(q.type)}${diffBadge(q.diff)}<span class="tag">${esc(unitName(q.unit))}</span></div><div class="tm-q-text" style="font-size:14px">${UI.math(q.text)}</div></div><b class="num" style="white-space:nowrap">${q.marks} ${tt('د', 'pt')}</b></label>`).join('');
  };
  const bankCount = () => tt(`${bankSel.size} سؤال متحدد · ${sum([...bankSel], id => (DB.q(id) || {}).marks || 0)} درجة`, `${bankSel.size} selected · ${sum([...bankSel], id => (DB.q(id) || {}).marks || 0)} marks`);
  App.action('tm-bank-open', (el) => {
    bankExam = el.dataset.id; bankSel = new Set(); bankF = { unit: '', diff: '', type: '' };
    const sel = (k, items) => `<select class="select" data-change="tm-bank-f" data-k="${k}">${items.map(([v, l]) => opt(v, l, bankF[k] === v)).join('')}</select>`;
    UI.modal({
      title: tt('إضافة من بنك الأسئلة', 'Add from question bank'), size: 'lg',
      body: `<div class="grid-3 mb-16">${sel('unit', [['', tt('كل الوحدات', 'All units')]].concat(Object.keys(App.state.units).map(u => [u, esc(unitName(u))])))}${sel('diff', [['', tt('كل المستويات', 'All levels')]].concat(Object.keys(DIFF).map(d => [d, diffLabel(d)])))}${sel('type', [['', tt('كل الأنواع', 'All types')]].concat(Object.keys(TYPES).map(k => [k, typeLabel(k)])))}</div><div id="tm-bank-list" class="col gap-8">${bankList()}</div>`,
      foot: `<span class="muted small" id="tm-bank-count" style="margin-inline-end:auto">${bankCount()}</span><button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="tm-bank-add">${I('plus')}${tt('إضافة المحدد', 'Add selected')}</button>`,
    });
  });
  App.change('tm-bank-f', (el) => { bankF[el.dataset.k] = el.value; setHTML('tm-bank-list', bankList()); });
  App.change('tm-bank-pick', (el) => { if (el.checked) bankSel.add(el.value); else bankSel.delete(el.value); const lab = el.closest && el.closest('.tm-bank-item'); if (lab) lab.classList.toggle('on', el.checked); setHTML('tm-bank-count', bankCount()); });
  App.action('tm-bank-add', () => {
    const e = DB.exam(bankExam); if (!e) return;
    if (!bankSel.size) { UI.toast(tt('اختار سؤال واحد على الأقل', 'Select at least one question'), 'warning'); return; }
    edSync(); const n = bankSel.size; bankSel.forEach(id => { if (!e.qIds.includes(id)) e.qIds.push(id); }); bankSel = new Set();
    App.save(); UI.closeModal(); App.rerender(); UI.toast(tt(`اتضاف ${n} سؤال — الدرجة الكلية دلوقتي ${DB.examTotal(e)}`, `${n} questions added — total is now ${DB.examTotal(e)}`), 'success');
  });

  // student-view preview
  App.action('tm-b-preview', (el) => {
    const e = DB.exam(el.dataset.id); if (!e) return; const qs = e.qIds.map(id => DB.q(id)).filter(Boolean); const me = DB.me();
    const qHtml = qs.map((q, i) => {
      let a = '';
      if (q.type === 'mcq') a = `<div class="col gap-6 mt-8">${q.options.map((o, j) => `<label class="tm-opt" style="cursor:pointer"><input type="radio" name="pv_${q.id}" style="accent-color:var(--brand)"><span class="tm-l">${LET()[j]}</span><span>${UI.math(o)}</span></label>`).join('')}</div>`;
      if (q.type === 'tf') a = `<div class="row gap-6 mt-8">${[true, false].map(v => `<label class="tm-opt grow" style="cursor:pointer"><input type="radio" name="pv_${q.id}" style="accent-color:var(--brand)">${tfLabel(v)}</label>`).join('')}</div>`;
      if (q.type === 'short') a = `<input class="input mt-8" placeholder="${tt('اكتب إجابتك', 'Your answer')}">`;
      if (q.type === 'essay') a = `<textarea class="textarea mt-8" rows="3" placeholder="${tt('اكتب الحل…', 'Write your solution…')}"></textarea><div class="upload mt-8" style="padding:14px">${I('upload')}<div class="small">${tt('أو صوّر ورقة الحل وارفعها', 'Or upload a photo of your paper')}</div></div>`;
      return `<div class="s-card"><div class="row between mb-8"><b>${tt('سؤال', 'Question')} ${i + 1} / ${qs.length}</b><span class="badge b-brand no-dot">${q.marks} ${tt('درجة', 'marks')}</span></div><div class="tm-q-text">${UI.math(q.text)}</div>${q.image ? figure(q.image) : ''}${a}</div>`;
    }).join('');
    UI.modal({
      title: `${tt('معاينة كطالب', 'Student preview')} — ${esc(L(e.title))}`, size: 'lg',
      body: `<div class="themed tm-stu-prev" ${UI.themeAttrs(me.theme)}><div class="s-card"><div class="row between wrap gap-6"><div><h3>${esc(L(e.title))}</h3><div class="muted small">${cTitle(e.courseId)} · ${qs.length} ${tt('سؤال', 'questions')} · ${DB.examTotal(e)} ${tt('درجة', 'marks')}</div></div><span class="badge b-brand no-dot">${I('clock')} ${pad2(e.duration)}:00</span></div>${e.shuffle ? `<div class="small muted mt-8">${tt('ترتيب الأسئلة بيختلف من طالب للتاني.', 'Question order differs for each student.')}</div>` : ''}</div>${qHtml || `<div class="s-card muted">${tt('مفيش أسئلة لسه.', 'No questions yet.')}</div>`}<button class="btn btn-brand btn-block" data-action="tm-simulated" data-type="info" data-msg="${tt('دي معاينة بس — التسليم مش بيتحسب', 'Preview only — submission is not recorded')}">${tt('تسليم الامتحان', 'Submit exam')}</button></div>`,
      foot: `${e.id === 'e2' ? `<button class="btn btn-outline" data-action="tm-go" data-href="#/s/exam/e2">${I('external')}${tt('افتح تجربة الطالب الحقيقية', 'Open the real student experience')}</button>` : ''}<button class="btn btn-primary" data-action="close-modal">${t('common.close')}</button>`,
    });
  });

  // =================================================================== RESULTS
  /** deterministic simulated answer sheet whose earned marks add up to the stored score */
  const answerSheet = (exam, r) => {
    const qs = exam.qIds.map(id => DB.q(id)).filter(Boolean); const out = {};
    const manual = r.manual || {};
    let target = r.score - sum(Object.values(manual));
    qs.slice().sort((a, b) => hsh(r.studentId + a.id) - hsh(r.studentId + b.id)).forEach(q => {
      if (q.type === 'essay') return;
      if (target >= q.marks) { out[q.id] = { correct: true, earned: q.marks }; target -= q.marks; } else out[q.id] = { correct: false, earned: 0 };
    });
    qs.filter(q => q.type === 'essay').forEach(q => {
      if (manual[q.id] != null) { out[q.id] = { earned: manual[q.id], correct: manual[q.id] >= q.marks / 2, manual: true }; return; }
      if (r.status === 'needsGrading') { out[q.id] = { pending: true, earned: 0 }; return; }
      const m = Math.max(0, Math.min(q.marks, target)); target -= m; out[q.id] = { earned: m, correct: m >= q.marks / 2 };
    });
    qs.forEach(q => {
      const o = out[q.id]; const h = hsh(r.studentId + q.id + 'c');
      if (q.type === 'mcq') o.chosen = o.correct ? q.correct : (q.correct + 1 + h % Math.max(1, q.options.length - 1)) % q.options.length;
      if (q.type === 'tf') o.chosen = o.correct ? q.correct : !q.correct;
      if (q.type === 'short') o.chosen = o.correct ? q.answer : String((parseFloat(q.answer) || 0) + 1 + h % 3);
    });
    return out;
  };
  const handPhoto = (s, q) => {
    const lines = q.id === 'q6' ? ['f(x) = x³ − 3x', 'f′(x) = 3x² − 3 = 0', '⇒ x = 1 or x = −1', 'f″(x) = 6x ⇒ f″(−1) = −6 < 0', '∴ local max at x = −1 , f(−1) = 2 ✓']
      : q.id === 'q10' ? ['let u = x² + 1 ⇒ du = 2x dx', '∫ x√(x²+1) dx = ½ ∫ √u du', '= ½ · ⅔ u^(3/2) + c', '= ⅓ (x² + 1)^(3/2) + c ✓']
        : q.id === 'asg' ? ['Ex.1)  ∫ 3x² dx = x³ + c', 'Ex.2)  ∫ (2x+1) dx = x² + x + c', 'Ex.3)  ∫ cos x dx = sin x + c', 'Ex.4)  ∫ eˣ dx = eˣ + c']
          : ['Given:', 'Solution steps …', '∴ answer'];
    let ruled = ''; for (let y = 34; y < 200; y += 26) ruled += `<line x1="0" y1="${y}" x2="320" y2="${y}" stroke="#C7D7EE" stroke-width="1"/>`;
    return `<div class="tm-hand"><div class="tm-hand-paper"><svg viewBox="0 0 320 200" style="display:block;width:100%;direction:ltr" role="img" aria-label="handwritten solution">${ruled}<line x1="34" y1="0" x2="34" y2="200" stroke="#F3B0B0"/><text x="44" y="22" font-size="11" fill="#94A3B8" font-family="sans-serif">${esc(s ? L(s.name) : '')} — ${App.dateShort(App.state.today)}</text>${lines.map((l, i) => `<text x="${44 + (i % 2) * 4}" y="${54 + i * 26}" font-size="15" fill="#1E3A8A" font-family="'Segoe Print','Bradley Hand','Comic Sans MS',cursive" transform="rotate(${(i % 3) - 1} 44 ${54 + i * 26})">${esc(l)}</text>`).join('')}</svg></div><div class="tm-hand-cap">${I('image')}IMG_20261211_${2040 + (hsh(s ? s.id : 'x') % 50)}.jpg · ${tt('صورة حل الطالب (محاكاة)', 'Student’s photo of the solution (simulated)')}</div></div>`;
  };
  const pctOf = (r) => r.total ? r.score / r.total * 100 : 0;
  const resVars = (e, r) => {
    const all = DB.examResults(e.id).filter(x => x.status === 'graded');
    return { student_name: L(stu(r.studentId).name), exam: L(e.title), score: r.score, total: r.total, percent: App.pct(pctOf(r)), rank: `${DB.rank(e.id, r.studentId)} / ${all.length || DB.examResults(e.id).length}`, teacher: L(DB.me().short) };
  };
  const nameMode = (s, rank, mode) => mode === 'hide' ? `${tt('طالب', 'Student')} #${rank}` : mode === 'first' ? (() => { const p = L(s.name).split(/\s+/); return p[0] + (p[1] ? ' ' + p[1][0] + '.' : ''); })() : L(s.name);
  let curExam = null;

  R('/t/exams/:id/results', (ctx) => {
    const e = DB.exam(ctx.params.id); if (!e) return examNotFound(); curExam = e.id;
    const tab = ctx.query.tab || 'results';
    const res = DB.examResults(e.id); const graded = res.filter(r => r.status === 'graded'); const needs = res.filter(r => r.status === 'needsGrading');
    const eligible = DB.courseStudents(e.courseId).filter(s => s.status === 'active').length;
    const avg = graded.length ? sum(graded, pctOf) / graded.length : null;
    const passN = graded.filter(r => pctOf(r) >= e.passPct).length;
    const head = UI.pageHead({
      crumbs: [{ label: tt('الامتحانات', 'Exams'), href: '#/t/exams' }, { label: esc(L(e.title)) }],
      title: `${esc(L(e.title))} ${UI.badge(e.status)}`, sub: `${modeChip(e.mode)} · ${cTitle(e.courseId)}${e.groupIds.length ? ' · ' + groupNames(e.groupIds) : ''} · ${tt('النجاح من', 'Pass at')} ${e.passPct}%`,
      actions: `<a class="btn btn-outline" href="#/t/exams/${e.id}/builder">${I('edit')}${tt('المحرر', 'Builder')}</a><button class="btn btn-outline" data-action="export">${I('download')}${tt('تصدير', 'Export')}</button><button class="btn btn-wa" data-action="tm-res-wa" data-id="${e.id}">${I('whatsapp')}${tt('ابعت النتائج لأولياء الأمور', 'Send results to parents')}</button>`,
    });
    const stats = `<div class="tm-stats">
      ${statBox({ label: tt('سلّموا', 'Submitted'), value: `${res.length}<span class="muted" style="font-size:15px"> / ${eligible}</span>`, icon: 'users', sub: tt('من المشتركين في الكورس', 'of enrolled students') })}
      ${statBox({ label: tt('متوسط الدرجات', 'Average'), value: avg == null ? '—' : App.pct(avg), icon: 'chart', tone: 'teal', sub: graded.length ? tt(`أعلى درجة ${graded[0].score}/${graded[0].total}`, `Top ${graded[0].score}/${graded[0].total}`) : '' })}
      ${statBox({ label: tt('نسبة النجاح', 'Pass rate'), value: graded.length ? App.pct(passN / graded.length * 100) : '—', icon: 'check-circle', tone: 'success', sub: tt(`${passN} ناجح · ${graded.length - passN} راسب`, `${passN} passed · ${graded.length - passN} failed`) })}
      ${statBox({ label: tt('يحتاج تصحيح', 'Needs grading'), value: needs.length, icon: 'edit', tone: needs.length ? 'warning' : 'success', sub: needs.length ? tt('أسئلة مقالية', 'Essay questions') : tt('كله تمام', 'All done') })}
    </div>`;
    const tabs = UI.tabs([{ key: 'results', label: tt('النتائج', 'Results'), count: res.length, icon: 'list' }, { key: 'leaderboard', label: tt('لوحة الأوائل', 'Leaderboard'), icon: 'trophy' }, { key: 'analysis', label: tt('تحليل الأسئلة', 'Question analysis'), icon: 'chart' }], tab);
    const noRes = `<div class="card">${UI.empty({ icon: 'clipboard', title: e.status === 'draft' ? tt('الامتحان لسه مسودة', 'This exam is still a draft') : e.status === 'scheduled' ? tt('الامتحان لسه مافتحش', 'The exam has not opened yet') : tt('مفيش تسليمات لسه', 'No submissions yet'), text: e.status === 'scheduled' ? tt(`هيفتح ${App.datetime(e.opens)}. النتائج هتظهر هنا أول بأول.`, `Opens ${App.datetime(e.opens)}. Results will appear here live.`) : tt('النتائج هتظهر هنا أول ما الطلاب يسلّموا.', 'Results appear here as students submit.'), action: `<a class="btn btn-primary" href="#/t/exams/${e.id}/builder">${tt('افتح المحرر', 'Open builder')}</a>` })}</div>`;
    let body = '';
    if (!res.length) body = noRes;
    else if (tab === 'leaderboard') body = leaderTab(e, graded);
    else if (tab === 'analysis') body = analysisTab(e, res);
    else {
      body = `${needs.length ? `<div class="mb-16">${UI.alert('warning', tt(`${needs.length} طالب عندهم سؤال مقالي محتاج تصحيح`, `${needs.length} students have an essay answer to grade`), `<span class="small">${tt('الدرجة الظاهرة دلوقتي من غير السؤال المقالي.', 'The score shown excludes the essay for now.')}</span>`, `<button class="btn btn-sm btn-primary" data-action="tm-res-review" data-id="${needs[0].id}">${tt('ابدأ التصحيح', 'Start grading')}</button>`)}</div>` : ''}
      <div class="card"><div class="toolbar"><div class="search">${I('search')}<input class="input" placeholder="${tt('ابحث باسم الطالب…', 'Search student…')}" data-change="tm-live" data-scope="#tm-res-tbl tbody tr"></div></div><div id="tm-res-tbl">${UI.table({
        rows: res, cols: [
          { label: tt('الطالب', 'Student'), main: true, render: r => `<span data-x>${stuCell(r.studentId, `#${DB.rank(e.id, r.studentId)}`)}</span>` },
          { label: tt('الدرجة', 'Score'), render: r => `<b class="num">${r.score}</b><span class="muted"> / ${r.total}</span>` },
          { label: '%', render: r => `<b style="color:${pctTone(pctOf(r))}">${App.pct(pctOf(r))}</b>` },
          { label: tt('النتيجة', 'Result'), render: r => r.status === 'needsGrading' ? '<span class="muted">—</span>' : UI.badge(pctOf(r) >= e.passPct ? 'pass' : 'fail') },
          { label: tt('وقت التسليم', 'Submitted'), render: r => `<span class="small">${App.datetime(r.submitted)}</span>` },
          { label: tt('المدة', 'Time used'), render: r => `<span class="small num">${r.durationUsed} / ${e.duration} ${tt('د', 'min')}</span>` },
          { label: t('common.status'), render: r => UI.badge(r.status) },
          { label: '', render: r => `<button class="btn btn-sm ${r.status === 'needsGrading' ? 'btn-primary' : 'btn-outline'}" data-action="tm-res-review" data-id="${r.id}">${r.status === 'needsGrading' ? I('edit') + tt('صحّح', 'Grade') : I('eye') + tt('مراجعة الإجابات', 'Review answers')}</button>` },
        ],
      })}</div></div>`;
    }
    return { title: tt('نتائج الامتحان', 'Exam results'), html: head + stats + tabs + body, after: (root) => { root.querySelectorAll('#tm-res-tbl tbody tr').forEach(tr => { tr.dataset.search = (tr.textContent || '').toLowerCase(); }); } };
  }, 'exams');

  const reviewModal = (resId) => {
    const r = App.state.results.find(x => x.id === resId); if (!r) return; const e = DB.exam(r.examId); const s = stu(r.studentId);
    const qs = e.qIds.map(id => DB.q(id)).filter(Boolean); const sheet = answerSheet(e, r); const waiting = r.status === 'needsGrading';
    const items = qs.map((q, i) => {
      const o = sheet[q.id]; const cls = o.pending ? 'wait' : o.correct ? 'ok' : 'bad';
      const verdict = o.pending ? `<span class="badge b-warning">${tt('محتاج تصحيح', 'To grade')}</span>` : `<b class="num" style="color:${o.correct ? 'var(--success)' : 'var(--danger)'}">${o.earned} / ${q.marks}</b>`;
      let extra = '';
      if (q.type === 'essay') {
        extra = `<div class="mt-12">${handPhoto(s, q)}</div>`;
        if (o.pending) extra += `<div class="form-grid mt-12"><div class="field" id="tm-emf-${q.id}"><label>${tt('الدرجة', 'Marks')} (0–${q.marks})</label><input class="input" type="number" min="0" max="${q.marks}" step="0.5" id="tm-em-${q.id}" placeholder="0–${q.marks}"><span class="err">${tt(`أدخل درجة من 0 لـ ${q.marks}`, `Enter 0–${q.marks}`)}</span></div><div class="field"><label>${tt('تعليق للطالب', 'Comment to student')}</label><input class="input" id="tm-ec-${q.id}" placeholder="${tt('مثال: خطوات صح، راجع إشارة المشتقة الثانية', 'e.g. Good steps — check the second-derivative sign')}"></div></div>${q.rubric ? `<div class="small muted">${tt('نموذج الإجابة:', 'Rubric:')} ${UI.math(q.rubric)}</div>` : ''}`;
        else if (r.comments && r.comments[q.id]) extra += `<div class="small mt-8">${I('edit').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${esc(r.comments[q.id])}</div>`;
      }
      return `<div class="tm-rq ${cls}"><div class="row between mb-8"><div class="row gap-6"><span class="tm-q-num" style="width:26px;height:26px">${i + 1}</span>${typeBadge(q.type)}</div>${verdict}</div>${q.type === 'essay' ? `<div class="tm-q-text">${UI.math(q.text)}</div>${q.image ? figure(q.image) : ''}` : qBody(q, { sheet: o })}${extra}</div>`;
    }).join('');
    const p = pctOf(r);
    UI.modal({
      title: `${tt('إجابات', 'Answers of')} ${esc(L(s.name))}`, size: 'lg',
      body: `<div class="row between wrap gap-12 mb-16" style="background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:14px">${stuCell(s.id, `${App.datetime(r.submitted)} · ${r.durationUsed} ${tt('دقيقة', 'min')}`)}<div class="row gap-12"><div class="text-end"><div class="tm-big num">${r.score}<span class="muted" style="font-size:16px">/${r.total}</span></div><div class="small" style="color:${pctTone(p)};font-weight:700">${App.pct(p)}</div></div>${waiting ? UI.badge('needsGrading') : UI.badge(p >= e.passPct ? 'pass' : 'fail')}</div></div>${waiting ? `<div class="mb-12">${UI.alert('info', tt('الدرجة الحالية من غير المقالي', 'Current score excludes the essay'), `<span class="small">${tt('اكتب درجة السؤال المقالي وهيتحسب المجموع النهائي تلقائيًا.', 'Enter the essay marks and the final total updates automatically.')}</span>`)}</div>` : ''}${items}`,
      foot: waiting ? `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="tm-grade-save" data-id="${r.id}">${I('check')}${tt('حفظ واعتماد الدرجة', 'Save & release grade')}</button>` : `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button><button class="btn btn-wa" data-action="tm-res-wa-one" data-id="${r.id}">${I('whatsapp')}${tt('ابعت النتيجة لولي الأمر', 'Send to parent')}</button>`,
    });
  };
  App.action('tm-res-review', (el) => reviewModal(el.dataset.id));
  App.action('tm-grade-save', (el) => {
    const r = App.state.results.find(x => x.id === el.dataset.id); if (!r) return; const e = DB.exam(r.examId);
    const essays = e.qIds.map(id => DB.q(id)).filter(q => q && q.type === 'essay' && !(r.manual && r.manual[q.id] != null));
    const manual = Object.assign({}, r.manual); const comments = Object.assign({}, r.comments); let add = 0; let bad = false;
    essays.forEach(q => {
      const raw = val('tm-em-' + q.id); const m = parseFloat(raw);
      if (raw === '' || isNaN(m) || m < 0 || m > q.marks) { invalid('tm-emf-' + q.id); bad = true; return; }
      invalid('tm-emf-' + q.id, false); manual[q.id] = m; add += m; const c = val('tm-ec-' + q.id).trim(); if (c) comments[q.id] = c;
    });
    if (bad) { UI.toast(tt('أدخل درجة صحيحة لكل سؤال مقالي', 'Enter a valid mark for each essay question'), 'error'); return; }
    r.manual = manual; r.comments = comments; r.score = Math.min(r.total, Math.round((r.score + add) * 2) / 2); r.status = 'graded'; r.gradedBy = 't1';
    App.save(); UI.closeModal(); App.rerender();
    UI.toast(tt(`اتصحح — درجة ${sName(r.studentId)} النهائية ${r.score}/${r.total}`, `Graded — ${sName(r.studentId)}’s final score is ${r.score}/${r.total}`), 'success');
  });
  const waResultsModal = (e, list) => {
    const tpl = waTpl('w3'); const sample = list.find(r => r.studentId === 's1') || list[0];
    UI.modal({
      title: tt('إرسال النتائج لأولياء الأمور', 'Send results to parents'), size: 'lg',
      body: `<div class="grid-2"><div class="col gap-12">
          <div><div class="muted small">${tt('المستلمين', 'Recipients')}</div><div class="tm-big">${list.length}</div><div class="small muted">${tt('ولي أمر — على رقم الواتساب المسجل', 'parents — on their registered WhatsApp number')}</div></div>
          ${DB.examResults(e.id).some(r => r.status === 'needsGrading') && list.length > 1 ? UI.alert('info', tt('النتائج اللي محتاجة تصحيح مش هتتبعت', 'Results needing grading are excluded'), '') : ''}
          ${tpl && !tpl.enabled ? UI.alert('warning', tt('قالب «نتيجة امتحان» متوقف', '“Exam result” template is disabled'), `<a class="small" href="#/t/whatsapp">${tt('فعّله من الواتساب', 'Enable it in WhatsApp')}</a>`) : ''}
          <div class="small muted">${tt('القالب:', 'Template:')} <b>${tpl ? esc(L(tpl.name)) : 'w3'}</b> · <a href="#/t/whatsapp" data-action="tm-go" data-href="#/t/whatsapp">${tt('تعديل القالب', 'Edit template')}</a></div>
          <div id="tm-send-prog"></div></div>
        <div><div class="tm-wa-head">${UI.avatar(stu(sample.studentId).name, '#128C7E', 'sm')}<div><b class="small" style="display:block">${tt('ولي أمر', 'Parent of')} ${sName(sample.studentId)}</b><small class="ltr" style="opacity:.8">${App.phoneMask(stu(sample.studentId).parent.phone)}</small></div></div><div class="wa-chat">${UI.waBubble(fill(L(tpl ? tpl.body : ''), resVars(e, sample)))}</div></div></div>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-wa" data-action="tm-res-wa-send" data-id="${e.id}" data-ids="${list.map(r => r.studentId).join(',')}" ${tpl && !tpl.enabled ? 'disabled' : ''}>${I('send')}${tt(`إرسال لـ ${list.length}`, `Send to ${list.length}`)}</button>`,
    });
  };
  App.action('tm-res-wa', (el) => {
    const e = DB.exam(el.dataset.id); const list = DB.examResults(e.id).filter(r => r.status === 'graded');
    if (!list.length) { UI.toast(tt('مفيش نتائج متصححة لسه', 'No graded results yet'), 'warning'); return; }
    waResultsModal(e, list);
  });
  App.action('tm-res-wa-one', (el) => { const r = App.state.results.find(x => x.id === el.dataset.id); if (r) waResultsModal(DB.exam(r.examId), [r]); });
  App.action('tm-res-wa-send', (el) => runSend(el.dataset.ids.split(',').filter(Boolean), 'w3', el, () => setTimeout(UI.closeModal, 900)));

  const leaderTab = (e, graded) => {
    if (!graded.length) return `<div class="card">${UI.empty({ icon: 'trophy', title: tt('مفيش نتائج متصححة', 'No graded results'), text: tt('صحّح الإجابات الأول.', 'Grade answers first.') })}</div>`;
    const mode = e.lbName || 'full'; const top = graded.slice(0, 10);
    const pod = (r, place) => { if (!r) return '<div class="tm-pod"></div>'; const s = stu(r.studentId); return `<div class="tm-pod p${place}">${mode === 'hide' ? UI.avatar(B('؟', '?'), '#94A3B8', 'lg') : UI.stuAvatar(s, 'lg')}<b>${esc(nameMode(s, place, mode))}</b><span class="small muted num">${r.score}/${r.total} · ${App.pct(pctOf(r))}</span><div class="tm-pod-bar">${place}</div></div>`; };
    return `<div class="split tm-split"><div class="card"><div class="card-head tm-hw"><h3>${I('trophy').replace('<svg', '<svg style="width:17px;height:17px;vertical-align:-3px;color:#D97706"')} ${tt('أفضل 10', 'Top 10')}</h3><button class="btn btn-sm btn-primary" data-action="tm-lb-share" data-id="${e.id}">${I('image')}${tt('شارك الأوائل', 'Share top students')}</button></div><div class="card-body">
        <div class="tm-podium">${pod(top[1], 2)}${pod(top[0], 1)}${pod(top[2], 3)}</div>
        <ul class="tm-mini-list mt-16">${top.slice(3).map((r, i) => { const s = stu(r.studentId); return `<li><b class="num" style="width:26px;text-align:center">${i + 4}</b>${mode === 'hide' ? UI.avatar(B('؟', '?'), '#94A3B8', 'sm') : UI.stuAvatar(s, 'sm')}<span class="grow">${esc(nameMode(s, i + 4, mode))}</span><span class="num small muted">${r.score}/${r.total}</span><div style="width:110px" class="tm-hide-sm">${UI.progressLine(pctOf(r))}</div></li>`; }).join('')}</ul>
      </div></div>
      <div class="col gap-16"><div class="card"><div class="card-head"><h3>${tt('إظهار الأسماء', 'Name display')}</h3></div><div class="card-body"><div style="overflow-x:auto">${UI.seg([{ key: 'full', label: tt('الاسم كامل', 'Full name') }, { key: 'first', label: tt('الاسم الأول', 'First name only') }, { key: 'hide', label: tt('إخفاء', 'Hide') }], mode, 'tm-lb-name')}</div><p class="small muted mt-12 mb-0">${tt('الإعداد ده بيتطبق على لوحة الأوائل اللي الطلاب بيشوفوها وعلى صورة المشاركة.', 'Applies to the leaderboard students see and to the share image.')}</p></div></div>
      ${UI.alert('neutral', tt('خصوصية', 'Privacy'), `<span class="small">${tt('الطالب دايمًا بيشوف ترتيبه هو حتى لو الأسماء مخفية.', 'Students always see their own rank even when names are hidden.')}</span>`)}</div></div>`;
  };
  App.action('tm-lb-name', (el) => { const e = DB.exam(curExam); if (!e) return; e.lbName = el.dataset.key; App.save(); App.rerender(); UI.toast(tt('اتحفظ إعداد عرض الأسماء', 'Name display saved'), 'success'); });
  App.action('tm-lb-share', (el) => {
    const e = DB.exam(el.dataset.id); const me = DB.me(); const mode = e.lbName || 'full';
    const top = DB.examResults(e.id).filter(r => r.status === 'graded').slice(0, 5); const medals = ['🥇', '🥈', '🥉', '4', '5'];
    UI.modal({
      title: tt('صورة الأوائل للمشاركة', 'Top students share card'),
      body: `<div class="tm-share" style="background:linear-gradient(135deg,${me.theme.primary},${me.theme.secondary})"><div class="row gap-6" style="position:relative;z-index:1"><span class="avatar" style="background:rgba(255,255,255,.22)">${esc(me.initials)}</span><div><b style="display:block">${esc(L(me.platform))}</b><small style="opacity:.85">${esc(DB.siteUrl(me))}</small></div></div>
        <h2 style="color:#fff;margin:16px 0 2px;position:relative;z-index:1">🏆 ${tt('أوائل', 'Top of')} «${esc(L(e.title))}»</h2><div class="small" style="opacity:.85;position:relative;z-index:1">${App.date(App.state.today)}</div>
        ${top.map((r, i) => `<div class="tm-share-row"><span class="medal">${medals[i]}</span><span class="grow"><b>${esc(nameMode(stu(r.studentId), i + 1, mode))}</b></span><b class="num">${App.pct(pctOf(r))}</b></div>`).join('')}
        <div class="small mt-12" style="opacity:.85;position:relative;z-index:1">${tt('ألف مبروك للأبطال 👏 — ', 'Congrats, champions 👏 — ')}${esc(L(me.short))}</div></div>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button><button class="btn btn-wa" data-action="tm-simulated" data-msg="${tt('اتفتحت مشاركة واتساب (محاكاة)', 'WhatsApp share opened (simulated)')}">${I('whatsapp')}${tt('مشاركة', 'Share')}</button><button class="btn btn-primary" data-action="tm-share-dl">${I('download')}${tt('تنزيل الصورة', 'Download image')}</button>`,
    });
  });
  App.action('tm-share-dl', (el) => busy(el, () => UI.toast(tt('الصورة اتحفظت PNG 1080×1350 (محاكاة)', 'Image saved as PNG 1080×1350 (simulated)'), 'success'), 900, tt('بيتجهز…', 'Rendering…')));

  const analysisTab = (e, res) => {
    const qs = e.qIds.map(id => DB.q(id)).filter(Boolean);
    const sheets = res.map(r => answerSheet(e, r));
    const rates = qs.map(q => { const vals = sheets.map(s => s[q.id]).filter(o => o && !o.pending); return vals.length ? sum(vals, o => o.earned / q.marks) / vals.length * 100 : 0; });
    const bars = qs.map((q, i) => ({ label: `<span class="row gap-6"><span class="tm-q-num" style="width:22px;height:22px;font-size:11px">${i + 1}</span><span class="small">${typeLabel(q.type)}</span></span>`, value: Math.round(rates[i]), display: App.pct(rates[i]), color: pctTone(rates[i]) }));
    const buckets = [[0, 50, '<50'], [50, 60, '50–59'], [60, 70, '60–69'], [70, 80, '70–79'], [80, 90, '80–89'], [90, 101, '90+']];
    const dist = buckets.map(([a, b, l]) => ({ label: l + '%', value: res.filter(r => r.status === 'graded' && pctOf(r) >= a && pctOf(r) < b).length }));
    let hi = 0, lo = 0; rates.forEach((r, i) => { if (r > rates[hi]) hi = i; if (r < rates[lo]) lo = i; });
    const avgUsed = sum(res, r => r.durationUsed) / res.length;
    return `<div class="grid-2"><div class="card"><div class="card-head"><h3>${tt('نسبة الإجابة الصحيحة لكل سؤال', 'Correct-answer rate per question')}</h3></div><div class="card-body">${UI.hbars(bars)}</div></div>
      <div class="card"><div class="card-head"><h3>${tt('توزيع الدرجات', 'Score distribution')}</h3><span class="muted small">${tt('عدد الطلاب', 'students')}</span></div><div class="card-body">${UI.barChart(dist, { height: 220 })}</div></div></div>
      <div class="grid-3 mt-16">
        <div class="card card-pad"><div class="muted small mb-8">${I('alert').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px;color:var(--danger)"')} ${tt('أصعب سؤال', 'Hardest question')} — ${App.pct(rates[lo])}</div><div class="tm-q-text" style="font-size:14px">${qs[lo] ? UI.math(qs[lo].text) : '—'}</div><div class="small muted mt-8">${tt('اقتراح: راجعه في الحصة الجاية.', 'Tip: revisit it in the next class.')}</div></div>
        <div class="card card-pad"><div class="muted small mb-8">${I('check-circle').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px;color:var(--success)"')} ${tt('أسهل سؤال', 'Easiest question')} — ${App.pct(rates[hi])}</div><div class="tm-q-text" style="font-size:14px">${qs[hi] ? UI.math(qs[hi].text) : '—'}</div></div>
        <div class="card card-pad"><div class="muted small mb-8">${I('clock').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px"')} ${tt('متوسط الوقت المستخدم', 'Average time used')}</div><div class="tm-big">${Math.round(avgUsed)} <span class="muted" style="font-size:15px">/ ${e.duration} ${tt('د', 'min')}</span></div>${UI.progress(avgUsed / e.duration * 100, 'teal')}</div>
      </div>`;
  };

  // =================================================================== QUESTION BANK
  R('/t/questions', (ctx) => {
    const q = ctx.query; const f = { unit: q.unit || '', diff: q.diff || '', type: q.type || '', s: (q.q || '').toLowerCase() };
    const all = App.state.qb;
    const list = all.filter(x => (!f.unit || x.unit === f.unit) && (!f.diff || x.diff === f.diff) && (!f.type || x.type === f.type) && (!f.s || srch(x.text).includes(f.s)));
    const usedIn = (id) => App.state.exams.filter(e => e.qIds.includes(id)).length;
    const head = UI.pageHead({ title: tt('بنك الأسئلة', 'Question bank'), sub: tt('كل أسئلتك في مكان واحد، متصنفة بالوحدة والصعوبة والنوع.', 'All your questions in one place, by unit, difficulty and type.'), actions: `<button class="btn btn-outline" data-action="tm-gen-open">${I('zap')}${tt('توليد امتحان عشوائي', 'Generate random exam')}</button><button class="btn btn-primary" data-action="tm-qb-add">${I('plus')}${tt('سؤال جديد', 'New question')}</button>` });
    const unitStats = `<div class="tm-stats">${statBox({ label: tt('كل الأسئلة', 'All questions'), value: all.length, icon: 'sigma' })}${Object.keys(App.state.units).slice(0, 3).map((u, i) => statBox({ label: esc(unitName(u)), value: all.filter(x => x.unit === u).length, icon: ['trend-up', 'layers', 'box'][i], tone: ['teal', 'success', 'warning'][i], sub: tt(`${all.filter(x => x.unit === u && x.diff === 'hard').length} صعب`, `${all.filter(x => x.unit === u && x.diff === 'hard').length} hard`) })).join('')}</div>`;
    const sel = (k, items) => `<select class="select" data-change="tm-qf" data-k="${k}">${items.map(([v, l]) => opt(v, l, f[k] === v)).join('')}</select>`;
    const filters = `<div class="toolbar"><div class="search">${I('search')}<input class="input" value="${esc(q.q || '')}" placeholder="${tt('ابحث في نص السؤال… (Enter)', 'Search question text… (Enter)')}" data-change="tm-live" data-scope=".tm-qcard" data-enter="tm-qb-search"></div>
      ${sel('unit', [['', tt('كل الوحدات', 'All units')]].concat(Object.keys(App.state.units).map(u => [u, esc(unitName(u))])))}${sel('diff', [['', tt('كل المستويات', 'All levels')]].concat(Object.keys(DIFF).map(d => [d, diffLabel(d)])))}${sel('type', [['', tt('كل الأنواع', 'All types')]].concat(Object.keys(TYPES).map(k => [k, typeLabel(k)])))}
      ${(f.unit || f.diff || f.type || f.s) ? `<a class="btn btn-ghost btn-sm" href="#/t/questions">${I('x')}${tt('مسح الفلاتر', 'Clear filters')}</a>` : ''}<span class="muted small" style="margin-inline-start:auto">${tt(`${list.length} سؤال`, `${list.length} questions`)}</span></div>`;
    const cards = list.length ? `<div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${list.map(x => {
      const n = usedIn(x.id);
      return `<div class="card tm-qcard" data-search="${srch(x.text)}"><div class="card-body"><div class="row wrap gap-6 mb-12">${typeBadge(x.type)}${diffBadge(x.diff)}<span class="tag">${esc(unitName(x.unit))}</span>${marksTag(x.marks)}</div>${qBody(x)}</div>
        <div class="card-foot row between gap-6"><span class="small muted">${n ? tt(`مستخدم في ${n} امتحان`, `Used in ${n} exam${n > 1 ? 's' : ''}`) : tt('مش مستخدم', 'Not used yet')}</span><div class="btn-group"><button class="btn btn-ghost btn-icon btn-sm" data-action="tm-qb-edit" data-id="${x.id}" data-tip="${t('common.edit')}" aria-label="edit">${I('edit')}</button><button class="btn btn-ghost btn-icon btn-sm" data-action="tm-qb-dup" data-id="${x.id}" data-tip="${tt('نسخ', 'Duplicate')}" aria-label="duplicate">${I('copy')}</button><button class="btn btn-ghost btn-icon btn-sm" style="color:var(--danger)" data-action="tm-qb-del" data-id="${x.id}" data-tip="${t('common.delete')}" aria-label="delete">${I('trash')}</button></div></div></div>`;
    }).join('')}</div>` : `<div class="card">${UI.empty({ icon: 'sigma', action: `<a class="btn btn-outline" href="#/t/questions">${tt('مسح الفلاتر', 'Clear filters')}</a>` })}</div>`;
    return { title: tt('بنك الأسئلة', 'Question bank'), html: `${head}${unitStats}<div class="card mb-16">${filters}</div>${cards}` };
  }, 'questions');
  App.action('tm-qb-search', (el) => App.setQuery({ q: el.value.trim() }));
  App.action('tm-qb-add', () => { ED = edFrom(null, { mode: 'bank' }); openEdModal(); });
  App.action('tm-qb-edit', (el) => { const q = DB.q(el.dataset.id); if (!q) return; ED = edFrom(q, { mode: 'bank' }); openEdModal(); });
  App.action('tm-qb-dup', (el) => { const q = DB.q(el.dataset.id); if (!q) return; const c = clone(q); c.id = nextQid(); App.state.qb.push(c); App.save(); App.rerender(); UI.toast(tt('اتعملت نسخة من السؤال', 'Question duplicated'), 'success'); });
  App.action('tm-qb-del', (el) => {
    const q = DB.q(el.dataset.id); if (!q) return; const used = App.state.exams.filter(e => e.qIds.includes(q.id));
    if (used.length) { UI.toast(tt(`السؤال مستخدم في: ${used.map(e => esc(L(e.title))).join('، ')} — شيله منهم الأول`, `Used in: ${used.map(e => esc(L(e.title))).join(', ')} — remove it there first`), 'error'); return; }
    UI.confirm({ title: tt('حذف السؤال؟', 'Delete question?'), body: tt('هيتحذف من بنك الأسئلة نهائيًا.', 'It will be permanently removed from the bank.'), ok: t('common.delete'), danger: true, onOk: () => { App.state.qb = App.state.qb.filter(x => x.id !== q.id); App.save(); App.rerender(); UI.toast(tt('اتحذف السؤال', 'Question deleted'), 'success'); } });
  });
  const genPool = (unit, diff) => App.state.qb.filter(q => (!unit || q.unit === unit) && (!diff || q.diff === diff));
  App.action('tm-gen-open', () => UI.modal({
    title: tt('توليد امتحان عشوائي', 'Generate a random exam'),
    body: `<form data-submit="tm-gen" id="tm-gen-form" novalidate><div class="form-grid">
      ${fld(tt('عدد الأسئلة', 'Number of questions'), `<input class="input" type="number" name="count" min="1" value="5" data-change="tm-gen-live">`, '', '', 'tm-gen-cf')}
      ${fld(tt('الوحدة', 'Unit'), `<select class="select" name="unit" data-change="tm-gen-live">${opt('', tt('كل الوحدات', 'All units'))}${Object.keys(App.state.units).map(u => opt(u, esc(unitName(u)))).join('')}</select>`)}
      ${fld(tt('الصعوبة', 'Difficulty'), `<select class="select" name="diff" data-change="tm-gen-live">${opt('', tt('أي مستوى', 'Any level'))}${Object.keys(DIFF).map(d => opt(d, diffLabel(d))).join('')}</select>`)}
      ${fld(tt('المدة (دقيقة)', 'Duration (min)'), `<input class="input" type="number" name="duration" min="5" value="30">`)}
      </div><div class="small muted" id="tm-gen-avail">${tt(`متاح ${App.state.qb.length} سؤال مطابق`, `${App.state.qb.length} matching questions available`)}</div><div id="tm-gen-err" class="mt-12"></div></form>`,
    foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" type="submit" form="tm-gen-form">${I('zap')}${tt('ولّد الامتحان', 'Generate')}</button>`,
  }));
  App.change('tm-gen-live', (el) => {
    const f = el.form; if (!f) return; const n = genPool(f.unit.value, f.diff.value).length; const c = parseInt(f.count.value, 10) || 0;
    setHTML('tm-gen-avail', `<span style="color:${c > n ? 'var(--danger)' : 'var(--success)'}">${tt(`متاح ${n} سؤال مطابق`, `${n} matching questions available`)}</span>`); setHTML('tm-gen-err', '');
  });
  App.submit('tm-gen', (d) => {
    const count = parseInt(d.count, 10); const pool = genPool(d.unit, d.diff);
    if (!count || count < 1) { invalid('tm-gen-cf'); return; }
    if (pool.length < count) {
      setHTML('tm-gen-err', UI.alert('danger', tt('الأسئلة مش كفاية', 'Not enough questions'), `<span class="small">${tt(`طلبت ${count} سؤال والمتاح بالفلاتر دي ${pool.length} بس. قلل العدد أو وسّع الفلاتر أو ضيف أسئلة للبنك.`, `You asked for ${count} but only ${pool.length} match. Reduce the count, widen filters, or add questions.`)}</span>`));
      UI.toast(tt('مفيش أسئلة كفاية', 'Not enough questions'), 'error'); return;
    }
    const picked = pool.slice().sort(() => Math.random() - .5).slice(0, count).map(q => q.id);
    const u = d.unit ? App.state.units[d.unit] : B('شامل', 'Mixed');
    const e = newExam({ qIds: picked, duration: Math.max(5, parseInt(d.duration, 10) || 30), title: B(`امتحان عشوائي — ${u.ar}`, `Random exam — ${u.en}`) });
    App.state.exams.unshift(e); App.save(); UI.closeModal();
    UI.toast(tt(`اتولّد امتحان بـ ${count} سؤال (${DB.examTotal(e)} درجة) كمسودة`, `Generated a ${count}-question draft (${DB.examTotal(e)} marks)`), 'success'); App.go('#/t/exams/' + e.id + '/builder');
  });

  // =================================================================== PAYMENTS
  const amtCell = (tx) => tx.status === 'paid' ? `<b class="num">${App.money(tx.amount)}</b>`
    : tx.status === 'pending' ? `<span class="num tm-pend" data-tip="${tt('مش محسوب كمدفوع لحد المراجعة', 'Not counted as paid until reviewed')}">${App.money(tx.amount)}</span>`
      : tx.status === 'refunded' ? `<span class="num" style="color:#6D28D9;font-weight:600">−${App.money(tx.amount)}</span>`
        : `<span class="num tm-strike">${App.money(tx.amount)}</span>`;
  const studentRows = (pf) => DB.studentsAt(pf).map(s => {
    const d = DB.dues(s.id);
    return { s, d, required: sum(d, x => x.required), paid: sum(d, x => x.paid), pending: sum(d, x => x.pending), remaining: sum(d, x => x.remaining), last: d.map(x => x.lastPaid).filter(Boolean).sort().pop() || null };
  });
  const METHODS_MANUAL = ['cash', 'instapay', 'vodafone', 'bank', 'wallet'];

  R('/t/payments', (ctx) => {
    const tab = ctx.query.tab || 'overview'; const pend = DB.pendingReceipts().length;
    const head = UI.pageHead({
      title: tt('المدفوعات والأكواد', 'Payments & codes'), sub: tt('كل فلوسك أونلاين وفي السناتر — والمعلّق عمره ما بيتحسب مدفوع.', 'All your money online and at centers — pending is never counted as paid.'),
      actions: `<button class="btn btn-outline" data-action="export">${I('download')}${tt('تصدير', 'Export')}</button><button class="btn btn-primary" data-action="tm-pay-open">${I('plus')}${tt('تسجيل دفعة يدوية', 'Record manual payment')}</button>`,
    });
    const tabs = UI.tabs([
      { key: 'overview', label: tt('نظرة عامة', 'Overview'), icon: 'chart' }, { key: 'transactions', label: tt('العمليات', 'Transactions'), icon: 'list' }, { key: 'dues', label: tt('المستحقات', 'Dues'), icon: 'alert' },
      { key: 'receipts', label: tt('الإيصالات', 'Receipts'), count: pend, icon: 'receipt' }, { key: 'codes', label: tt('الأكواد', 'Codes'), icon: 'ticket' }, { key: 'wallets', label: tt('المحافظ', 'Wallets'), icon: 'wallet' }, { key: 'settlement', label: tt('التسوية مع السناتر', 'Center settlement'), icon: 'building' },
    ], tab);
    const map = { overview: payOverview, transactions: payTx, dues: payDues, receipts: payReceipts, codes: payCodes, wallets: payWallets, settlement: paySettle };
    return { title: tt('المدفوعات', 'Payments'), html: head + tabs + (map[tab] || payOverview)(ctx) };
  }, 'payments');

  // ---------------- overview
  function payOverview() {
    const pf = placeF(); const list = DB.tx({ place: pf }); const rows = studentRows(pf);
    const collected = DB.sumPaid(list); const refunded = DB.sumRefunded(list); const outstanding = sum(rows, r => r.remaining);
    const sales = sum(rows, r => r.required); const pendL = list.filter(x => x.status === 'pending'); const okN = list.filter(x => x.status === 'paid').length; const failN = list.filter(x => x.status === 'failed').length;
    const byMethod = {}; list.filter(x => x.status === 'paid').forEach(x => { byMethod[x.method] = (byMethod[x.method] || 0) + x.amount; });
    const methodBars = Object.keys(byMethod).sort((a, b) => byMethod[b] - byMethod[a]).map(m => ({ label: UI.method(m), value: byMethod[m], display: App.money(byMethod[m]) }));
    const placeBars = ['online', 'c1', 'c2'].map(p => { const v = DB.sumPaid(DB.tx({ place: p })); return { label: `<span><span class="place-dot" style="background:${DB.place(p).color}"></span>${esc(DB.placeName(p))}</span>`, value: v, display: App.money(v), color: DB.place(p).color }; });
    const rev = DB.revenueByMonth(pf).map(x => ({ label: UI.monthLabel(x.m), value: Math.max(0, x.v), tip: `${UI.monthLabel(x.m)}: ${App.money(x.v)}` }));
    const recent = list.slice(0, 6);
    return `<div class="row between wrap gap-12 mb-16">${placeBar()}<span class="muted small">${tt('الأرقام حسب المكان المختار', 'Figures follow the selected place')}</span></div>
      ${DB.pendingReceipts().length ? `<div class="mb-16">${UI.alert('warning', tt(`${DB.pendingReceipts().length} إيصالات مستنية مراجعتك`, `${DB.pendingReceipts().length} receipts waiting for review`), `<span class="small">${tt('الكورس مش بيتفتح للطالب غير بعد القبول.', 'The course only unlocks after approval.')}</span>`, `<a class="btn btn-sm btn-primary" href="#/t/payments?tab=receipts">${tt('راجع الآن', 'Review now')}</a>`)}</div>` : ''}
      <div class="tm-stats">
        ${statBox({ label: tt('إجمالي المبيعات', 'Total sales'), value: App.money(sales), icon: 'trend-up', sub: tt('قيمة كل الاشتراكات', 'Value of all enrollments') })}
        ${statBox({ label: tt('المحصّل', 'Collected'), value: App.money(collected), icon: 'check-circle', tone: 'success', sub: tt(`صافي بعد الاسترداد ${App.money(collected - refunded)}`, `Net of refunds ${App.money(collected - refunded)}`), trend: 12 })}
        ${statBox({ label: tt('المتبقي على الطلاب', 'Outstanding'), value: App.money(outstanding), icon: 'alert', tone: 'danger', sub: tt(`${rows.filter(r => r.remaining > 0).length} طالب`, `${rows.filter(r => r.remaining > 0).length} students`), href: '#/t/payments?tab=dues' })}
        ${statBox({ label: tt('قيد المراجعة', 'Pending review'), value: App.money(sum(pendL, x => x.amount)), icon: 'clock', tone: 'warning', sub: tt(`${pendL.length} عملية — غير محسوبة`, `${pendL.length} transactions — not counted`), href: '#/t/payments?tab=receipts' })}
      </div>
      <div class="tm-stats">
        ${statBox({ label: tt('المسترد', 'Refunded'), value: App.money(refunded), icon: 'refresh', sub: tt(`${list.filter(x => x.status === 'refunded').length} عملية`, `${list.filter(x => x.status === 'refunded').length} transactions`) })}
        ${statBox({ label: tt('عمليات ناجحة', 'Successful'), value: App.num(okN), icon: 'check', tone: 'success' })}
        ${statBox({ label: tt('عمليات فاشلة', 'Failed'), value: App.num(failN), icon: 'x-circle', tone: 'danger', sub: tt('رفض بطاقة / انتهاء مهلة', 'Card declined / timed out') })}
        ${statBox({ label: tt('نسبة التحصيل', 'Collection rate'), value: App.pct(sales ? Math.min(100, collected / sales * 100) : 0), icon: 'percent', tone: 'teal' })}
      </div>
      <div class="split tm-split"><div class="card"><div class="card-head"><h3>${tt('الإيراد الشهري', 'Monthly revenue')}</h3><span class="muted small">${tt('صافي المدفوع بعد الاسترداد', 'Paid net of refunds')}</span></div><div class="card-body">${UI.barChart(rev, { format: App.money })}</div></div>
        <div class="card"><div class="card-head"><h3>${tt('حسب طريقة الدفع', 'By payment method')}</h3></div><div class="card-body">${methodBars.length ? UI.hbars(methodBars) : emptyRow(tt('مفيش مدفوعات هنا', 'No payments here'))}</div></div></div>
      <div class="grid-2 mt-16"><div class="card"><div class="card-head"><h3>${tt('حسب المكان', 'By place')}</h3></div><div class="card-body">${UI.hbars(placeBars)}</div></div>
        <div class="card"><div class="card-head"><h3>${tt('آخر العمليات', 'Latest transactions')}</h3><a class="small" href="#/t/payments?tab=transactions">${tt('عرض الكل', 'View all')}</a></div><div class="card-body" style="padding-top:6px;padding-bottom:6px"><ul class="tm-mini-list">${recent.map(x => `<li style="cursor:pointer" data-action="tm-tx-view" data-id="${x.id}">${UI.stuAvatar(stu(x.studentId), 'sm')}<span class="grow"><b class="small" style="display:block">${sName(x.studentId)}</b><small class="muted">${UI.methodLabel(x.method)} · ${App.ago(x.date)}</small></span>${amtCell(x)} ${UI.badge(x.status)}</li>`).join('') || emptyRow(tt('مفيش عمليات', 'No transactions'))}</ul></div></div></div>`;
  }

  // ---------------- manual payment
  const courseOptsFor = (sid, sel) => { const s = stu(sid); const ids = s.enrollments.map(e => e.courseId); const cs = ids.length ? ids.map(id => DB.course(id)).filter(Boolean) : DB.courses().filter(c => c.status === 'published'); return cs.map(c => opt(c.id, esc(L(c.title)), c.id === sel)).join(''); };
  const dueFor = (sid, cid) => (DB.dues(sid).find(x => x.courseId === cid)) || null;
  const couponCheck = (code, amount) => {
    const c = App.state.coupons.find(x => x.code.toUpperCase() === String(code || '').trim().toUpperCase());
    if (!c) return { err: tt('الكوبون ده مش موجود', 'Coupon not found') };
    if (c.expires < App.state.today) return { err: tt('الكوبون منتهي', 'Coupon expired') };
    if (c.uses >= c.limit) return { err: tt('الكوبون وصل للحد الأقصى', 'Coupon usage limit reached') };
    return { c, disc: c.pct ? Math.round(amount * c.pct / 100) : Math.min(amount, c.amount) };
  };
  const paySummary = () => {
    const sid = val('tm-pay-stu'), cid = val('tm-pay-course'); const amount = parseFloat(val('tm-pay-amount')) || 0; const code = val('tm-pay-coupon').trim();
    const d = dueFor(sid, cid); const cp = code ? couponCheck(code, amount) : null; const disc = cp && !cp.err ? cp.disc : 0;
    setHTML('tm-pay-due', d ? tt(`المطلوب ${App.money(d.required)} · مدفوع ${App.money(d.paid)} · متبقي <b>${App.money(d.remaining)}</b>${d.pending ? ` · <span class="tm-pend">${App.money(d.pending)} قيد المراجعة</span>` : ''}`, `Required ${App.money(d.required)} · paid ${App.money(d.paid)} · remaining <b>${App.money(d.remaining)}</b>${d.pending ? ` · <span class="tm-pend">${App.money(d.pending)} pending</span>` : ''}`) : '');
    setHTML('tm-pay-coupon-msg', !code ? '' : cp.err ? `<span style="color:var(--danger)">${cp.err}</span>` : `<span style="color:var(--success)">${I('check').replace('<svg', '<svg style="width:13px;height:13px;vertical-align:-2px"')} ${cp.c.pct ? cp.c.pct + '%' : App.money(cp.c.amount)} ${tt('خصم', 'off')} = ${App.money(disc)}</span>`);
    const after = d ? Math.max(0, d.remaining - amount) : 0;
    setHTML('tm-pay-sum', `<dl class="kv small"><dt>${tt('يتخصم من المستحق', 'Settles')}</dt><dd class="num">${App.money(amount)}</dd>${disc ? `<dt>${tt('خصم كوبون', 'Coupon discount')}</dt><dd class="num" style="color:var(--success)">−${App.money(disc)}</dd>` : ''}<dt><b>${tt('المبلغ المستلم فعليًا', 'Amount received')}</b></dt><dd class="num"><b>${App.money(Math.max(0, amount - disc))}</b></dd><dt>${tt('المتبقي بعدها', 'Remaining after')}</dt><dd class="num">${App.money(after)}${d && amount > 0 && amount < d.remaining ? ` <span class="badge b-info no-dot">${tt('دفعة جزئية', 'Partial')}</span>` : ''}</dd></dl>`);
  };
  const payModal = (pre = {}) => {
    const sid = pre.studentId || 's3'; const s = stu(sid); const cid = pre.courseId || (s.enrollments[0] || {}).courseId || 'co1'; const d = dueFor(sid, cid);
    UI.modal({
      title: tt('تسجيل دفعة يدوية', 'Record a manual payment'), size: 'lg',
      body: `<form data-submit="tm-pay-record" id="tm-pay-form" novalidate><div class="form-grid">
        ${fld(tt('الطالب', 'Student'), `<select class="select" name="studentId" id="tm-pay-stu" data-change="tm-pay-stu">${App.state.students.slice().sort((a, b) => L(a.name).localeCompare(L(b.name))).map(x => opt(x.id, esc(L(x.name)) + (DB.totalDue(x.id) ? ` — ${tt('عليه', 'owes')} ${App.money(DB.totalDue(x.id))}` : ''), x.id === sid)).join('')}</select>`)}
        ${fld(tt('الكورس', 'Course'), `<select class="select" name="courseId" id="tm-pay-course" data-change="tm-pay-calc">${courseOptsFor(sid, cid)}</select>`)}
        <div class="full small muted mb-12" id="tm-pay-due"></div>
        ${fld(tt('المبلغ (ج.م)', 'Amount (EGP)'), `<input class="input num" type="number" min="1" name="amount" id="tm-pay-amount" value="${d && d.remaining ? d.remaining : ''}" data-change="tm-pay-calc">`, tt('ممكن تسجل دفعة جزئية.', 'Partial payments are allowed.'), '', 'tm-pay-af', tt('أدخل مبلغ أكبر من صفر', 'Enter an amount above zero'))}
        ${fld(tt('طريقة الدفع', 'Method'), `<select class="select" name="method" id="tm-pay-method" data-change="tm-pay-calc">${METHODS_MANUAL.map(m => opt(m, UI.methodLabel(m), m === 'cash')).join('')}</select>`, '', '', 'tm-pay-mf', tt('رصيد المحفظة مش كفاية', 'Not enough wallet balance'))}
        ${fld(tt('المكان', 'Place'), `<select class="select" name="place" id="tm-pay-place">${['online', 'c1', 'c2'].map(p => opt(p, esc(DB.placeName(p)), p === s.place)).join('')}</select>`)}
        ${fld(tt('كوبون خصم (اختياري)', 'Coupon (optional)'), `<div class="input-group"><input class="input mono" name="coupon" id="tm-pay-coupon" placeholder="SAVE10" data-change="tm-pay-calc" style="text-transform:uppercase"><button type="button" class="btn btn-ghost" data-action="tm-pay-calc">${tt('تطبيق', 'Apply')}</button></div><div class="small mt-4" id="tm-pay-coupon-msg"></div>`)}
        ${fld(tt('ملاحظة', 'Note'), `<input class="input" name="note" placeholder="${tt('مثال: القسط التاني', 'e.g. Second instalment')}">`, '', 'full')}
        <div class="full card card-pad mb-12" style="background:var(--surface-2)" id="tm-pay-sum"></div>
        <label class="check full"><input type="checkbox" name="wa" checked>${tt('ابعت إيصال على واتساب لولي الأمر', 'Send a WhatsApp receipt to the parent')}</label>
      </div></form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" type="submit" form="tm-pay-form">${I('check')}${tt('تسجيل الدفعة', 'Record payment')}</button>`,
      onOpen: () => paySummary(),
    });
  };
  App.action('tm-pay-open', (el) => payModal({ studentId: el.dataset.sid, courseId: el.dataset.cid }));
  App.action('tm-pay-calc', () => paySummary());
  App.change('tm-pay-calc', () => paySummary());
  App.change('tm-pay-stu', (el) => {
    const s = stu(el.value); const cid = (s.enrollments[0] || {}).courseId; setHTML('tm-pay-course', courseOptsFor(s.id, cid));
    const d = dueFor(s.id, cid); const a = document.getElementById('tm-pay-amount'); if (a) a.value = d && d.remaining ? d.remaining : '';
    const p = document.getElementById('tm-pay-place'); if (p) p.value = s.place; paySummary();
  });
  App.submit('tm-pay-record', (d) => {
    const s = DB.student(d.studentId); const amount = parseFloat(d.amount); let ok = true;
    invalid('tm-pay-af', false); invalid('tm-pay-mf', false);
    if (!s || !d.courseId) { UI.toast(tt('اختار الطالب والكورس', 'Choose a student and course'), 'error'); return; }
    if (!amount || amount <= 0) { invalid('tm-pay-af'); ok = false; }
    const cp = d.coupon && String(d.coupon).trim() ? couponCheck(d.coupon, amount || 0) : null;
    if (cp && cp.err) { UI.toast(cp.err, 'error'); ok = false; }
    const disc = cp && !cp.err ? cp.disc : 0; const paid = Math.max(0, (amount || 0) - disc);
    if (d.method === 'wallet' && s.wallet < paid) { invalid('tm-pay-mf'); ok = false; }
    if (!ok) return;
    const date = NOW(); const place = d.place || s.place; const note = String(d.note || '').trim();
    if (paid > 0) App.state.transactions.unshift({ id: nextTx(), studentId: s.id, courseId: d.courseId, place, currency: 'EGP', amount: paid, method: d.method || 'cash', status: 'paid', date, by: 't1', note: note ? B(note, note) : undefined });
    if (disc) { App.state.transactions.unshift({ id: nextTx(), studentId: s.id, courseId: d.courseId, place, currency: 'EGP', amount: disc, method: 'coupon', status: 'paid', date, by: 't1', note: B(`كوبون ${cp.c.code}`, `Coupon ${cp.c.code}`) }); cp.c.uses++; }
    if (d.method === 'wallet' && paid) { s.wallet -= paid; s.walletMoves.unshift({ date, type: 'purchase', amount: -paid, note: B(`دفع ${L(DB.course(d.courseId).title)}`, `Paid ${DB.course(d.courseId).title.en}`) }); }
    if (d.wa) App.state.waLog.unshift({ id: DB.uid('wl'), at: date, templateId: 'w2', to: s.id, status: 'sent' });
    App.save(); UI.closeModal(); App.rerender();
    const rem = (dueFor(s.id, d.courseId) || {}).remaining || 0;
    UI.toast(tt(`اتسجل ${App.money(amount)} لـ ${esc(L(s.name))} — المتبقي ${App.money(rem)}`, `Recorded ${App.money(amount)} for ${esc(L(s.name))} — remaining ${App.money(rem)}`), 'success');
  });

  // ---------------- transactions
  function payTx(ctx) {
    const q = ctx.query; const pf = placeF();
    const all = DB.tx({ place: pf }).filter(x => (!q.st || x.status === q.st) && (!q.m || x.method === q.m));
    const s = (q.s || '').toLowerCase(); const list = s ? all.filter(x => srch(x.id, stu(x.studentId).name).includes(s)) : all;
    const shown = list.slice(0, 40);
    const methods = Array.from(new Set(App.state.transactions.map(x => x.method)));
    const sel = (k, items, cur) => `<select class="select" data-change="tm-qf" data-k="${k}">${items.map(([v, l]) => opt(v, l, cur === v)).join('')}</select>`;
    return `<div class="card"><div class="toolbar"><div class="search">${I('search')}<input class="input" value="${esc(q.s || '')}" placeholder="${tt('رقم العملية أو اسم الطالب… (Enter)', 'Transaction ID or student… (Enter)')}" data-enter="tm-tx-search" data-change="tm-live" data-scope="#tm-tx-tbl tbody tr"></div>
      ${sel('st', [['', tt('كل الحالات', 'All statuses')], ['paid', UI.statusLabel('paid')], ['pending', UI.statusLabel('pending')], ['failed', UI.statusLabel('failed')], ['refunded', UI.statusLabel('refunded')]], q.st || '')}
      ${sel('m', [['', tt('كل الطرق', 'All methods')]].concat(methods.map(m => [m, UI.methodLabel(m)])), q.m || '')}
      <select class="select" data-change="set-place">${['all', 'online', 'c1', 'c2'].map(p => opt(p, p === 'all' ? tt('كل الأماكن', 'All places') : esc(DB.placeName(p)), pf === p)).join('')}</select>
      <span class="muted small" style="margin-inline-start:auto">${tt(`${list.length} عملية · مدفوع ${App.money(DB.sumPaid(list))}`, `${list.length} transactions · paid ${App.money(DB.sumPaid(list))}`)}</span></div>
      <div id="tm-tx-tbl">${UI.table({
        rows: shown, empty: UI.empty({ icon: 'list', title: tt('مفيش عمليات مطابقة', 'No matching transactions') }),
        cols: [
          { label: tt('رقم العملية', 'ID'), render: x => `<span class="mono small" data-search-src="${srch(x.id, stu(x.studentId).name)}">${x.id}</span>` },
          { label: tt('الطالب', 'Student'), main: true, render: x => stuCell(x.studentId) },
          { label: tt('الكورس', 'Course'), render: x => `<span class="small">${cTitle(x.courseId)}</span>` },
          { label: t('common.amount'), render: amtCell },
          { label: tt('الطريقة', 'Method'), render: x => UI.method(x.method) },
          { label: tt('المكان', 'Place'), render: x => UI.placeChip(x.place) },
          { label: tt('سجّلها', 'Recorded by'), render: x => `<span class="small">${esc(DB.actorName(x.by))}</span>` },
          { label: t('common.date'), render: x => `<span class="small">${App.datetime(x.date)}</span>` },
          { label: t('common.status'), render: x => UI.badge(x.status) },
          { label: '', render: x => `<button class="btn btn-sm btn-ghost" data-action="tm-tx-view" data-id="${x.id}">${I('eye')}${tt('التفاصيل', 'Details')}</button>` },
        ],
      })}</div>${list.length > 40 ? UI.pagination(40, list.length) : ''}</div>`;
  }
  App.action('tm-tx-search', (el) => App.setQuery({ s: el.value.trim() }));
  const refundsOf = (id) => App.state.transactions.filter(x => x.refundOf === id);
  const txModal = (id) => {
    const x = App.state.transactions.find(y => y.id === id); if (!x) return; const s = stu(x.studentId); const me = DB.me();
    const refundable = x.amount - sum(refundsOf(id), r => r.amount);
    const rc = App.state.receipts.find(r => r.txId === id || (x.receiptId && r.id === x.receiptId));
    UI.modal({
      title: `${tt('تفاصيل العملية', 'Transaction details')} · <span class="mono">${x.id}</span>`,
      body: `<div class="tm-rcpt"><div class="tm-rcpt-top" style="background:linear-gradient(135deg,${me.theme.primary},${me.theme.secondary})"><span class="avatar" style="background:rgba(255,255,255,.2)">${esc(me.initials)}</span><div class="grow"><b style="display:block">${esc(L(me.platform))}</b><small style="opacity:.85">${tt('إيصال دفع', 'Payment receipt')} · ${x.id}</small></div></div>
        <div class="tm-rcpt-amt"><div class="v num" style="${x.status === 'pending' ? 'color:var(--warning)' : x.status === 'failed' ? 'color:var(--muted);text-decoration:line-through' : x.status === 'refunded' ? 'color:#6D28D9' : ''}">${x.status === 'refunded' ? '−' : ''}${App.money(x.amount)}</div><div class="mt-8">${UI.badge(x.status)}</div></div>
        <div class="card-body"><dl class="kv"><dt>${t('common.student')}</dt><dd>${esc(L(s.name))} <span class="muted small ltr">${App.phoneMask(s.phone)}</span></dd><dt>${tt('الكورس', 'Course')}</dt><dd>${cTitle(x.courseId)}</dd><dt>${tt('الطريقة', 'Method')}</dt><dd>${UI.method(x.method)}</dd><dt>${tt('المكان', 'Place')}</dt><dd>${UI.placeChip(x.place)}</dd><dt>${tt('سجّلها', 'Recorded by')}</dt><dd>${esc(DB.actorName(x.by))}</dd><dt>${t('common.date')}</dt><dd>${App.datetime(x.date)}</dd>${x.period ? `<dt>${tt('الشهر', 'Period')}</dt><dd>${UI.monthLabel(x.period)} ${x.period.slice(0, 4)}</dd>` : ''}${x.note ? `<dt>${tt('ملاحظة', 'Note')}</dt><dd>${esc(L(x.note))}</dd>` : ''}${rc ? `<dt>${tt('الإيصال', 'Receipt')}</dt><dd class="mono">${rc.id} ${UI.badge(rc.status)}</dd>` : ''}${x.refundOf ? `<dt>${tt('استرداد لعملية', 'Refund of')}</dt><dd class="mono">${x.refundOf}</dd>` : ''}</dl></div></div>
        ${x.status === 'pending' ? `<div class="mt-12">${UI.alert('warning', tt('معلّقة — مش محسوبة كمدفوعة', 'Pending — not counted as paid'), `<span class="small">${tt('الكورس هيتفتح للطالب بعد مراجعة الإيصال وقبوله.', 'The course unlocks after the receipt is reviewed and approved.')}</span>`, rc ? `<button class="btn btn-sm btn-primary" data-action="tm-rc-open" data-id="${rc.id}">${tt('راجع الإيصال', 'Review receipt')}</button>` : '')}</div>` : ''}
        ${x.status === 'failed' ? `<div class="mt-12">${UI.alert('danger', tt('العملية فشلت', 'Payment failed'), `<span class="small">${esc(L(x.note) || tt('لم يتم خصم أي مبلغ.', 'No money was taken.'))}</span>`)}</div>` : ''}
        ${refundsOf(id).length ? `<div class="mt-12">${UI.alert('neutral', tt('تم استرداد جزء/كل المبلغ', 'Refund issued'), `<span class="small">${refundsOf(id).map(r => `${App.money(r.amount)} · ${App.dateShort(r.date)} · ${esc(L(r.note))}`).join('<br>')}</span>`)}</div>` : ''}`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button><button class="btn btn-outline" data-action="tm-simulated" data-msg="${tt('الإيصال اتبعت للطباعة (محاكاة)', 'Receipt sent to printer (simulated)')}">${I('print')}${tt('طباعة', 'Print')}</button>${x.status === 'paid' ? `<button class="btn btn-wa" data-action="tm-simulated" data-msg="${tt('الإيصال اتبعت على واتساب لولي الأمر', 'Receipt sent to the parent on WhatsApp')}">${I('whatsapp')}${tt('إرسال', 'Send')}</button>` : ''}${x.status === 'paid' && refundable > 0 && x.method !== 'coupon' ? `<button class="btn btn-danger-soft" data-action="tm-tx-refund" data-id="${x.id}">${I('refresh')}${tt('استرداد', 'Refund')}</button>` : ''}`,
    });
  };
  App.action('tm-tx-view', (el) => txModal(el.dataset.id));
  App.action('tm-tx-refund', (el) => {
    const x = App.state.transactions.find(y => y.id === el.dataset.id); if (!x) return; const max = x.amount - sum(refundsOf(x.id), r => r.amount);
    UI.modal({
      title: `${tt('استرداد', 'Refund')} · ${x.id}`, size: 'sm',
      body: `<form data-submit="tm-refund" data-id="${x.id}" id="tm-rf-form" novalidate>${fld(tt('المبلغ المسترد', 'Refund amount'), `<input class="input num" type="number" name="amount" min="1" max="${max}" value="${max}">`, tt(`الحد الأقصى ${App.money(max)}`, `Max ${App.money(max)}`), '', 'tm-rf-a', tt('مبلغ غير صالح', 'Invalid amount'))}
        ${fld(tt('السبب', 'Reason'), `<select class="select" name="preset">${[tt('طلب الطالب خلال 7 أيام', 'Student request within 7 days'), tt('دفع مرتين', 'Paid twice'), tt('الكورس اتلغى', 'Course cancelled'), tt('سبب آخر', 'Other')].map(r => opt(r, r)).join('')}</select><textarea class="textarea mt-8" name="reason" rows="2" placeholder="${tt('تفاصيل السبب (مطلوب)', 'Reason details (required)')}"></textarea>`, '', '', 'tm-rf-r', tt('اكتب سبب الاسترداد', 'Enter a refund reason'))}
        ${UI.alert('warning', tt('الاسترداد مش بيتلغي', 'Refunds cannot be undone'), `<span class="small">${tt('المبلغ هيرجع بنفس طريقة الدفع وهيتسجل في السجل.', 'Money returns via the original method and is logged.')}</span>`)}</form>`,
      foot: `<button class="btn btn-ghost" data-action="tm-tx-view" data-id="${x.id}">${t('common.back')}</button><button class="btn btn-danger" type="submit" form="tm-rf-form">${tt('متابعة', 'Continue')}</button>`,
    });
  });
  App.submit('tm-refund', (d, form) => {
    const x = App.state.transactions.find(y => y.id === (form && form.dataset ? form.dataset.id : '')); if (!x) return;
    const max = x.amount - sum(refundsOf(x.id), r => r.amount); const a = parseFloat(d.amount); const reason = String(d.reason || '').trim(); let ok = true;
    if (!a || a <= 0 || a > max) { invalid('tm-rf-a'); ok = false; } if (!reason) { invalid('tm-rf-r'); ok = false; } if (!ok) return;
    const full = `${d.preset || ''} — ${reason}`;
    UI.confirm({
      title: tt('تأكيد الاسترداد', 'Confirm refund'), danger: true, ok: tt(`استرداد ${App.money(a)}`, `Refund ${App.money(a)}`),
      body: tt(`هيتم استرداد ${App.money(a)} لـ ${sName(x.studentId)}. السبب: ${esc(full)}`, `${App.money(a)} will be refunded to ${sName(x.studentId)}. Reason: ${esc(full)}`),
      onOk: () => { App.state.transactions.unshift({ id: nextTx(), studentId: x.studentId, courseId: x.courseId, place: x.place, currency: 'EGP', amount: a, method: x.method, status: 'refunded', date: NOW(), by: 't1', note: B(full, full), refundOf: x.id }); App.save(); App.rerender(); UI.toast(tt(`تم استرداد ${App.money(a)}`, `${App.money(a)} refunded`), 'success'); },
    });
  });

  // ---------------- dues
  function payDues() {
    const pf = placeF(); const rows = studentRows(pf).filter(r => r.remaining > 0).sort((a, b) => b.remaining - a.remaining);
    const pendingSum = sum(rows, r => r.pending);
    return `<div class="row between wrap gap-12 mb-16">${placeBar()}<button class="btn btn-wa" data-action="tm-due-bulk" ${rows.length ? '' : 'disabled'}>${I('whatsapp')}${tt(`تذكير جماعي (${rows.length})`, `Bulk reminder (${rows.length})`)}</button></div>
      <div class="tm-stats">${statBox({ label: tt('طلاب عليهم مستحقات', 'Students owing'), value: rows.length, icon: 'users', tone: 'danger' })}${statBox({ label: tt('إجمالي المتبقي', 'Total remaining'), value: App.money(sum(rows, r => r.remaining)), icon: 'alert', tone: 'danger' })}${statBox({ label: tt('قيد المراجعة منهم', 'Of which pending review'), value: App.money(pendingSum), icon: 'clock', tone: 'warning', sub: tt('إيصالات لسه ما اتراجعتش', 'Receipts not yet reviewed') })}${statBox({ label: tt('مدفوع جزئيًا', 'Partially paid'), value: rows.filter(r => r.paid > 0).length, icon: 'percent', tone: 'teal' })}</div>
      <div class="card"><div class="toolbar"><div class="search">${I('search')}<input class="input" placeholder="${tt('ابحث باسم الطالب…', 'Search student…')}" data-change="tm-live" data-scope="#tm-dues-tbl tbody tr"></div></div><div id="tm-dues-tbl">${UI.table({
      rows, empty: UI.empty({ icon: 'check-circle', title: tt('مفيش مستحقات 🎉', 'No dues 🎉'), text: tt('كل الطلاب في المكان ده دافعين.', 'Everyone at this place is paid up.') }),
      cols: [
        { label: t('common.student'), main: true, render: r => `<span hidden>${srch(r.s.name)}</span>${stuCell(r.s.id, r.d.filter(x => x.remaining > 0).map(x => esc(L(x.course.title))).join('، '))}` },
        { label: tt('المطلوب', 'Required'), render: r => `<span class="num">${App.money(r.required)}</span>` },
        { label: tt('المدفوع', 'Paid'), render: r => `<span class="num">${App.money(r.paid)}</span>` },
        { label: tt('قيد المراجعة', 'Pending'), render: r => r.pending ? `<span class="badge b-warning" data-tip="${tt('إيصال مرفوع ومستني مراجعة — مش محسوب', 'Receipt uploaded, awaiting review — not counted')}">${I('clock')}${App.money(r.pending)}</span>` : '<span class="muted">—</span>' },
        { label: tt('المتبقي', 'Remaining'), render: r => `<b class="num" style="color:var(--danger)">${App.money(r.remaining)}</b>` },
        { label: tt('آخر دفعة', 'Last payment'), render: r => `<span class="small">${r.last ? App.date(r.last) : tt('لم يدفع', 'Never')}</span>` },
        { label: t('common.status'), render: r => UI.badge(DB.payStatus(r.s.id)) },
        { label: '', render: r => `<div class="btn-group"><button class="btn btn-sm btn-outline" data-action="tm-due-remind" data-id="${r.s.id}">${I('whatsapp')}${tt('تذكير', 'Remind')}</button><button class="btn btn-sm btn-soft" data-action="tm-pay-open" data-sid="${r.s.id}" data-cid="${(r.d.find(x => x.remaining > 0) || {}).courseId || ''}">${I('cash')}${tt('تحصيل', 'Collect')}</button></div>` },
      ],
    })}</div></div>`;
  }
  const dueVars = (sid) => { const s = stu(sid); const d = DB.dues(sid).filter(x => x.remaining > 0); return { parent_relation: L(s.parent.relation), student_name: L(s.name), course: d.map(x => L(x.course.title)).join(' + ') || '—', amount: App.money(DB.totalDue(sid)), pay_link: DB.siteUrl(DB.me()) + '/pay', teacher: L(DB.me().short) }; };
  App.action('tm-due-remind', (el) => {
    const s = stu(el.dataset.id); const tpl = waTpl('w1'); const pending = sum(DB.dues(s.id), x => x.pending);
    UI.modal({
      title: tt('تذكير بالمستحقات على واتساب', 'WhatsApp payment reminder'),
      body: `${pending ? `<div class="mb-12">${UI.alert('warning', tt(`${esc(L(s.name))} رافع إيصال بـ ${App.money(pending)} لسه ما اتراجعش`, `${esc(L(s.name))} has a ${App.money(pending)} receipt awaiting review`), `<span class="small">${tt('يفضل تراجع الإيصال الأول عشان التذكير ميضايقش ولي الأمر.', 'Consider reviewing it first so the reminder doesn’t confuse the parent.')}</span>`, `<button class="btn btn-sm btn-outline" data-action="tm-go" data-href="#/t/payments?tab=receipts">${tt('راجع الإيصال', 'Review receipt')}</button>`)}</div>` : ''}
        <div class="tm-wa-head">${UI.avatar(s.name, '#128C7E', 'sm')}<div><b class="small" style="display:block">${tt('ولي أمر', 'Parent of')} ${esc(L(s.name))}</b><small class="ltr" style="opacity:.8">${esc(s.parent.phone)}</small></div></div><div class="wa-chat">${UI.waBubble(fill(L(tpl.body), dueVars(s.id)))}</div><div id="tm-send-prog" class="mt-12"></div>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-wa" data-action="tm-due-send" data-ids="${s.id}">${I('send')}${tt('إرسال', 'Send')}</button>`,
    });
  });
  App.action('tm-due-bulk', () => {
    const rows = studentRows(placeF()).filter(r => r.remaining > 0); const skip = rows.filter(r => r.pending > 0); const tpl = waTpl('w1'); const first = rows.find(r => !r.pending) || rows[0];
    if (!rows.length) return;
    UI.modal({
      title: tt('تذكير جماعي بالمستحقات', 'Bulk payment reminder'), size: 'lg',
      body: `<div class="grid-2"><div class="col gap-12"><div><div class="muted small">${tt('هيتبعت لـ', 'Will be sent to')}</div><div class="tm-big" id="tm-bulk-n">${rows.length - skip.length}</div><div class="small muted">${tt('ولي أمر', 'parents')} · ${tt('إجمالي', 'total')} ${App.money(sum(rows, r => r.remaining))}</div></div>
        <label class="check"><input type="checkbox" id="tm-bulk-skip" checked data-change="tm-bulk-skip" data-all="${rows.length}" data-skip="${skip.length}">${tt(`استبعد ${skip.length} عندهم إيصال قيد المراجعة`, `Skip ${skip.length} with a receipt under review`)}</label>
        ${UI.alert('neutral', tt('قالب «تذكير بالمستحقات»', '“Payment reminder” template'), `<span class="small">${tt('كل رسالة بتتملي ببيانات الطالب والمبلغ.', 'Each message is filled with the student’s data and amount.')}</span>`)}<div id="tm-send-prog"></div></div>
        <div><div class="tm-wa-head">${UI.avatar(first.s.name, '#128C7E', 'sm')}<b class="small">${tt('مثال:', 'Sample:')} ${esc(L(first.s.name))}</b></div><div class="wa-chat">${UI.waBubble(fill(L(tpl.body), dueVars(first.s.id)))}</div></div></div>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-wa" data-action="tm-due-send" data-bulk="1" data-ids="${rows.map(r => r.s.id).join(',')}" data-skipids="${skip.map(r => r.s.id).join(',')}">${I('send')}${tt('إرسال الكل', 'Send all')}</button>`,
    });
  });
  App.change('tm-bulk-skip', (el) => setHTML('tm-bulk-n', el.checked ? (+el.dataset.all - +el.dataset.skip) : el.dataset.all));
  App.action('tm-due-send', (el) => {
    let ids = el.dataset.ids.split(',').filter(Boolean);
    if (el.dataset.bulk) { const sk = document.getElementById('tm-bulk-skip'); if (!sk || sk.checked) { const skip = (el.dataset.skipids || '').split(','); ids = ids.filter(i => !skip.includes(i)); } }
    runSend(ids, 'w1', el, () => setTimeout(UI.closeModal, 1100));
  });

  // ---------------- receipts
  const nameMatch = (r, s) => {
    if (/^\d/.test(r.sender)) return r.sender.replace(/\D/g, '') === s.phone.replace(/\D/g, '');
    const toks = s.name.en.toUpperCase().split(/[\s-]+/); return toks.filter(tk => r.sender.toUpperCase().includes(tk)).length >= Math.min(2, toks.length);
  };
  function payReceipts() {
    const pend = DB.pendingReceipts(); const hist = App.state.receipts.filter(r => r.status !== 'pending').sort((a, b) => (b.reviewedAt || b.date).localeCompare(a.reviewedAt || a.date));
    const cfg = App.state.tmPayMethods;
    const queue = pend.length ? `<div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(290px,1fr))">${pend.map(r => {
      const s = stu(r.studentId); const mism = r.amount !== r.expected;
      return `<div class="card hoverable" data-action="tm-rc-open" data-id="${r.id}"><div class="card-body tm-rc">
        <div class="row between">${stuCell(s.id, App.ago(r.date))}<span class="mono small muted">${r.id}</span></div>
        <div class="row between"><div><div class="tm-rc-amt">${App.money(r.amount)}</div><div class="small muted">${tt('المطلوب', 'Expected')} ${App.money(r.expected)} · ${cTitle(r.courseId)}</div></div>${UI.method(r.method)}</div>
        <div class="chips">${UI.badge('pending')}${mism ? `<span class="badge b-warning">${I('alert')}${tt(`المبلغ مختلف: ${r.amount} بدل ${r.expected}`, `Amount differs: ${r.amount} vs ${r.expected}`)}</span>` : ''}${r.duplicateOf ? `<span class="badge b-danger">${I('copy')}${tt(`احتمال تكرار لـ ${r.duplicateOf}`, `Possible duplicate of ${r.duplicateOf}`)}</span>` : ''}</div>
      </div><div class="card-foot"><button class="btn btn-primary btn-sm btn-block">${I('eye')}${tt('مراجعة الإيصال', 'Review receipt')}</button></div></div>`;
    }).join('')}</div>` : `<div class="card">${UI.empty({ icon: 'check-circle', title: tt('مفيش إيصالات مستنية 🎉', 'All caught up 🎉'), text: tt('أي إيصال جديد الطالب يرفعه هيظهر هنا وهيوصلك إشعار.', 'New receipts students upload appear here, and you get notified.') })}</div>`;
    return `${cfg && !cfg.manualReview ? `<div class="mb-16">${UI.alert('info', tt('المراجعة اليدوية متوقفة', 'Manual review is off'), `<span class="small">${tt('الإيصالات بتتقبل تلقائيًا — غيّرها من إعدادات الدفع.', 'Receipts are auto-approved — change it in payment settings.')}</span>`)}</div>` : ''}
      <div class="section-title" style="margin-top:0"><h2>${tt('في انتظار المراجعة', 'Waiting for review')} <span class="muted">(${pend.length})</span></h2><span class="small muted">${tt('القبول بيفتح الكورس للطالب فورًا', 'Approving unlocks the course instantly')}</span></div>${queue}
      <div class="section-title"><h2>${tt('سجل المراجعات', 'Review history')}</h2></div>
      <div class="card">${UI.table({
        rows: hist, empty: UI.empty({ icon: 'receipt', title: tt('مفيش مراجعات سابقة', 'No reviews yet') }),
        cols: [{ label: tt('الإيصال', 'Receipt'), render: r => `<span class="mono small">${r.id}</span>` }, { label: t('common.student'), main: true, render: r => stuCell(r.studentId) }, { label: t('common.amount'), render: r => `<span class="num">${App.money(r.amount)}</span>${r.amount !== r.expected ? ` <small class="muted">/ ${App.money(r.expected)}</small>` : ''}` }, { label: tt('الطريقة', 'Method'), render: r => UI.method(r.method) }, { label: t('common.status'), render: r => UI.badge(r.status) }, { label: tt('راجعه', 'Reviewed by'), render: r => `<span class="small">${esc(DB.actorName(r.reviewedBy))}</span>` }, { label: t('common.date'), render: r => `<span class="small">${App.datetime(r.reviewedAt || r.date)}</span>` }, { label: tt('السبب', 'Reason'), render: r => r.reason ? `<span class="small">${esc(L(r.reason))}</span>` : '<span class="muted">—</span>' }],
      })}</div>`;
  }
  const rcModal = (id) => {
    const r = App.state.receipts.find(x => x.id === id); if (!r) return; const s = stu(r.studentId); const dup = r.duplicateOf ? App.state.receipts.find(x => x.id === r.duplicateOf) : null;
    const diff = r.amount - r.expected; const match = nameMatch(r, s); const g = s.groups[0] && DB.group(s.groups[0]);
    if (r.status !== 'pending') { UI.modal({ title: r.id, body: `${UI.receiptImage(r)}<div class="text-center mt-12">${UI.badge(r.status)}</div>`, foot: `<button class="btn btn-primary" data-action="close-modal">${t('common.close')}</button>` }); return; }
    UI.modal({
      title: `${tt('مراجعة إيصال', 'Review receipt')} · <span class="mono">${r.id}</span>`, size: 'xl',
      body: `<div class="tm-rc-grid"><div><div class="tm-rc-img">${UI.receiptImage(r)}</div><div class="row gap-6 mt-8" style="justify-content:center"><button class="btn btn-sm btn-ghost" data-action="tm-simulated" data-type="info" data-msg="${tt('تكبير الصورة (محاكاة)', 'Zoom image (simulated)')}">${I('maximize')}${tt('تكبير', 'Zoom')}</button><button class="btn btn-sm btn-ghost" data-action="tm-simulated" data-msg="${tt('تم تنزيل الصورة (محاكاة)', 'Image downloaded (simulated)')}">${I('download')}${tt('تنزيل', 'Download')}</button></div></div>
        <div class="col gap-16">
          ${diff ? UI.alert('warning', tt(`المبلغ المحوّل ${diff < 0 ? 'أقل' : 'أكتر'} من المطلوب بـ ${App.money(Math.abs(diff))}`, `Amount sent is ${App.money(Math.abs(diff))} ${diff < 0 ? 'less' : 'more'} than expected`), `<span class="small">${diff < 0 ? tt(`لو قبلته هيتسجل ${App.money(r.amount)} كدفعة جزئية ويفضل على الطالب ${App.money(-diff)}.`, `If approved, ${App.money(r.amount)} is recorded as a partial payment and ${App.money(-diff)} stays due.`) : tt('الزيادة هتتسجل في محفظة الطالب.', 'The extra goes to the student wallet.')}</span>`) : ''}
          ${dup ? UI.alert('danger', tt('احتمال إيصال مكرر', 'Possible duplicate receipt'), `<span class="small">${tt(`نفس رقم المرجع ${esc(r.ref)} اتقبل قبل كده في ${dup.id} يوم ${App.date(dup.reviewedAt || dup.date)} بواسطة ${esc(DB.actorName(dup.reviewedBy))}.`, `Same reference ${esc(r.ref)} was already approved as ${dup.id} on ${App.date(dup.reviewedAt || dup.date)} by ${esc(DB.actorName(dup.reviewedBy))}.`)}</span>`) : ''}
          <div class="tm-cmp"><div><div class="muted small">${tt('المطلوب', 'Expected')}</div><div class="v">${App.money(r.expected)}</div><div class="small muted">${cTitle(r.courseId)}</div></div><div class="${diff ? 'bad' : 'good'}"><div class="muted small">${tt('المحوّل', 'Sent')}</div><div class="v">${App.money(r.amount)}</div><div class="small">${diff ? tt('غير مطابق', 'Mismatch') : tt('مطابق ✓', 'Matches ✓')}</div></div></div>
          <dl class="kv"><dt>${tt('اسم المحوِّل', 'Sender')}</dt><dd><span class="ltr">${esc(r.sender)}</span> ${match ? `<span class="badge b-success no-dot">${tt('مطابق للطالب', 'Matches student')}</span>` : `<span class="badge b-warning no-dot">${tt('غير مطابق — اتأكد', 'No match — verify')}</span>`}</dd><dt>${tt('رقم المرجع', 'Reference')}</dt><dd class="mono">${esc(r.ref)}</dd><dt>${tt('الطريقة', 'Method')}</dt><dd>${UI.method(r.method)}</dd><dt>${tt('اترفع', 'Uploaded')}</dt><dd>${App.datetime(r.date)}</dd></dl>
          <div class="card card-pad" style="background:var(--surface-2)"><div class="row between">${stuCell(s.id, `<span class="ltr">${esc(s.phone)}</span>`)}<a class="small" href="#/t/students/${s.id}" data-action="tm-go" data-href="#/t/students/${s.id}">${tt('ملف الطالب', 'Profile')}</a></div><div class="row wrap gap-6 mt-8">${UI.badge(DB.payStatus(s.id))}${g ? `<span class="tag">${esc(L(g.name))}</span>` : ''}${UI.placeChip(s.place)}</div></div>
          <div id="tm-rj" class="hidden">${fld(tt('سبب الرفض (هيظهر للطالب)', 'Rejection reason (shown to the student)'), `<select class="select" id="tm-rj-preset">${[tt('المبلغ أقل من المطلوب', 'Amount lower than required'), tt('الإيصال غير واضح', 'Receipt is unclear'), tt('الإيصال مستخدم قبل كده', 'Receipt already used'), tt('لم يصل التحويل للحساب', 'Transfer not received')].map(x => opt(x, x, dup && x.includes(tt('مستخدم', 'used')))).join('')}</select><textarea class="textarea mt-8" id="tm-rj-text" rows="2" placeholder="${tt('تفاصيل إضافية (اختياري)', 'More details (optional)')}"></textarea>`, '', '', 'tm-rj-f', tt('اختار سبب', 'Choose a reason'))}</div>
        </div></div>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button><button class="btn btn-danger-soft" id="tm-rj-show" data-action="tm-rc-reject-show">${I('x-circle')}${tt('رفض', 'Reject')}</button><button class="btn btn-danger hidden" id="tm-rj-go" data-action="tm-rc-reject" data-id="${r.id}">${tt('تأكيد الرفض', 'Confirm rejection')}</button><button class="btn btn-success" data-action="tm-rc-approve" data-id="${r.id}">${I('check-circle')}${diff < 0 ? tt(`قبول كدفعة جزئية (${App.money(r.amount)})`, `Approve as partial (${App.money(r.amount)})`) : tt('قبول وفتح الكورس', 'Approve & unlock course')}</button>`,
    });
  };
  App.action('tm-rc-open', (el) => rcModal(el.dataset.id));
  App.action('tm-rc-reject-show', () => { ['tm-rj', 'tm-rj-go'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.remove('hidden'); }); const b = document.getElementById('tm-rj-show'); if (b) b.classList.add('hidden'); const p = document.getElementById('tm-rj-preset'); if (p) p.focus(); });
  const doApprove = (r) => {
    r.status = 'approved'; r.reviewedBy = 't1'; r.reviewedAt = NOW();
    const tx = App.state.transactions.find(x => x.id === r.txId); if (tx) { tx.status = 'paid'; tx.by = 't1'; tx.receiptId = r.id; }
    if (r.amount > r.expected) { const s = stu(r.studentId); s.wallet = (s.wallet || 0) + (r.amount - r.expected); (s.walletMoves = s.walletMoves || []).unshift({ date: NOW(), type: 'topup', amount: r.amount - r.expected, method: r.method, note: B('زيادة من إيصال ' + r.id, 'Overpayment from ' + r.id) }); }
    App.state.waLog.unshift({ id: DB.uid('wl'), at: NOW(), templateId: 'w2', to: r.studentId, status: 'sent' });
    App.save(); UI.closeModal(); App.rerender();
    UI.toast(tt(`تم القبول ✅ الكورس اتفتح لـ ${sName(r.studentId)} واتبعت تأكيد لولي الأمر`, `Approved ✅ Course unlocked for ${sName(r.studentId)} and the parent was notified`), 'success');
  };
  App.action('tm-rc-approve', (el) => {
    const r = App.state.receipts.find(x => x.id === el.dataset.id); if (!r || r.status !== 'pending') return;
    if (r.duplicateOf) UI.confirm({ title: tt('قبول إيصال مشكوك في تكراره؟', 'Approve a possibly duplicated receipt?'), body: tt(`رقم المرجع ده اتقبل قبل كده في ${r.duplicateOf}. اتأكد من كشف الحساب قبل القبول.`, `This reference was already approved as ${r.duplicateOf}. Check your bank statement first.`), ok: tt('قبول على أي حال', 'Approve anyway'), danger: true, onOk: () => doApprove(r) });
    else doApprove(r);
  });
  App.action('tm-rc-reject', (el) => {
    const r = App.state.receipts.find(x => x.id === el.dataset.id); if (!r) return;
    const preset = val('tm-rj-preset'); const more = val('tm-rj-text').trim();
    if (!preset && !more) { invalid('tm-rj-f'); UI.toast(tt('لازم تكتب سبب الرفض', 'A rejection reason is required'), 'error'); return; }
    const reason = [preset, more].filter(Boolean).join(' — ');
    r.status = 'rejected'; r.reason = B(reason, reason); r.reviewedBy = 't1'; r.reviewedAt = NOW();
    const tx = App.state.transactions.find(x => x.id === r.txId); if (tx) { tx.status = 'failed'; tx.note = B('إيصال مرفوض: ' + reason, 'Receipt rejected: ' + reason); }
    App.save(); UI.closeModal(); App.rerender(); UI.toast(tt(`اترفض الإيصال واتبعت السبب لـ ${sName(r.studentId)}`, `Receipt rejected — ${sName(r.studentId)} was told why`), 'warning');
  });

  // ---------------- codes
  const targetLabel = (tg) => {
    if (!tg) return '—';
    if (tg.type === 'wallet') return `${I('wallet').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('رصيد محفظة', 'Wallet credit')}`;
    if (tg.type === 'lecture') { const l = DB.lesson(tg.courseId, tg.lessonId); return `${tt('محاضرة', 'Lecture')}: ${l ? esc(L(l.title)) : '—'}`; }
    if (tg.type === 'month') return `${tt('اشتراك شهر', 'Monthly')}: ${cTitle(tg.courseId)}`;
    return `${tt('كورس', 'Course')}: ${cTitle(tg.courseId)}`;
  };
  const batchStatus = (b) => b.status === 'disabled' ? 'disabled' : (b.expires < App.state.today || b.status === 'expired') ? 'expired' : 'active';
  const CC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const genCode = (taken) => { let c; do { const p = () => Array.from({ length: 4 }, () => CC[Math.floor(Math.random() * CC.length)]).join(''); c = `FSL-${p()}-${p()}`; } while (taken.has(c)); taken.add(c); return c; };
  function payCodes() {
    const bs = App.state.codeBatches; const allC = bs.flatMap(b => b.codes); const used = allC.filter(c => c.status === 'used');
    const usedValue = sum(bs, b => b.codes.filter(c => c.status === 'used').length * b.value);
    return `<div class="tm-stats">${statBox({ label: tt('كل الأكواد', 'All codes'), value: App.num(allC.length), icon: 'ticket', sub: tt(`${bs.length} دفعات`, `${bs.length} batches`) })}${statBox({ label: tt('مستخدمة', 'Redeemed'), value: App.num(used.length), icon: 'check-circle', tone: 'success', sub: App.pct(allC.length ? used.length / allC.length * 100 : 0) })}${statBox({ label: tt('متاحة', 'Available'), value: App.num(allC.filter(c => c.status === 'unused').length), icon: 'unlock', tone: 'teal' })}${statBox({ label: tt('قيمة المستخدم', 'Redeemed value'), value: App.money(usedValue), icon: 'cash', tone: 'warning' })}</div>
      <div class="card"><div class="card-head"><h3>${tt('دفعات الأكواد', 'Code batches')}</h3><button class="btn btn-primary btn-sm" data-action="tm-cg-open">${I('plus')}${tt('توليد أكواد', 'Generate codes')}</button></div>${UI.table({
        rows: bs, empty: UI.empty({ icon: 'ticket', title: tt('مفيش أكواد', 'No codes yet'), action: `<button class="btn btn-primary" data-action="tm-cg-open">${tt('توليد أكواد', 'Generate codes')}</button>` }),
        cols: [
          { label: tt('الدفعة', 'Batch'), main: true, render: b => `<div><b>${esc(L(b.name))}</b><div class="small muted mono">${b.id} · ${App.date(b.created)}</div></div>` },
          { label: tt('بتفتح', 'Unlocks'), render: b => `<span class="small">${targetLabel(b.target)}</span>` },
          { label: tt('القيمة', 'Value'), render: b => `<span class="num">${App.money(b.value)}</span>` },
          { label: tt('نقطة البيع', 'Sold at'), render: b => UI.placeChip(b.place) },
          { label: tt('الانتهاء', 'Expires'), render: b => `<span class="small">${App.date(b.expires)}</span>` },
          { label: tt('الاستخدام', 'Usage'), render: b => { const u = b.codes.filter(c => c.status === 'used').length; return `<div style="min-width:130px"><div class="small num mb-4">${u} / ${b.codes.length}</div>${UI.progress(u / b.codes.length * 100, 'teal')}</div>`; } },
          { label: t('common.status'), render: b => UI.badge(batchStatus(b)) },
          { label: '', render: b => `<div class="btn-group"><button class="btn btn-sm btn-outline" data-action="tm-cb-open" data-id="${b.id}">${tt('الأكواد', 'Codes')}</button><button class="btn btn-sm btn-ghost btn-icon" data-action="tm-cb-print" data-id="${b.id}" data-tip="${tt('تصدير للطباعة', 'Export for printing')}" aria-label="print">${I('print')}</button>${batchStatus(b) === 'active' ? `<button class="btn btn-sm btn-ghost btn-icon" style="color:var(--danger)" data-action="tm-cb-disable" data-id="${b.id}" data-tip="${tt('إيقاف الدفعة', 'Disable batch')}" aria-label="disable">${I('lock')}</button>` : ''}</div>` },
        ],
      })}</div>`;
  }
  App.action('tm-cg-open', () => {
    const lessons = DB.lessons('co2').filter(l => l.price);
    UI.modal({
      title: tt('توليد أكواد جديدة', 'Generate new codes'), size: 'lg',
      body: `<form data-submit="tm-code-gen" id="tm-cg-form" novalidate>
        ${fld(tt('اسم الدفعة', 'Batch name'), `<input class="input" name="name" placeholder="${tt('مثال: يناير — سنتر الأوائل', 'e.g. January — Al-Awael')}">`)}
        <div class="field"><label>${tt('الكود بيفتح إيه؟', 'What does the code unlock?')}</label><div class="radio-cards">${[['course', 'book', tt('كورس كامل', 'Full course')], ['lecture', 'video', tt('محاضرة واحدة', 'One lecture')], ['month', 'calendar', tt('اشتراك شهر', 'One month')], ['wallet', 'wallet', tt('رصيد محفظة', 'Wallet credit')]].map(([k, ic, l], i) => `<label class="radio-card ${i === 0 ? 'active' : ''}" data-rc="${k}"><input type="radio" name="ttype" value="${k}" ${i === 0 ? 'checked' : ''} data-change="tm-cg-type" style="position:absolute;opacity:0"><span class="rc-ic">${I(ic)}</span><b class="small">${l}</b></label>`).join('')}</div></div>
        <div class="form-grid">
          <div id="tm-cg-course">${fld(tt('الكورس', 'Course'), `<select class="select" name="courseId" id="tm-cg-cs" data-change="tm-cg-type">${DB.courses().filter(c => c.status === 'published').map(c => opt(c.id, esc(L(c.title)))).join('')}</select>`)}</div>
          <div id="tm-cg-lesson" class="hidden">${fld(tt('المحاضرة', 'Lecture'), `<select class="select" name="lessonId">${lessons.map(l => opt(l.id, esc(L(l.title)))).join('')}</select>`)}</div>
          ${fld(tt('عدد الأكواد', 'Number of codes'), `<input class="input" type="number" name="count" value="50" min="1" max="1000">`, '', '', 'tm-cg-nf', tt('من 1 لـ 1000', '1 to 1000'))}
          ${fld(tt('القيمة (ج.م)', 'Value (EGP)'), `<input class="input" type="number" name="value" id="tm-cg-val" value="${DB.priceFor(DB.courses().filter(c => c.status === 'published')[0].id)}" min="1">`, '', '', 'tm-cg-vf', tt('القيمة مطلوبة', 'Value is required'))}
          ${fld(tt('تاريخ الانتهاء', 'Expiry date'), `<input class="input" type="date" name="expires" value="2027-01-31">`, '', '', 'tm-cg-ef', tt('لازم يكون بعد النهارده', 'Must be after today'))}
          ${fld(tt('نقطة البيع', 'Point of sale'), `<select class="select" name="place">${['c1', 'c2', 'lib', 'online'].map(p => opt(p, esc(DB.placeName(p)), p === 'c1')).join('')}</select>`, tt('عشان تعرف الأكواد اتباعت فين وتحسب التسوية.', 'Tracks where codes are sold, for settlement.'))}
        </div>
        <div class="small muted">${tt('الشكل: FSL-XXXX-XXXX — كل كود يستخدم مرة واحدة.', 'Format: FSL-XXXX-XXXX — each code works once.')}</div></form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" type="submit" form="tm-cg-form" id="tm-cg-submit">${I('zap')}${tt('توليد', 'Generate')}</button>`,
    });
  });
  App.change('tm-cg-type', (el) => {
    const f = el.form; if (!f) return; const k = f.ttype.value;
    f.querySelectorAll('[data-rc]').forEach(c => c.classList.toggle('active', c.dataset.rc === k));
    const show = (id, on) => { const e = document.getElementById(id); if (e) e.classList.toggle('hidden', !on); };
    show('tm-cg-course', k === 'course' || k === 'month'); show('tm-cg-lesson', k === 'lecture');
    const v = document.getElementById('tm-cg-val'); if (v) v.value = k === 'lecture' ? 80 : k === 'wallet' ? 100 : k === 'month' ? (DB.course(f.courseId.value).saleType === 'monthly' ? DB.priceFor(f.courseId.value) : 300) : DB.priceFor(f.courseId.value);
  });
  App.submit('tm-code-gen', (d) => {
    const n = parseInt(d.count, 10); const v = parseFloat(d.value); let ok = true;
    if (!n || n < 1 || n > 1000) { invalid('tm-cg-nf'); ok = false; } if (!v || v <= 0) { invalid('tm-cg-vf'); ok = false; } if (!d.expires || d.expires <= App.state.today) { invalid('tm-cg-ef'); ok = false; }
    if (!ok) return;
    const type = d.ttype || 'course'; const target = type === 'wallet' ? { type } : type === 'lecture' ? { type, courseId: 'co2', lessonId: d.lessonId } : { type, courseId: d.courseId || 'co1' };
    const id = 'B-' + (maxNum(App.state.codeBatches.map(b => b.id)) + 1);
    const taken = new Set(App.state.codeBatches.flatMap(b => b.codes.map(c => c.code)));
    const name = String(d.name || '').trim() || `${tt('دفعة', 'Batch')} ${id} — ${DB.placeName(d.place || 'c1')}`;
    busy(document.getElementById('tm-cg-submit'), () => {
      App.state.codeBatches.unshift({ id, name: B(name, name), target, value: v, place: d.place || 'c1', created: App.state.today, expires: d.expires, status: 'active', createdBy: 't1', codes: Array.from({ length: n }, () => ({ code: genCode(taken), status: 'unused', usedBy: null, usedAt: null })) });
      App.save(); App.rerender(); UI.toast(tt(`اتولّد ${n} كود في دفعة ${id}`, `${n} codes generated in batch ${id}`), 'success'); cbModal(id);
    }, 900, tt(`بيتولّد ${n} كود…`, `Generating ${n} codes…`));
  });
  let cbFilter = 'all';
  const cbModal = (id, f) => {
    const b = App.state.codeBatches.find(x => x.id === id); if (!b) return; if (f) cbFilter = f;
    const st = batchStatus(b); const list = b.codes.filter(c => cbFilter === 'all' || c.status === cbFilter);
    const cnt = (s) => b.codes.filter(c => c.status === s).length;
    UI.modal({
      title: `${esc(L(b.name))} · <span class="mono">${b.id}</span>`, size: 'lg',
      body: `<div class="row wrap gap-6 mb-12">${UI.badge(st)}<span class="tag">${targetLabel(b.target)}</span><span class="tag">${App.money(b.value)}</span>${UI.placeChip(b.place)}<span class="tag">${tt('ينتهي', 'Expires')} ${App.date(b.expires)}</span></div>
        <div class="grid-4 mb-16">${[['all', tt('الكل', 'All'), b.codes.length], ['used', UI.statusLabel('used'), cnt('used')], ['unused', UI.statusLabel('unused'), cnt('unused')], ['disabled', UI.statusLabel('disabled'), cnt('disabled') + cnt('expired')]].map(([k, l, v]) => `<button class="stat" style="cursor:pointer;text-align:start;font:inherit;${cbFilter === k ? 'border-color:var(--primary);box-shadow:0 0 0 3px var(--primary-50)' : ''}" data-action="tm-cb-filter" data-id="${b.id}" data-key="${k}"><span class="muted small">${l}</span><span class="stat-val">${v}</span></button>`).join('')}</div>
        <div class="table-wrap" style="max-height:360px;overflow:auto;border:1px solid var(--border);border-radius:12px"><table class="table"><thead><tr><th>${tt('الكود', 'Code')}</th><th>${t('common.status')}</th><th>${tt('استخدمه', 'Used by')}</th><th></th></tr></thead><tbody>${list.slice(0, 120).map(c => `<tr><td><span class="mono">${c.code}</span> <button class="btn btn-ghost btn-icon btn-sm" data-action="copy" data-text="${c.code}" aria-label="copy">${I('copy')}</button></td><td>${UI.badge(c.status)}</td><td class="small">${c.usedBy ? `${sName(c.usedBy)}<div class="muted">${App.datetime(c.usedAt)}</div>` : '<span class="muted">—</span>'}</td><td>${c.status === 'unused' ? `<button class="btn btn-sm btn-ghost" style="color:var(--danger)" data-action="tm-code-dis" data-id="${b.id}" data-code="${c.code}">${I('lock')}${tt('إيقاف', 'Disable')}</button>` : ''}</td></tr>`).join('') || `<tr><td colspan="4">${emptyRow(tt('مفيش أكواد بالحالة دي', 'No codes with this status'))}</td></tr>`}</tbody></table></div>${list.length > 120 ? `<div class="small muted mt-8">${tt(`عرض 120 من ${list.length}`, `Showing 120 of ${list.length}`)}</div>` : ''}`,
      foot: `${st === 'active' ? `<button class="btn btn-danger-soft" data-action="tm-cb-disable" data-id="${b.id}" style="margin-inline-end:auto">${I('lock')}${tt('إيقاف الدفعة كلها', 'Disable whole batch')}</button>` : ''}<button class="btn btn-outline" data-action="export">${I('download')}CSV</button><button class="btn btn-primary" data-action="tm-cb-print" data-id="${b.id}">${I('print')}${tt('تصدير للطباعة', 'Export for printing')}</button>`,
    });
  };
  App.action('tm-cb-open', (el) => { cbFilter = 'all'; cbModal(el.dataset.id); });
  App.action('tm-cb-filter', (el) => cbModal(el.dataset.id, el.dataset.key));
  App.action('tm-code-dis', (el) => {
    const b = App.state.codeBatches.find(x => x.id === el.dataset.id); const c = b && b.codes.find(x => x.code === el.dataset.code); if (!c || c.status !== 'unused') return;
    c.status = 'disabled'; App.save(); cbModal(b.id); App.rerender(); UI.toast(tt(`الكود ${c.code} اتوقف ومش هيشتغل`, `Code ${c.code} disabled`), 'success');
  });
  App.action('tm-cb-disable', (el) => {
    const b = App.state.codeBatches.find(x => x.id === el.dataset.id); if (!b) return; const n = b.codes.filter(c => c.status === 'unused').length;
    UI.confirm({ title: tt('إيقاف الدفعة كلها؟', 'Disable the whole batch?'), body: tt(`${n} كود متاح هيتوقفوا فورًا. الأكواد المستخدمة مش هتتأثر.`, `${n} unused codes will stop working immediately. Redeemed codes are not affected.`), ok: tt('إيقاف', 'Disable'), danger: true, onOk: () => { b.status = 'disabled'; b.codes.forEach(c => { if (c.status === 'unused') c.status = 'disabled'; }); App.save(); App.rerender(); UI.toast(tt(`اتوقفت الدفعة ${b.id}`, `Batch ${b.id} disabled`), 'success'); } });
  });
  App.action('tm-cb-print', (el) => {
    const b = App.state.codeBatches.find(x => x.id === el.dataset.id); if (!b) return; const me = DB.me(); const un = b.codes.filter(c => c.status === 'unused'); const shown = un.slice(0, 12);
    UI.modal({
      title: `${tt('تصدير للطباعة', 'Export for printing')} · ${b.id}`, size: 'xl',
      body: un.length ? `<div class="row between wrap gap-6 mb-12"><span class="small muted">${tt(`${un.length} كارت متاح — A4، 12 كارت في الصفحة`, `${un.length} available cards — A4, 12 per page`)}</span><span class="tag">${tt(`${Math.ceil(un.length / 12)} صفحة`, `${Math.ceil(un.length / 12)} pages`)}</span></div><div class="tm-codes-grid">${shown.map(c => `<div class="code-card"><div class="row gap-6 small" style="justify-content:center"><span class="avatar sm" style="background:${me.theme.primary};width:22px;height:22px;font-size:11px">${esc(me.initials)}</span><b>${esc(L(me.platform))}</b></div>${UI.qr(c.code, 72)}<div class="mono">${c.code}</div><div class="small muted">${targetLabel(b.target)}</div><div class="small"><b>${App.money(b.value)}</b> · ${tt('ينتهي', 'exp.')} ${App.dateShort(b.expires)}</div><div class="small muted ltr">${esc(DB.siteUrl(me))}/redeem</div></div>`).join('')}</div>${un.length > 12 ? `<div class="small muted text-center mt-12">${tt(`+ ${un.length - 12} كارت تاني في ملف الـ PDF`, `+ ${un.length - 12} more cards in the PDF`)}</div>` : ''}` : UI.empty({ icon: 'ticket', title: tt('مفيش أكواد متاحة للطباعة', 'No unused codes to print'), text: tt('كل أكواد الدفعة دي مستخدمة أو موقوفة.', 'All codes in this batch are used or disabled.') }),
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button><button class="btn btn-outline" data-action="export" ${un.length ? '' : 'disabled'}>${I('download')}PDF</button><button class="btn btn-primary" data-action="tm-print-go" ${un.length ? '' : 'disabled'}>${I('print')}${tt('طباعة', 'Print')}</button>`,
    });
  });
  App.action('tm-print-go', (el) => busy(el, () => UI.toast(tt('اتبعت للطابعة (محاكاة — مفيش طباعة فعلية)', 'Sent to printer (simulated — nothing is printed)'), 'success'), 800, tt('بيجهز…', 'Preparing…')));

  // ---------------- wallets
  function payWallets() {
    const list = App.state.students.filter(s => s.wallet > 0 || (s.walletMoves || []).length);
    const walletCodes = App.state.codeBatches.filter(b => b.target && b.target.type === 'wallet').flatMap(b => b.codes).filter(c => c.status === 'used').length;
    return `<div class="tm-stats">${statBox({ label: tt('إجمالي أرصدة المحافظ', 'Total wallet balances'), value: App.money(sum(list, s => s.wallet)), icon: 'wallet', sub: tt('فلوس الطلاب عندك', 'Student money you hold') })}${statBox({ label: tt('محافظ نشطة', 'Active wallets'), value: list.length, icon: 'users', tone: 'teal' })}${statBox({ label: tt('شحن بالأكواد', 'Code top-ups'), value: walletCodes, icon: 'ticket', tone: 'success', sub: tt('أكواد محفظة مستخدمة', 'wallet codes redeemed') })}${statBox({ label: tt('آخر حركة', 'Last movement'), value: list.length ? App.dateShort(list.flatMap(s => s.walletMoves).map(m => m.date).sort().pop() || App.state.today) : '—', icon: 'clock' })}</div>
      <div class="card"><div class="card-head"><h3>${tt('محافظ الطلاب', 'Student wallets')}</h3><button class="btn btn-sm btn-primary" data-action="tm-wal-open">${I('plus')}${tt('شحن محفظة طالب', 'Top up a student')}</button></div>${UI.table({
        rows: list, empty: UI.empty({ icon: 'wallet', title: tt('مفيش محافظ فيها رصيد', 'No wallets with balance'), text: tt('الطلاب يقدروا يشحنوا بكود أو نقدي في السنتر.', 'Students can top up with a code or cash at a center.') }),
        cols: [{ label: t('common.student'), main: true, render: s => stuCell(s.id, esc(DB.placeName(s.place))) }, { label: tt('الرصيد', 'Balance'), render: s => `<b class="num" style="font-size:16px">${App.money(s.wallet)}</b>` }, { label: tt('آخر حركة', 'Last movement'), render: s => { const m = s.walletMoves[0]; return m ? `<span class="small">${esc(L(m.note))}<div class="muted">${App.datetime(m.date)}</div></span>` : '—'; } }, { label: tt('الحركات', 'Moves'), render: s => s.walletMoves.length }, { label: '', render: s => `<button class="btn btn-sm btn-outline" data-action="tm-wal-open" data-id="${s.id}">${tt('الحركات والشحن', 'Details & top-up')}</button>` }],
      })}</div>`;
  }
  const walModal = (sid) => {
    const s = sid ? stu(sid) : null;
    UI.modal({
      title: s ? `${tt('محفظة', 'Wallet of')} ${esc(L(s.name))}` : tt('شحن محفظة طالب', 'Top up a student wallet'), size: 'lg',
      body: `${s ? `<div class="row between wrap gap-12 mb-16" style="background:linear-gradient(135deg,var(--primary),var(--teal));color:#fff;border-radius:16px;padding:18px"><div><div style="opacity:.85" class="small">${tt('الرصيد الحالي', 'Current balance')}</div><div class="tm-big">${App.money(s.wallet)}</div></div>${UI.icon('wallet').replace('<svg', '<svg style="width:38px;height:38px;opacity:.7"')}</div>
        <h4 class="mb-8">${tt('الحركات', 'Movements')}</h4><ul class="tm-mini-list mb-16">${(s.walletMoves || []).map(m => `<li><span class="li-ic" style="width:32px;height:32px;border-radius:9px;display:grid;place-items:center;background:${m.amount > 0 ? 'var(--success-bg)' : 'var(--danger-bg)'};color:${m.amount > 0 ? 'var(--success)' : 'var(--danger)'}">${I(m.amount > 0 ? 'arrow-down' : 'arrow-up')}</span><span class="grow small"><b style="display:block">${esc(L(m.note))}</b><span class="muted">${App.datetime(m.date)}${m.ref ? ` · <span class="mono">${esc(m.ref)}</span>` : ''}</span></span><b class="num" style="color:${m.amount > 0 ? 'var(--success)' : 'var(--danger)'}">${m.amount > 0 ? '+' : '−'}${App.money(Math.abs(m.amount))}</b></li>`).join('') || `<li>${emptyRow(tt('مفيش حركات', 'No movements'))}</li>`}</ul>` : ''}
        <h4 class="mb-8">${tt('شحن يدوي', 'Manual top-up')}</h4><form data-submit="tm-wal-topup" data-id="${s ? s.id : ''}" id="tm-wal-form" novalidate><div class="form-grid">
        ${s ? '' : fld(t('common.student'), `<select class="select" name="sid">${App.state.students.map(x => opt(x.id, esc(L(x.name)))).join('')}</select>`, '', 'full')}
        ${fld(tt('المبلغ', 'Amount'), `<input class="input num" type="number" name="amount" min="1" placeholder="100">`, '', '', 'tm-wal-af', tt('أدخل مبلغ صحيح', 'Enter a valid amount'))}
        ${fld(tt('الطريقة', 'Method'), `<select class="select" name="method">${['cash', 'instapay', 'vodafone'].map(m => opt(m, UI.methodLabel(m))).join('')}</select>`)}
        ${fld(tt('ملاحظة', 'Note'), `<input class="input" name="note" placeholder="${tt('مثال: شحن نقدي في السنتر', 'e.g. Cash top-up at center')}">`, '', 'full')}</div></form>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.close')}</button><button class="btn btn-primary" type="submit" form="tm-wal-form">${I('plus')}${tt('شحن', 'Top up')}</button>`,
    });
  };
  App.action('tm-wal-open', (el) => walModal(el.dataset.id));
  App.submit('tm-wal-topup', (d, form) => {
    const sid = (form && form.dataset && form.dataset.id) || d.sid; const s = DB.student(sid); const a = parseFloat(d.amount);
    if (!s) return; if (!a || a <= 0) { invalid('tm-wal-af'); return; }
    const note = String(d.note || '').trim() || `${tt('شحن يدوي', 'Manual top-up')} — ${UI.methodLabel(d.method)}`;
    s.wallet = (s.wallet || 0) + a; (s.walletMoves = s.walletMoves || []).unshift({ date: NOW(), type: 'topup', amount: a, method: d.method, note: B(note, note), by: 't1' });
    App.save(); App.rerender(); walModal(s.id); UI.toast(tt(`اتشحن ${App.money(a)} — الرصيد دلوقتي ${App.money(s.wallet)}`, `Topped up ${App.money(a)} — balance is now ${App.money(s.wallet)}`), 'success');
  });

  // ---------------- settlement
  const dealText = (link) => link.deal.type === 'percent' ? tt(`${link.deal.value}% من التحصيل`, `${link.deal.value}% of collections`) : link.deal.type === 'perStudent' ? tt(`${App.money(link.deal.value)} لكل طالب حاضر في الحصة`, `${App.money(link.deal.value)} per attending student per session`) : tt(`${App.money(link.deal.value)} إيجار للحصة`, `${App.money(link.deal.value)} rent per session`);
  const myLinks = () => App.state.centers.map(c => ({ c, link: c.links.find(l => l.teacherId === 't1') })).filter(x => x.link);
  function paySettle() {
    const rows = myLinks().filter(x => x.link.status === 'active').map(({ c, link }) => {
      const list = DB.tx({ place: c.id }); const collected = DB.sumPaid(list); const share = DB.centerShare(c.id, 't1', list); const st = App.state.tmSettlements[c.id] || { status: 'unsettled', history: [] };
      const att = App.state.sessions.filter(s => s.place === c.id && s.teacherId === 't1' && s.status === 'completed'); const heads = sum(att, s => Object.values(s.attendance).filter(v => v === 'present' || v === 'late').length);
      return { c, link, list, collected, share, net: collected - share, st, att: att.length, heads };
    });
    return `${UI.alert('info', tt('إزاي بنحسب التسوية', 'How settlement is calculated'), `<span class="small">${tt('التحصيل = المدفوع فعليًا في المكان ده (المعلّق مش محسوب). نصيب السنتر حسب الاتفاق، والباقي صافي ليك.', 'Collected = money actually paid at that place (pending excluded). The center’s share follows the deal; the rest is your net.')}</span>`)}
      <div class="tm-stats mt-16">${statBox({ label: tt('محصّل في السناتر', 'Collected at centers'), value: App.money(sum(rows, r => r.collected)), icon: 'building' })}${statBox({ label: tt('نصيب السناتر', 'Centers’ share'), value: App.money(sum(rows, r => r.share)), icon: 'percent', tone: 'warning' })}${statBox({ label: tt('صافي ليك', 'Your net'), value: App.money(sum(rows, r => r.net)), icon: 'cash', tone: 'success' })}${statBox({ label: tt('بانتظار التسوية', 'Unsettled'), value: rows.filter(r => r.st.status !== 'settled').length, icon: 'clock', tone: 'danger' })}</div>
      <div class="grid-2">${rows.map(r => `<div class="card"><div class="card-head"><div class="row gap-6"><span class="tm-center-logo" style="background:${r.c.color}">${esc(r.c.initials)}</span><div><h3>${esc(L(r.c.name))}</h3><div class="small muted">${esc(L(r.c.area))} · ${tt('من', 'since')} ${App.date(r.link.since)}</div></div></div>${UI.badge(r.st.status)}</div>
        <div class="card-body"><div class="grid-3" style="gap:10px"><div><div class="muted small">${tt('المحصّل', 'Collected')}</div><b class="num">${App.money(r.collected)}</b></div><div><div class="muted small">${tt('نصيب السنتر', 'Center share')}</div><b class="num" style="color:var(--warning)">${App.money(r.share)}</b></div><div><div class="muted small">${tt('الصافي ليك', 'Your net')}</div><b class="num" style="color:var(--success)">${App.money(r.net)}</b></div></div>
        <dl class="kv small mt-16"><dt>${tt('الاتفاق', 'Deal')}</dt><dd>${dealText(r.link)}</dd>${r.link.deal.type === 'perStudent' ? `<dt>${tt('الحضور', 'Attendance')}</dt><dd>${tt(`${r.heads} حضور في ${r.att} حصة`, `${r.heads} attendances in ${r.att} sessions`)}</dd>` : ''}<dt>${tt('مين بيحصّل', 'Who collects')}</dt><dd>${r.link.collector === 'center' ? tt('السنتر', 'The center') : tt('انت / مساعدك', 'You / your assistant')}</dd><dt>${tt('آخر تسوية', 'Last settled')}</dt><dd>${App.date(r.st.settledAt || r.st.last)}</dd></dl>
        <div class="mt-12">${r.link.collector === 'center' ? UI.alert('neutral', tt(`${esc(L(r.c.name))} يحوّل لك ${App.money(r.net)}`, `${esc(L(r.c.name))} owes you ${App.money(r.net)}`), '') : UI.alert('neutral', tt(`انت تحوّل لـ ${esc(L(r.c.name))} ${App.money(r.share)}`, `You owe ${esc(L(r.c.name))} ${App.money(r.share)}`), '')}</div></div>
        <div class="card-foot row between wrap gap-6"><button class="btn btn-sm btn-ghost" data-action="tm-setl-stmt" data-id="${r.c.id}">${I('file-text')}${tt('كشف الحساب', 'Statement')}</button>${r.st.status === 'settled' ? `<button class="btn btn-sm btn-outline" data-action="tm-setl-reopen" data-id="${r.c.id}">${I('refresh')}${tt('فتح فترة جديدة', 'Start new period')}</button>` : `<button class="btn btn-sm btn-success" data-action="tm-setl-mark" data-id="${r.c.id}" data-amt="${r.link.collector === 'center' ? r.net : r.share}">${I('check')}${tt('تمت التسوية', 'Mark settled')}</button>`}</div></div>`).join('') || `<div class="card">${UI.empty({ icon: 'building', title: tt('مفيش سناتر مربوطة', 'No linked centers'), action: `<a class="btn btn-primary" href="#/t/settings?tab=centers">${tt('إدارة السناتر', 'Manage centers')}</a>` })}</div>`}</div>`;
  }
  App.action('tm-setl-mark', (el) => {
    const c = DB.center(el.dataset.id); const amt = +el.dataset.amt;
    UI.confirm({ title: tt(`تأكيد التسوية مع ${esc(L(c.name))}`, `Confirm settlement with ${esc(L(c.name))}`), body: tt(`هيتسجل إن مبلغ ${App.money(amt)} اتسوّى النهارده، وهيتبعت إشعار للسنتر.`, `${App.money(amt)} will be recorded as settled today and the center will be notified.`), ok: tt('تمت التسوية', 'Mark settled'), onOk: () => { const st = App.state.tmSettlements[c.id] = App.state.tmSettlements[c.id] || { history: [] }; st.status = 'settled'; st.settledAt = NOW(); (st.history = st.history || []).unshift({ at: st.settledAt, amount: amt, by: 't1' }); App.save(); App.rerender(); UI.toast(tt(`اتسجلت التسوية مع ${esc(L(c.name))}`, `Settlement with ${esc(L(c.name))} recorded`), 'success'); } });
  });
  App.action('tm-setl-reopen', (el) => { const st = App.state.tmSettlements[el.dataset.id]; if (st) { st.status = 'unsettled'; st.last = (st.settledAt || '').slice(0, 10) || st.last; } App.save(); App.rerender(); UI.toast(tt('بدأت فترة تسوية جديدة', 'New settlement period started'), 'info'); });
  App.action('tm-setl-stmt', (el) => {
    const c = DB.center(el.dataset.id); const list = DB.tx({ place: c.id }).filter(x => x.status === 'paid' || x.status === 'refunded').slice(0, 15); const st = App.state.tmSettlements[c.id] || {};
    UI.modal({
      title: `${tt('كشف حساب', 'Statement')} — ${esc(L(c.name))}`, size: 'lg',
      body: `${(st.history || []).length ? `<div class="mb-12">${UI.alert('success', tt('تسويات سابقة', 'Previous settlements'), `<span class="small">${st.history.map(h => `${App.datetime(h.at)} · ${App.money(h.amount)}`).join('<br>')}</span>`)}</div>` : ''}${UI.table({ rows: list, cols: [{ label: tt('العملية', 'ID'), render: x => `<span class="mono small">${x.id}</span>` }, { label: t('common.student'), main: true, render: x => sName(x.studentId) }, { label: t('common.amount'), render: amtCell }, { label: tt('سجّلها', 'By'), render: x => `<span class="small">${esc(DB.actorName(x.by))}</span>` }, { label: t('common.date'), render: x => `<span class="small">${App.dateShort(x.date)}</span>` }] })}<div class="small muted mt-8">${tt('آخر 15 عملية — الكشف الكامل في ملف التصدير.', 'Last 15 transactions — full statement in the export.')}</div>`,
      foot: `<button class="btn btn-outline" data-action="export">${I('download')}PDF</button><button class="btn btn-primary" data-action="close-modal">${t('common.close')}</button>`,
    });
  });

  // =================================================================== REPORTS
  R('/t/reports', (ctx) => {
    const tab = ctx.query.tab || 'revenue'; const pf = placeF(); const period = ctx.query.period || 'term';
    const months = { term: ['2026-09', '2026-10', '2026-11', '2026-12'], last3: ['2026-10', '2026-11', '2026-12'], month: ['2026-12'] }[period] || [];
    const head = UI.pageHead({ title: tt('التقارير', 'Reports'), sub: tt('أرقامك كلها من نفس البيانات — مفيش أرقام متناقضة.', 'Every number comes from the same records — nothing contradicts.'), actions: `<button class="btn btn-outline" data-action="export">${I('download')}CSV</button><button class="btn btn-outline" data-action="export">${I('file-text')}PDF</button>` });
    const filters = `<div class="row between wrap gap-12 mb-16">${placeBar()}<select class="select" style="width:auto" data-change="tm-qf" data-k="period">${opt('term', tt('الترم كله (سبتمبر–ديسمبر)', 'Whole term (Sep–Dec)'), period === 'term')}${opt('last3', tt('آخر 3 شهور', 'Last 3 months'), period === 'last3')}${opt('month', tt('الشهر ده (ديسمبر)', 'This month (December)'), period === 'month')}</select></div>`;
    const tabs = UI.tabs([{ key: 'revenue', label: tt('الإيرادات', 'Revenue'), icon: 'trend-up' }, { key: 'courses', label: tt('الكورسات', 'Courses'), icon: 'book' }, { key: 'students', label: tt('الطلاب', 'Students'), icon: 'users' }, { key: 'attendance', label: tt('الحضور', 'Attendance'), icon: 'check-square' }, { key: 'exams', label: tt('الامتحانات', 'Exams'), icon: 'clipboard' }, { key: 'overdue', label: tt('المتأخرين في الدفع', 'Overdue'), icon: 'alert' }], tab);
    const inPeriod = (iso) => months.some(m => iso && iso.startsWith(m));
    let body = '';
    if (tab === 'courses') {
      const cs = DB.courses().filter(c => c.status !== 'draft');
      const bars = cs.map(c => ({ label: esc(L(c.title)), value: Math.max(0, DB.courseRevenue(c.id)), display: App.money(DB.courseRevenue(c.id)), color: c.cover[0] }));
      body = `<div class="split tm-split"><div class="card"><div class="card-head"><h3>${tt('المبيعات حسب الكورس', 'Sales by course')}</h3><span class="muted small">${tt('صافي بعد الاسترداد', 'Net of refunds')}</span></div><div class="card-body">${UI.hbars(bars)}</div></div>
        <div class="card card-pad">${statBox({ label: tt('أعلى كورس', 'Top course'), value: esc(L((cs.slice().sort((a, b) => DB.courseRevenue(b.id) - DB.courseRevenue(a.id))[0] || {}).title || '—')), icon: 'trophy', tone: 'warning' })}</div></div>
        <div class="card mt-16">${UI.table({ rows: cs, cols: [{ label: tt('الكورس', 'Course'), main: true, render: c => `<a href="#/t/courses/${c.id}"><b>${esc(L(c.title))}</b></a><div class="small muted">${esc(L(c.grade))}</div>` }, { label: tt('نوع البيع', 'Sale type'), render: c => UI.saleTypeLabel(c.saleType) }, { label: tt('السعر', 'Price'), render: c => App.money(c.price) }, { label: tt('الطلاب', 'Students'), render: c => DB.courseStudents(c.id).length }, { label: tt('الإيراد', 'Revenue'), render: c => `<b class="num">${App.money(DB.courseRevenue(c.id))}</b>` }, { label: tt('متوسط الإنجاز', 'Avg completion'), render: c => { const en = DB.courseStudents(c.id).map(s => (s.enrollments.find(e => e.courseId === c.id) || {}).progress || 0); return `<div style="min-width:120px">${UI.progressLine(en.length ? sum(en) / en.length : 0)}</div>`; } }, { label: t('common.status'), render: c => UI.badge(c.status) }] })}</div>`;
    } else if (tab === 'students') {
      const studs = DB.studentsAt(pf); const active = DB.activeStudents().filter(s => pf === 'all' || s.place === pf);
      const weeks = DB.enrollmentsByWeek().map(w => ({ label: App.dateShort(w.to), value: w.v, tip: `${App.dateShort(w.from)} – ${App.dateShort(w.to)}: ${w.v}` }));
      const prog = studs.flatMap(s => s.enrollments.map(e => e.progress));
      const bk = [[0, 25], [25, 50], [50, 75], [75, 101]].map(([a, b]) => ({ label: `${a}–${Math.min(b, 100)}%`, value: prog.filter(p => p >= a && p < b).length }));
      body = `<div class="tm-stats">${statBox({ label: tt('كل الطلاب', 'All students'), value: studs.length, icon: 'users' })}${statBox({ label: tt('نشطين (آخر 14 يوم)', 'Active (14 days)'), value: active.length, icon: 'zap', tone: 'success', sub: App.pct(studs.length ? active.length / studs.length * 100 : 0) })}${statBox({ label: tt('غير نشطين', 'Inactive'), value: studs.length - active.length, icon: 'moon', tone: 'danger' })}${statBox({ label: tt('جداد الشهر ده', 'New this month'), value: studs.filter(s => s.joined >= '2026-12-01').length, icon: 'user-plus', tone: 'teal' })}</div>
        <div class="split tm-split"><div class="card"><div class="card-head"><h3>${tt('تسجيلات جديدة بالأسبوع', 'New sign-ups per week')}</h3></div><div class="card-body">${UI.barChart(weeks, { height: 220 })}</div></div>
        <div class="card"><div class="card-head"><h3>${tt('نشط مقابل غير نشط', 'Active vs inactive')}</h3></div><div class="card-body">${UI.hbars([{ label: tt('نشط', 'Active'), value: active.length, color: 'var(--success)' }, { label: tt('غير نشط', 'Inactive'), value: studs.length - active.length, color: 'var(--muted-2)' }, { label: tt('موقوف', 'Suspended'), value: studs.filter(s => s.status === 'suspended').length, color: 'var(--danger)' }])}</div></div></div>
        <div class="card mt-16"><div class="card-head"><h3>${tt('نسب الإنجاز في الكورسات', 'Course completion')}</h3><span class="muted small">${tt('عدد الاشتراكات', 'enrollments')}</span></div><div class="card-body">${UI.barChart(bk, { height: 200, color: 'var(--teal)' })}</div></div>`;
    } else if (tab === 'attendance') {
      const gs = DB.groups().filter(g => pf === 'all' || g.place === pf);
      const low = DB.studentsAt(pf).filter(s => s.groups.length).map(s => ({ s, r: DB.attendanceRate(s.id) })).filter(x => x.r != null && x.r < 75).sort((a, b) => a.r - b.r);
      body = `<div class="tm-stats">${statBox({ label: tt('نسبة الحضور العامة', 'Overall attendance'), value: App.pct(DB.overallAttendance(pf)), icon: 'check-square', tone: 'success' })}${statBox({ label: tt('حصص اتعملت', 'Sessions held'), value: DB.sessions({ teacherId: 't1', place: pf }).filter(s => s.status === 'completed').length, icon: 'calendar' })}${statBox({ label: tt('حصص اتلغت', 'Cancelled'), value: DB.sessions({ teacherId: 't1', place: pf }).filter(s => s.status === 'cancelled').length, icon: 'x-circle', tone: 'danger' })}${statBox({ label: tt('طلاب حضورهم ضعيف', 'Low attendance'), value: low.length, icon: 'alert', tone: 'warning', sub: tt('أقل من 75%', 'below 75%') })}</div>
        <div class="grid-2"><div class="card"><div class="card-head"><h3>${tt('الحضور حسب المجموعة', 'Attendance by group')}</h3></div><div class="card-body">${gs.length ? UI.hbars(gs.map(g => { const r = DB.groupAttendanceRate(g.id) || 0; return { label: `<span>${esc(L(g.name))}<small class="muted" style="display:block">${esc(DB.placeName(g.place))}</small></span>`, value: r, display: App.pct(r), color: pctTone(r) }; })) : emptyRow(tt('مفيش مجموعات هنا', 'No groups here'))}</div></div>
        <div class="card"><div class="card-head"><h3>${tt('طلاب محتاجين متابعة', 'Students to follow up')}</h3></div>${low.length ? `<ul class="list">${low.slice(0, 8).map(x => `<li>${stuCell(x.s.id, esc(L(DB.group(x.s.groups[0]).name)))}<b style="margin-inline-start:auto;color:${pctTone(x.r)}">${App.pct(x.r)}</b><a class="btn btn-sm btn-ghost" href="#/t/students/${x.s.id}">${t('common.view')}</a></li>`).join('')}</ul>` : `<div class="card-body">${emptyRow(tt('الحضور ممتاز 👏', 'Attendance looks great 👏'))}</div>`}</div></div>`;
    } else if (tab === 'exams') {
      const ex = App.state.exams.filter(e => DB.examResults(e.id).some(r => r.status === 'graded'));
      const avgOf = (e) => { const g = DB.examResults(e.id).filter(r => r.status === 'graded'); return g.length ? sum(g, pctOf) / g.length : 0; };
      body = `<div class="card"><div class="card-head"><h3>${tt('متوسط الدرجات لكل امتحان', 'Average score per exam')}</h3><span class="muted small">%</span></div><div class="card-body">${ex.length ? UI.barChart(ex.map(e => ({ label: esc(L(e.title)).slice(0, 18), value: Math.round(avgOf(e)), tip: `${L(e.title)}: ${App.pct(avgOf(e))}` })), { height: 220, format: App.pct }) : emptyRow(tt('مفيش نتائج', 'No results'))}</div></div>
        <div class="card mt-16">${UI.table({ rows: ex, cols: [{ label: tt('الامتحان', 'Exam'), main: true, render: e => `<b>${esc(L(e.title))}</b>` }, { label: tt('سلّموا', 'Takers'), render: e => DB.examResults(e.id).length }, { label: tt('المتوسط', 'Average'), render: e => `<b style="color:${pctTone(avgOf(e))}">${App.pct(avgOf(e))}</b>` }, { label: tt('نسبة النجاح', 'Pass rate'), render: e => { const g = DB.examResults(e.id).filter(r => r.status === 'graded'); return App.pct(g.length ? g.filter(r => pctOf(r) >= e.passPct).length / g.length * 100 : 0); } }, { label: tt('أعلى درجة', 'Top score'), render: e => { const r = DB.examResults(e.id)[0]; return r ? `${r.score}/${r.total}` : '—'; } }, { label: '', render: e => `<a class="btn btn-sm btn-outline" href="#/t/exams/${e.id}/results">${tt('التفاصيل', 'Details')}</a>` }] })}</div>`;
    } else if (tab === 'overdue') {
      const rows = studentRows(pf).filter(r => r.remaining > 0).sort((a, b) => b.remaining - a.remaining);
      body = `<div class="card">${UI.table({ rows, empty: UI.empty({ icon: 'check-circle', title: tt('مفيش متأخرين 🎉', 'No one is overdue 🎉') }), cols: [{ label: t('common.student'), main: true, render: r => `<a href="#/t/students/${r.s.id}" style="color:inherit;text-decoration:none">${stuCell(r.s.id, `<span class="ltr">${esc(r.s.phone)}</span>`)}</a>` }, { label: tt('المكان', 'Place'), render: r => UI.placeChip(r.s.place) }, { label: tt('المتبقي', 'Remaining'), render: r => `<b class="num" style="color:var(--danger)">${App.money(r.remaining)}</b>` }, { label: tt('قيد المراجعة', 'Pending'), render: r => r.pending ? `<span class="tm-pend">${App.money(r.pending)}</span>` : '—' }, { label: tt('آخر دفعة', 'Last payment'), render: r => r.last ? App.ago(r.last) : tt('لم يدفع', 'Never') }, { label: t('common.status'), render: r => UI.badge(DB.payStatus(r.s.id)) }, { label: '', render: r => `<button class="btn btn-sm btn-outline" data-action="tm-due-remind" data-id="${r.s.id}">${I('whatsapp')}${tt('تذكير', 'Remind')}</button>` }] })}</div>`;
    } else {
      const rev = DB.revenueByMonth(pf).filter(x => months.includes(x.m));
      const list = DB.tx({ place: pf }).filter(x => inPeriod(x.date));
      const paid = DB.sumPaid(list); const ref = DB.sumRefunded(list); const payers = new Set(list.filter(x => x.status === 'paid').map(x => x.studentId)).size;
      const byM = {}; list.filter(x => x.status === 'paid').forEach(x => { byM[x.method] = (byM[x.method] || 0) + x.amount; });
      body = `<div class="tm-stats">${statBox({ label: tt('الإيراد في الفترة', 'Revenue in period'), value: App.money(paid - ref), icon: 'trend-up', tone: 'success' })}${statBox({ label: tt('المسترد', 'Refunded'), value: App.money(ref), icon: 'refresh' })}${statBox({ label: tt('عدد العمليات', 'Transactions'), value: list.length, icon: 'list' })}${statBox({ label: tt('متوسط لكل طالب دافع', 'Avg per paying student'), value: App.money(payers ? paid / payers : 0), icon: 'user', tone: 'teal' })}</div>
        <div class="split tm-split"><div class="card"><div class="card-head"><h3>${tt('الإيراد بالشهر', 'Revenue by month')}</h3></div><div class="card-body">${UI.barChart(rev.map(x => ({ label: UI.monthLabel(x.m), value: Math.max(0, x.v), tip: `${UI.monthLabel(x.m)}: ${App.money(x.v)}` })), { format: App.money })}</div></div>
        <div class="card"><div class="card-head"><h3>${tt('حسب طريقة الدفع', 'By method')}</h3></div><div class="card-body">${Object.keys(byM).length ? UI.hbars(Object.keys(byM).sort((a, b) => byM[b] - byM[a]).map(m => ({ label: UI.methodLabel(m), value: byM[m], display: App.money(byM[m]) }))) : emptyRow(tt('مفيش مدفوعات في الفترة', 'No payments in period'))}</div></div></div>
        ${pf === 'all' ? `<div class="card mt-16"><div class="card-head"><h3>${tt('حسب المكان', 'By place')}</h3></div><div class="card-body">${UI.hbars(['online', 'c1', 'c2'].map(p => { const v = DB.sumPaid(DB.tx({ place: p }).filter(x => inPeriod(x.date))); return { label: esc(DB.placeName(p)), value: v, display: App.money(v), color: DB.place(p).color }; }))}</div></div>` : ''}`;
    }
    return { title: tt('التقارير', 'Reports'), html: head + filters + tabs + body };
  }, 'reports');

  // =================================================================== NOTIFICATIONS
  const NT = { receipt: ['receipt', 'الإيصالات', 'Receipts', 'var(--warning-bg)', 'var(--warning)'], payment: ['wallet', 'المدفوعات', 'Payments', 'var(--success-bg)', 'var(--success)'], exam: ['clipboard', 'الامتحانات', 'Exams', 'var(--primary-50)', 'var(--primary)'], code: ['ticket', 'الأكواد', 'Codes', 'var(--teal-50)', 'var(--teal)'], center: ['building', 'السناتر', 'Centers', '#FFF1E6', '#C2410C'], attendance: ['check-square', 'الحضور', 'Attendance', 'var(--info-bg)', 'var(--info)'], student: ['user-plus', 'الطلاب', 'Students', 'var(--primary-50)', 'var(--primary)'], overdue: ['alert', 'المتأخرات', 'Overdue', 'var(--danger-bg)', 'var(--danger)'], expiry: ['clock', 'الاشتراكات', 'Subscriptions', '#F4EFFF', '#6D28D9'], assignment: ['edit', 'الواجبات', 'Assignments', '#F4EFFF', '#6D28D9'] };
  R('/t/notifications', (ctx) => {
    const type = ctx.query.type || ''; const unreadOnly = ctx.query.unread === '1';
    const all = App.state.notifications.slice().sort((a, b) => b.at.localeCompare(a.at));
    const list = all.filter(n => (!type || n.type === type) && (!unreadOnly || !n.read));
    const unread = all.filter(n => !n.read).length;
    const types = Object.keys(NT).filter(k => all.some(n => n.type === k));
    const day = (iso) => { const d = iso.slice(0, 10); const y = new Date(App.state.today + 'T00:00:00Z'); y.setUTCDate(y.getUTCDate() - 1); return d === App.state.today ? tt('النهارده', 'Today') : d === y.toISOString().slice(0, 10) ? tt('امبارح', 'Yesterday') : tt('قبل كده', 'Earlier'); };
    let lastDay = ''; const items = list.map(n => {
      const m = NT[n.type] || ['bell', n.type, n.type, 'var(--neutral-bg)', 'var(--text-2)']; const d = day(n.at); const sep = d !== lastDay ? `<div class="tm-day">${d}</div>` : ''; lastDay = d;
      return `${sep}<div class="tm-notif ${n.read ? '' : 'unread'}" data-action="tm-notif-open" data-id="${n.id}" data-href="${esc(n.link)}"><span class="li-ic" style="background:${m[3]};color:${m[4]}">${I(m[0])}</span><div class="grow" style="min-width:0"><div class="tm-n-text">${esc(L(n.text))}</div><div class="small muted mt-4">${tt(m[1], m[2])} · ${App.ago(n.at)}</div></div>${n.read ? '' : `<button class="btn btn-ghost btn-sm tm-hide-sm" data-action="tm-notif-read" data-id="${n.id}">${I('check')}${tt('مقروء', 'Mark read')}</button><span class="tm-n-dot"></span>`}</div>`;
    }).join('');
    const head = UI.pageHead({ title: tt('الإشعارات', 'Notifications'), sub: unread ? tt(`عندك ${unread} إشعار جديد`, `You have ${unread} unread`) : tt('مفيش جديد — كله مقروء', 'All caught up'), actions: `<a class="btn btn-ghost" href="#/t/settings?tab=notifications">${I('settings')}${tt('تفضيلات الإشعارات', 'Preferences')}</a><button class="btn btn-outline" data-action="mark-all-read" ${unread ? '' : 'disabled'}>${I('check-circle')}${tt('تحديد الكل كمقروء', 'Mark all read')}</button>` });
    const chips = `<div class="chips"><button class="chip ${!type ? 'active' : ''}" data-action="tm-qa" data-k="type" data-v="">${tt('الكل', 'All')} <span class="num">${all.length}</span></button>${types.map(k => `<button class="chip ${type === k ? 'active' : ''}" data-action="tm-qa" data-k="type" data-v="${k}">${I(NT[k][0])}${tt(NT[k][1], NT[k][2])}</button>`).join('')}</div>`;
    return { title: tt('الإشعارات', 'Notifications'), html: `${head}<div class="card"><div class="toolbar between" style="justify-content:space-between">${chips}<label class="check small"><input type="checkbox" ${unreadOnly ? 'checked' : ''} data-change="tm-notif-unread">${tt('غير المقروء بس', 'Unread only')}</label></div>${items || UI.empty({ icon: 'bell', title: unreadOnly ? tt('مفيش إشعارات غير مقروءة', 'No unread notifications') : tt('مفيش إشعارات هنا', 'No notifications here'), text: tt('هنبلغك أول ما يحصل حاجة جديدة.', 'We’ll let you know when something happens.') })}</div>` };
  }, 'notifications');
  App.change('tm-notif-unread', (el) => App.setQuery({ unread: el.checked ? '1' : '' }));
  App.action('tm-notif-open', (el) => { const n = App.state.notifications.find(x => x.id === el.dataset.id); if (n) { n.read = true; App.save(); } App.go(el.dataset.href); });
  App.action('tm-notif-read', (el) => { const n = App.state.notifications.find(x => x.id === el.dataset.id); if (n) { n.read = true; App.save(); App.rerender(); UI.toast(tt('اتعلم كمقروء', 'Marked as read'), 'success'); } });

  // =================================================================== WHATSAPP
  const VARS = [['student_name', 'اسم الطالب', 'Student name'], ['parent_relation', 'صلة ولي الأمر', 'Parent relation'], ['course', 'الكورس', 'Course'], ['amount', 'المبلغ', 'Amount'], ['remaining', 'المتبقي', 'Remaining'], ['pay_link', 'رابط الدفع', 'Pay link'], ['receipt_no', 'رقم الإيصال', 'Receipt no.'], ['exam', 'الامتحان', 'Exam'], ['score', 'الدرجة', 'Score'], ['total', 'الدرجة الكلية', 'Total'], ['percent', 'النسبة', 'Percent'], ['rank', 'الترتيب', 'Rank'], ['group', 'المجموعة', 'Group'], ['place', 'المكان', 'Place'], ['date', 'التاريخ', 'Date'], ['time', 'الوقت', 'Time'], ['code', 'الكود', 'Code'], ['site', 'الموقع', 'Site'], ['period', 'الفترة', 'Period'], ['attendance', 'الحضور', 'Attendance'], ['last_exam', 'آخر امتحان', 'Last exam'], ['progress', 'التقدم', 'Progress'], ['dues', 'المستحقات', 'Dues'], ['teacher', 'المدرس', 'Teacher']];
  const varsFor = (sid) => {
    const s = stu(sid); const me = DB.me(); const d = DB.dues(sid); const due = DB.totalDue(sid);
    const res = DB.studentResults(sid).filter(r => r.status === 'graded').sort((a, b) => (b.submitted || '').localeCompare(a.submitted || ''))[0]; const ex = res && DB.exam(res.examId);
    const g = s.groups[0] && DB.group(s.groups[0]); const rate = DB.attendanceRate(sid);
    const prog = s.enrollments.length ? Math.round(sum(s.enrollments, e => e.progress) / s.enrollments.length) : 0;
    const lastTx = App.state.transactions.find(x => x.studentId === sid && x.status === 'paid');
    return {
      student_name: L(s.name), parent_relation: L(s.parent.relation), course: d[0] ? L(d[0].course.title) : '—', amount: App.money(due || (lastTx ? lastTx.amount : 0)), remaining: App.money(due), pay_link: DB.siteUrl(me) + '/pay', receipt_no: lastTx ? lastTx.id : '—', teacher: L(me.short),
      exam: ex ? L(ex.title) : '—', score: res ? res.score : '—', total: res ? res.total : '—', percent: res ? App.pct(pctOf(res)) : '—', rank: res ? `${DB.rank(res.examId, sid)}/${DB.examResults(res.examId).length}` : '—',
      group: g ? L(g.name) : '—', place: DB.placeName(g ? g.place : s.place), date: App.date(App.state.today), time: g ? App.time(g.slots[0].time) : '—', code: 'FSL-DEMO-2026', site: DB.siteUrl(me),
      period: tt('الأسبوع ده (6–12 ديسمبر)', 'this week (6–12 Dec)'), attendance: rate == null ? '—' : rate + '%', last_exam: ex ? `${L(ex.title)} — ${res.score}/${res.total}` : tt('لسه مفيش', 'none yet'), progress: prog + '%', dues: due ? App.money(due) : tt('مفيش ✅', 'none ✅'),
    };
  };
  /** simulated bulk send with progress; writes to waLog */
  const runSend = (ids, tplId, el, done) => {
    const n = ids.length; if (!n) { UI.toast(tt('مفيش مستلمين', 'No recipients'), 'warning'); return; }
    if (el && el.classList) el.disabled = true; let i = 0;
    const step = () => {
      i = Math.min(n, i + Math.max(1, Math.ceil(n / 8)));
      setHTML('tm-send-prog', `<div class="small mb-4 row between"><span>${tt('بيتبعت…', 'Sending…')}</span><span class="num">${i}/${n}</span></div><div class="tm-progress"><span style="width:${i / n * 100}%"></span></div>`);
      if (i < n) { setTimeout(step, 160); return; }
      let failed = 0;
      ids.forEach(sid => { const fail = sid === 's10'; if (fail) failed++; const row = { id: DB.uid('wl'), at: NOW(), templateId: tplId, to: sid, status: fail ? 'failed' : 'sent' }; if (fail) row.error = B('الرقم غير مسجل على واتساب', 'Number not on WhatsApp'); App.state.waLog.unshift(row); });
      App.save(); if (el && el.classList) el.disabled = false;
      setHTML('tm-send-prog', UI.alert(failed ? 'warning' : 'success', tt(`اتبعت ${n - failed} من ${n}`, `${n - failed} of ${n} sent`), failed ? `<span class="small">${tt(`${failed} فشل — شوف السجل وأعد الإرسال.`, `${failed} failed — check the log to resend.`)} <a href="#/t/whatsapp?tab=log">${tt('السجل', 'Log')}</a></span>` : ''));
      UI.toast(failed ? tt(`اتبعت ${n - failed} رسالة · ${failed} فشلت`, `${n - failed} sent · ${failed} failed`) : tt(`اتبعت ${n} رسالة واتساب ✅`, `${n} WhatsApp messages sent ✅`), failed ? 'warning' : 'success');
      if (done) done();
    };
    step();
  };

  R('/t/whatsapp', (ctx) => {
    const tab = ctx.query.tab || 'templates'; const failed = App.state.waLog.filter(l => l.status === 'failed').length;
    const head = UI.pageHead({ title: tt('واتساب', 'WhatsApp'), sub: tt('قوالب جاهزة، تقارير أولياء الأمور، ورسائل جماعية — من رقمك.', 'Templates, parent reports and broadcasts — from your number.'), actions: `<span class="badge b-success" style="height:32px">${I('whatsapp')}${tt('متصل', 'Connected')} · <span class="ltr">${esc(App.state.whatsappNumber)}</span></span>` });
    const tabs = UI.tabs([{ key: 'templates', label: tt('القوالب', 'Templates'), icon: 'file-text', count: App.state.waTemplates.length }, { key: 'parent-reports', label: tt('تقارير أولياء الأمور', 'Parent reports'), icon: 'user' }, { key: 'broadcast', label: tt('رسالة جماعية', 'Broadcast'), icon: 'send' }, { key: 'log', label: tt('السجل', 'Log'), icon: 'list', count: failed || null }], tab);
    const map = { templates: waTemplatesTab, 'parent-reports': waReportsTab, broadcast: waBroadcastTab, log: waLogTab };
    return { title: tt('واتساب', 'WhatsApp'), html: head + tabs + (map[tab] || waTemplatesTab)(ctx) };
  }, 'whatsapp');

  function waTemplatesTab() {
    const sv = varsFor('s1');
    return `<div class="grid-2">${App.state.waTemplates.map(tp => `<div class="card" style="${tp.enabled ? '' : 'opacity:.75'}"><div class="card-head"><div><h3>${esc(L(tp.name))}</h3><div class="small muted">${esc(L(tp.when))}</div></div><span class="badge ${tp.auto ? 'b-info' : 'b-neutral'} no-dot">${tp.auto ? tt('تلقائي', 'Automatic') : tt('يدوي', 'Manual')}</span></div>
      <div class="card-body"><div class="wa-chat" style="padding:12px;max-height:190px;overflow:hidden">${UI.waBubble(fill(L(tp.body), sv))}</div></div>
      <div class="card-foot row between wrap gap-6"><div class="row gap-16"><label class="row gap-6 small">${UI.switch('en', tp.enabled, `data-change="tm-wa-tg" data-id="${tp.id}" data-k="enabled"`)}${tt('مفعّل', 'Enabled')}</label><label class="row gap-6 small">${UI.switch('au', tp.auto, `data-change="tm-wa-tg" data-id="${tp.id}" data-k="auto" ${tp.enabled ? '' : 'disabled'}`)}${tt('إرسال تلقائي', 'Auto-send')}</label></div><button class="btn btn-sm btn-outline" data-action="tm-wa-edit" data-id="${tp.id}">${I('edit')}${t('common.edit')}</button></div></div>`).join('')}</div>`;
  }
  App.change('tm-wa-tg', (el) => { const tp = waTpl(el.dataset.id); if (!tp) return; tp[el.dataset.k] = el.checked; App.save(); App.rerender(); UI.toast(`${esc(L(tp.name))}: ${el.dataset.k === 'enabled' ? (el.checked ? tt('اتفعّل', 'enabled') : tt('اتوقف', 'disabled')) : (el.checked ? tt('إرسال تلقائي', 'auto-send on') : tt('يدوي', 'manual'))}`, 'success'); });
  const waPrev = (body) => {
    const unknown = (String(body).match(/\{(\w+)\}/g) || []).map(x => x.slice(1, -1)).filter(k => !VARS.some(v => v[0] === k));
    setHTML('tm-wa-prev', UI.waBubble(fill(body, varsFor('s1'))));
    setHTML('tm-wa-warn', unknown.length ? UI.alert('warning', tt('متغيرات مش معروفة', 'Unknown variables'), `<span class="small mono">${unknown.map(u => '{' + esc(u) + '}').join(' ')}</span>`) : '');
    setHTML('tm-wa-len', `${String(body).length} / 1024`);
  };
  App.action('tm-wa-edit', (el) => {
    const tp = waTpl(el.dataset.id); if (!tp) return; const body = L(tp.body);
    UI.modal({
      title: `${tt('تعديل قالب', 'Edit template')}: ${esc(L(tp.name))}`, size: 'xl',
      body: `<div class="grid-2"><div>${fld(tt('نص الرسالة', 'Message text') + ` <span class="badge b-neutral no-dot">${App.lang === 'ar' ? 'العربية' : 'English'}</span>`, `<textarea class="textarea" id="tm-wa-body" rows="9" data-change="tm-wa-live" maxlength="1024">${esc(body)}</textarea>`, `<span id="tm-wa-len">${body.length} / 1024</span>`, '', 'tm-wa-bf', tt('الرسالة مينفعش تبقى فاضية', 'Message cannot be empty'))}
          <div class="label mb-8">${tt('دوس على متغير عشان تضيفه مكان المؤشر', 'Click a variable to insert it at the cursor')}</div><div class="chips">${VARS.map(v => `<button type="button" class="chip tm-var" data-action="tm-wa-var" data-v="${v[0]}" title="${tt(v[1], v[2])}">{${v[0]}}</button>`).join('')}</div><div id="tm-wa-warn" class="mt-12"></div></div>
        <div><div class="label mb-8">${tt('معاينة — مليانة ببيانات محمد علي', 'Preview — filled for Mohamed Ali')}</div><div class="tm-wa-head">${UI.avatar(B('و', 'P'), '#128C7E', 'sm')}<div><b class="small" style="display:block">${tt('ولي أمر محمد علي', 'Parent of Mohamed Ali')}</b><small class="ltr" style="opacity:.8">${esc(stu('s1').parent.phone)}</small></div></div><div class="wa-chat" style="min-height:260px" id="tm-wa-prev">${UI.waBubble(fill(body, varsFor('s1')))}</div></div></div>`,
      foot: `<button class="btn btn-ghost" data-action="tm-wa-reset" data-id="${tp.id}" style="margin-inline-end:auto">${I('refresh')}${tt('رجوع للنص الأصلي', 'Reset to default')}</button><button class="btn btn-outline" data-action="tm-simulated" data-msg="${tt('اتبعتت رسالة تجربة لرقمك', 'Test message sent to your number')}">${I('send')}${tt('رسالة تجربة', 'Send test')}</button><button class="btn btn-primary" data-action="tm-wa-save" data-id="${tp.id}">${I('check')}${t('common.save')}</button>`,
    });
  });
  App.change('tm-wa-live', (el) => waPrev(el.value));
  App.action('tm-wa-var', (el) => {
    const f = document.getElementById('tm-wa-body'); if (!f) return; const ins = '{' + el.dataset.v + '}';
    const s = f.selectionStart != null ? f.selectionStart : f.value.length; const e2 = f.selectionEnd != null ? f.selectionEnd : s;
    f.value = f.value.slice(0, s) + ins + f.value.slice(e2); f.focus(); try { f.setSelectionRange(s + ins.length, s + ins.length); } catch (x) { /* */ } waPrev(f.value);
  });
  App.action('tm-wa-reset', (el) => { const orig = (MOCK.waTemplates || []).find(x => x.id === el.dataset.id); const f = document.getElementById('tm-wa-body'); if (orig && f) { f.value = L(orig.body); waPrev(f.value); UI.toast(tt('رجع النص الأصلي — دوس حفظ للتأكيد', 'Default restored — click Save to keep it'), 'info'); } });
  App.action('tm-wa-save', (el) => {
    const tp = waTpl(el.dataset.id); const v = val('tm-wa-body').trim(); if (!tp) return;
    if (!v) { invalid('tm-wa-bf'); UI.toast(tt('الرسالة فاضية', 'Message is empty'), 'error'); return; }
    tp.body = Object.assign({}, tp.body, { [App.lang]: v }); App.save(); UI.closeModal(); App.rerender(); UI.toast(tt('اتحفظ القالب', 'Template saved'), 'success');
  });

  function waReportsTab(ctx) {
    const q = ctx.query; const pm = q.pm || 'student'; const ps = q.ps || 's1'; const pg = q.pg || 'g1';
    const ids = pm === 'group' ? DB.groupStudents(pg).filter(s => s.status === 'active').map(s => s.id) : [ps];
    const tpl = waTpl('w7'); const first = ids[0];
    const summary = ids.map(id => { const v = varsFor(id); return { id, v, due: DB.totalDue(id) }; });
    return `<div class="split tm-split"><div class="col gap-16"><div class="card"><div class="card-body">
        <div class="mb-16">${UI.seg([{ key: 'student', label: tt('طالب واحد', 'One student') }, { key: 'group', label: tt('مجموعة كاملة', 'Whole group') }], pm, 'tm-pr-mode')}</div>
        ${pm === 'group' ? fld(tt('المجموعة', 'Group'), `<select class="select" data-change="tm-qf" data-k="pg">${DB.groups().map(g => opt(g.id, `${esc(L(g.name))} (${DB.groupStudents(g.id).length})`, g.id === pg)).join('')}</select>`) : fld(t('common.student'), `<select class="select" data-change="tm-qf" data-k="ps">${App.state.students.map(s => opt(s.id, esc(L(s.name)), s.id === ps)).join('')}</select>`)}
        <div class="row between wrap gap-6"><span class="small muted">${tt(`التقرير هيتبعت لـ ${ids.length} ولي أمر`, `Report goes to ${ids.length} parent${ids.length === 1 ? '' : 's'}`)}</span><button class="btn btn-wa" data-action="tm-pr-send" data-ids="${ids.join(',')}" ${ids.length && tpl.enabled ? '' : 'disabled'}>${I('send')}${tt('إرسال التقرير', 'Send report')}</button></div>
        ${tpl.enabled ? '' : `<div class="mt-12">${UI.alert('warning', tt('قالب تقرير ولي الأمر متوقف', 'Parent report template is disabled'), `<a class="small" href="#/t/whatsapp">${tt('فعّله', 'Enable it')}</a>`)}</div>`}
        <div id="tm-send-prog" class="mt-12"></div></div></div>
        <div class="card">${UI.table({ rows: summary, empty: UI.empty({ icon: 'users', title: tt('مفيش طلاب في المجموعة', 'No students in this group') }), cols: [{ label: t('common.student'), main: true, render: r => stuCell(r.id) }, { label: tt('الحضور', 'Attendance'), render: r => r.v.attendance }, { label: tt('آخر امتحان', 'Last exam'), render: r => `<span class="small">${esc(r.v.last_exam)}</span>` }, { label: tt('التقدم', 'Progress'), render: r => r.v.progress }, { label: tt('المستحقات', 'Dues'), render: r => r.due ? `<b style="color:var(--danger)">${App.money(r.due)}</b>` : `<span style="color:var(--success)">✓</span>` }] })}</div></div>
      <div>${first ? `<div class="tm-sticky"><div class="label mb-8">${tt('معاينة الرسالة', 'Message preview')}${ids.length > 1 ? ` — ${sName(first)}` : ''}</div><div class="tm-wa-head">${UI.avatar(stu(first).name, '#128C7E', 'sm')}<div><b class="small" style="display:block">${tt('ولي أمر', 'Parent of')} ${sName(first)}</b><small class="ltr" style="opacity:.8">${esc(stu(first).parent.phone)}</small></div></div><div class="wa-chat" style="min-height:240px">${UI.waBubble(fill(L(tpl.body), varsFor(first)))}</div></div>` : ''}</div></div>`;
  }
  App.action('tm-pr-mode', (el) => App.setQuery({ pm: el.dataset.key }));
  App.action('tm-pr-send', (el) => runSend(el.dataset.ids.split(',').filter(Boolean), 'w7', el));

  const AUD = { group: ['users', 'مجموعة', 'A group', 'w5'], overdue: ['alert', 'المتأخرين في الدفع', 'Overdue payers', 'w1'], absent: ['x-circle', 'غياب النهارده', 'Today’s absentees', 'w4'], all: ['globe', 'كل الطلاب', 'All students', 'w5'] };
  const audience = (aud, bg) => {
    if (aud === 'group') return DB.groupStudents(bg).filter(s => s.status === 'active').map(s => s.id);
    if (aud === 'overdue') return App.state.students.filter(s => DB.totalDue(s.id) > 0).map(s => s.id);
    if (aud === 'absent') { const ids = []; DB.todaySessions({ teacherId: 't1' }).forEach(ss => Object.entries(ss.attendance).forEach(([sid, v]) => { if (v === 'absent' && !ids.includes(sid)) ids.push(sid); })); return ids; }
    return App.state.students.filter(s => s.status === 'active').map(s => s.id);
  };
  function waBroadcastTab(ctx) {
    const q = ctx.query; const aud = AUD[q.aud] ? q.aud : 'group'; const bg = q.bg || 'g1'; const bt = q.bt || AUD[aud][3];
    const ids = audience(aud, bg); const tpl = waTpl(bt) || waTpl('w5');
    const todays = DB.todaySessions({ teacherId: 't1' });
    return `<div class="split tm-split"><div class="card"><div class="card-body">
        <div class="label mb-8">1. ${tt('الجمهور', 'Audience')}</div><div class="radio-cards mb-16">${Object.keys(AUD).map(k => `<button type="button" class="radio-card ${aud === k ? 'active' : ''}" style="font:inherit;text-align:start" data-action="tm-bc-aud" data-key="${k}"><span class="rc-ic">${I(AUD[k][0])}</span><span><b class="small" style="display:block">${tt(AUD[k][1], AUD[k][2])}</b><small class="muted">${audience(k, bg).length} ${tt('مستلم', 'recipients')}</small></span></button>`).join('')}</div>
        ${aud === 'group' ? fld(tt('المجموعة', 'Group'), `<select class="select" data-change="tm-qf" data-k="bg">${DB.groups().map(g => opt(g.id, esc(L(g.name)), g.id === bg)).join('')}</select>`) : ''}
        <div class="label mb-8">2. ${tt('القالب', 'Template')}</div>${fld('', `<select class="select" data-change="tm-qf" data-k="bt">${App.state.waTemplates.map(x => opt(x.id, esc(L(x.name)) + (x.enabled ? '' : ` (${tt('متوقف', 'disabled')})`), x.id === tpl.id, !x.enabled)).join('')}</select>`)}
        <div class="label mb-8">3. ${tt('الإرسال', 'Send')}</div>
        ${ids.length ? `<div class="row between wrap gap-6"><span class="small">${tt(`هتتبعت لـ <b>${ids.length}</b> ولي أمر`, `Will be sent to <b>${ids.length}</b> parents`)}</span><button class="btn btn-wa" data-action="tm-bc-send" data-ids="${ids.join(',')}" data-tpl="${tpl.id}">${I('send')}${tt('إرسال الآن', 'Send now')}</button></div>`
        : UI.alert('neutral', aud === 'absent' ? tt('الحضور لسه ما اتسجلش النهارده', 'Today’s attendance isn’t recorded yet') : tt('مفيش مستلمين', 'No recipients'), `<span class="small">${aud === 'absent' ? tt(`عندك ${todays.length} حصة النهارده — أول حصة ${todays[0] ? App.time(todays[0].time) : ''}. سجّل الحضور الأول.`, `You have ${todays.length} session(s) today — first at ${todays[0] ? App.time(todays[0].time) : ''}. Record attendance first.`) : tt('غيّر الجمهور.', 'Pick another audience.')}</span>`, aud === 'absent' ? `<a class="btn btn-sm btn-outline" href="#/t/attendance">${tt('الحضور', 'Attendance')}</a>` : '')}
        <div id="tm-send-prog" class="mt-12"></div></div></div>
      <div>${ids.length ? `<div class="tm-sticky"><div class="label mb-8">${tt('معاينة', 'Preview')} — ${sName(ids[0])}</div><div class="tm-wa-head">${UI.avatar(stu(ids[0]).name, '#128C7E', 'sm')}<b class="small">${tt('ولي أمر', 'Parent of')} ${sName(ids[0])}</b></div><div class="wa-chat" style="min-height:200px">${UI.waBubble(fill(L(tpl.body), varsFor(ids[0])))}</div><div class="small muted mt-8">${tt('كل رسالة بتتملي ببيانات صاحبها.', 'Each message is personalised.')}</div></div>` : ''}</div></div>`;
  }
  App.action('tm-bc-aud', (el) => App.setQuery({ aud: el.dataset.key, bt: '' }));
  App.action('tm-bc-send', (el) => {
    const ids = el.dataset.ids.split(',').filter(Boolean); const tpl = waTpl(el.dataset.tpl);
    UI.confirm({ title: tt('تأكيد الإرسال الجماعي', 'Confirm broadcast'), body: tt(`هيتبعت «${esc(L(tpl.name))}» لـ ${ids.length} ولي أمر. مينفعش يتلغي بعد الإرسال.`, `“${esc(L(tpl.name))}” will go to ${ids.length} parents. This can’t be undone.`), ok: tt('إرسال', 'Send'), onOk: () => runSend(ids, tpl.id, document.querySelector('[data-action="tm-bc-send"]')) });
  });

  function waLogTab(ctx) {
    const ls = ctx.query.ls || ''; const all = App.state.waLog.slice().sort((a, b) => b.at.localeCompare(a.at)); const list = all.filter(l => !ls || l.status === ls);
    const cnt = (s) => all.filter(l => l.status === s).length;
    return `<div class="tm-stats">${statBox({ label: tt('اتبعتت', 'Sent'), value: all.length, icon: 'send' })}${statBox({ label: tt('وصلت', 'Delivered'), value: cnt('delivered') + cnt('read'), icon: 'check', tone: 'teal' })}${statBox({ label: tt('اتقرت', 'Read'), value: cnt('read'), icon: 'eye', tone: 'success', sub: App.pct(all.length ? cnt('read') / all.length * 100 : 0) })}${statBox({ label: tt('فشلت', 'Failed'), value: cnt('failed'), icon: 'x-circle', tone: 'danger' })}</div>
      <div class="card"><div class="toolbar"><div class="chips">${[['', tt('الكل', 'All')], ['sent', UI.statusLabel('sent')], ['delivered', UI.statusLabel('delivered')], ['read', UI.statusLabel('read')], ['failed', tt('فشلت', 'Failed')]].map(([k, l]) => `<button class="chip ${ls === k ? 'active' : ''}" data-action="tm-qa" data-k="ls" data-v="${k}">${l}</button>`).join('')}</div></div>${UI.table({
        rows: list, empty: UI.empty({ icon: 'whatsapp', title: tt('مفيش رسايل هنا', 'No messages here') }),
        cols: [{ label: t('common.date'), render: l => `<span class="small">${App.datetime(l.at)}</span>` }, { label: tt('القالب', 'Template'), render: l => { const tp = waTpl(l.templateId); return tp ? esc(L(tp.name)) : l.templateId; } }, { label: tt('المستلم', 'Recipient'), main: true, render: l => stuCell(l.to, `${tt('ولي الأمر', 'Parent')} · <span class="ltr">${App.phoneMask(stu(l.to).parent.phone)}</span>`) }, { label: t('common.status'), render: l => `${l.status === 'failed' ? `<span class="badge b-danger">${tt('فشلت', 'Failed')}</span>` : UI.badge(l.status)}${l.error ? `<div class="small" style="color:var(--danger)">${esc(L(l.error))}</div>` : ''}` }, { label: '', render: l => `<div class="btn-group"><button class="btn btn-sm btn-ghost" data-action="tm-wl-view" data-id="${l.id}">${I('eye')}</button>${l.status === 'failed' ? `<button class="btn btn-sm btn-outline" data-action="tm-wl-resend" data-id="${l.id}">${I('refresh')}${tt('إعادة إرسال', 'Resend')}</button>` : ''}</div>` }],
      })}</div>`;
  }
  App.action('tm-wl-view', (el) => { const l = App.state.waLog.find(x => x.id === el.dataset.id); if (!l) return; const tp = waTpl(l.templateId); UI.modal({ title: tp ? esc(L(tp.name)) : tt('رسالة', 'Message'), size: 'sm', body: `<div class="wa-chat">${UI.waBubble(fill(L(tp ? tp.body : ''), varsFor(l.to)), App.time(l.at))}</div><div class="mt-12">${UI.badge(l.status === 'failed' ? 'fail' : l.status, l.status === 'failed' ? tt('فشلت', 'Failed') : '')}</div>`, foot: `<button class="btn btn-primary" data-action="close-modal">${t('common.close')}</button>` }); });
  App.action('tm-wl-resend', (el) => {
    const l = App.state.waLog.find(x => x.id === el.dataset.id); if (!l) return;
    busy(el, () => { l.status = 'sent'; l.at = NOW(); delete l.error; App.save(); App.rerender(); UI.toast(tt('اتعادت المحاولة — الرسالة اتبعتت', 'Retried — message sent'), 'success'); }, 900, tt('بيتبعت…', 'Sending…'));
  });

  // =================================================================== SETTINGS
  const SET_TABS = [['profile', 'user', 'الملف الشخصي', 'Profile'], ['theme', 'palette', 'الثيم والهوية', 'Theme & branding'], ['site', 'globe', 'الموقع والرابط', 'Site & URL'], ['social', 'link', 'التواصل والسوشيال', 'Contact & social'], ['registration', 'user-plus', 'التسجيل', 'Registration'], ['payments', 'card', 'الدفع والكوبونات', 'Payments & coupons'], ['notifications', 'bell', 'الإشعارات', 'Notifications'], ['team', 'users', 'الفريق والصلاحيات', 'Team & permissions'], ['centers', 'building', 'السناتر', 'Centers'], ['security', 'shield', 'الأمان والأجهزة', 'Security & devices'], ['plan', 'star', 'الخطة والفواتير', 'Plan & billing']];
  R('/t/settings', (ctx) => {
    const tab = SET_TABS.some(x => x[0] === ctx.query.tab) ? ctx.query.tab : 'profile';
    const nav = `<nav class="tm-set-nav">${SET_TABS.map(([k, ic, ar, en]) => `<a href="#/t/settings?tab=${k}" class="${k === tab ? 'active' : ''}">${I(ic)}<span>${tt(ar, en)}</span></a>`).join('')}</nav>`;
    const map = { profile: setProfile, theme: setTheme, site: setSite, social: setSocial, registration: setReg, payments: setPay, notifications: setNotif, team: setTeam, centers: setCenters, security: setSecurity, plan: setPlan };
    const cur = SET_TABS.find(x => x[0] === tab);
    return { title: tt('الإعدادات', 'Settings'), html: `${UI.pageHead({ title: tt('الإعدادات', 'Settings'), sub: tt(cur[2], cur[3]) })}<div class="tm-set">${nav}<div style="min-width:0">${map[tab](ctx)}</div></div>` };
  }, 'settings');
  const saveFoot = (label) => `<div class="row end"><button class="btn btn-primary" type="submit">${I('check')}${label || t('common.save')}</button></div>`;
  const sw = (name, on, label, hint, attrs = '') => `<div class="tm-perm" style="margin-bottom:8px"><span><b class="small" style="display:block">${label}</b>${hint ? `<small class="muted">${hint}</small>` : ''}</span>${UI.switch(name, on, attrs)}</div>`;

  // ---------------- profile
  function setProfile() {
    const me = DB.me();
    return `<form class="card" data-submit="tm-prof-save" novalidate><div class="card-head"><h3>${tt('بياناتك', 'Your details')}</h3></div><div class="card-body">
      <div class="row gap-16 mb-24 wrap"><span class="avatar xl" style="background:${me.theme.primary}">${esc(me.initials)}</span><div class="col gap-6"><b>${esc(L(me.name))}</b><span class="muted small">${esc(L(me.subject))} · ${tt(`${me.years} سنة خبرة`, `${me.years} years`)}</span><div class="row gap-6"><button type="button" class="btn btn-sm btn-outline" data-action="tm-simulated" data-msg="${tt('اترفعت الصورة (محاكاة)', 'Photo uploaded (simulated)')}">${I('upload')}${tt('رفع صورة', 'Upload photo')}</button></div></div></div>
      <div class="form-grid">
        ${fld(tt('الاسم بالعربي', 'Name (Arabic)'), `<input class="input" name="name_ar" value="${esc(me.name.ar)}">`, '', '', 'tm-pf-n', tt('الاسم مطلوب', 'Name is required'))}
        ${fld(tt('الاسم بالإنجليزي', 'Name (English)'), `<input class="input ltr" style="display:block" name="name_en" value="${esc(me.name.en)}">`)}
        ${fld(tt('اسم المنصة (عربي)', 'Platform name (Arabic)'), `<input class="input" name="platform_ar" value="${esc(me.platform.ar)}">`)}
        ${fld(tt('اسم المنصة (إنجليزي)', 'Platform name (English)'), `<input class="input ltr" style="display:block" name="platform_en" value="${esc(me.platform.en)}">`)}
        ${fld(tt('الموبايل', 'Mobile'), `<input class="input ltr" style="display:block" name="phone" value="${esc(me.phone)}">`, '', '', 'tm-pf-p', tt('رقم مصري من 11 رقم يبدأ بـ 01', '11-digit Egyptian number starting with 01'))}
        ${fld(tt('الإيميل', 'Email'), `<input class="input ltr" style="display:block" name="email" type="email" value="${esc(me.email)}">`)}
        ${fld(tt('المادة', 'Subject'), `<input class="input" name="subject" value="${esc(L(me.subject))}">`)}
        ${fld(tt('سنين الخبرة', 'Years of experience'), `<input class="input" type="number" name="years" value="${me.years}">`)}
        ${fld(tt('نبذة عنك', 'Bio'), `<textarea class="textarea" name="bio" rows="3">${esc(L(me.bio))}</textarea>`, tt('بتظهر في قسم «عن المدرس» في موقعك.', 'Shown in the “About” section of your site.'), 'full')}
      </div>${saveFoot()}</div></form>`;
  }
  App.submit('tm-prof-save', (d) => {
    const me = DB.me(); let ok = true; invalid('tm-pf-n', false); invalid('tm-pf-p', false);
    if (!String(d.name_ar || '').trim()) { invalid('tm-pf-n'); ok = false; }
    if (!/^01\d{9}$/.test(String(d.phone || '').trim())) { invalid('tm-pf-p'); ok = false; }
    if (!ok) { UI.toast(tt('راجع الحقول', 'Check the fields'), 'error'); return; }
    me.name = B(d.name_ar.trim(), (d.name_en || '').trim() || me.name.en); me.platform = B((d.platform_ar || '').trim() || me.platform.ar, (d.platform_en || '').trim() || me.platform.en);
    me.phone = d.phone.trim(); me.email = (d.email || '').trim(); me.years = parseInt(d.years, 10) || me.years;
    me.subject = Object.assign({}, me.subject, { [App.lang]: (d.subject || '').trim() || L(me.subject) }); me.bio = Object.assign({}, me.bio, { [App.lang]: d.bio || '' });
    App.save(); App.rerender(); UI.toast(tt('اتحفظ ملفك الشخصي', 'Profile saved'), 'success');
  });

  // ---------------- theme
  const ALLSEC = ['hero', 'courses', 'about', 'top', 'groups', 'reviews', 'faq', 'contact'];
  const SECN = { hero: ['الواجهة الرئيسية', 'Hero'], courses: ['الكورسات', 'Courses'], about: ['عن المدرس', 'About'], top: ['أوائل الطلاب', 'Top students'], groups: ['المجموعات والمواعيد', 'Groups & times'], reviews: ['آراء الطلاب', 'Reviews'], faq: ['أسئلة شائعة', 'FAQ'], contact: ['تواصل', 'Contact'] };
  const PRESETS = { formal: ['رسمي', 'Formal', 'كلاسيكي هادي، زوايا حادة وخط كوفي', 'Calm and classic, sharp corners'], modern: ['عصري', 'Modern', 'نظيف ومتوازن بتدرجات ناعمة', 'Clean and balanced with soft gradients'], vivid: ['مبهج', 'Vibrant', 'ألوان جريئة وأشكال دائرية', 'Bold colors, rounded shapes'], dark: ['داكن', 'Dark', 'خلفية غامقة وإضاءة بلون البراند', 'Dark canvas with brand glow'] };
  const PAIRS = [['#3B3FD8', '#0E9F9A'], ['#1E3A5F', '#C08A2E'], ['#059669', '#7C3AED'], ['#E11D48', '#F59E0B'], ['#0369A1', '#F97316'], ['#7C3AED', '#DB2777'], ['#0F766E', '#84CC16'], ['#FDE047', '#A3E635']];
  const FONTS = { plex: ['IBM Plex Sans Arabic', "'IBM Plex Sans Arabic'"], cairo: ['Cairo', "'Cairo'"], tajawal: ['Tajawal', "'Tajawal'"] };
  const published = () => { const me = DB.me(); const th = me.theme; return { preset: th.preset, primary: th.primary, secondary: th.secondary, font: th.font || 'plex', secs: th.sections.filter(k => ALLSEC.includes(k)).map(k => ({ k, on: true })).concat(ALLSEC.filter(k => !th.sections.includes(k)).map(k => ({ k, on: false }))), tagline: clone(me.tagline), logo: me.logoMode || 'initials', initials: me.initials }; };
  const draft = () => { const s = App.state.session; if (!s.themeDraft || !s.themeDraft.secs) s.themeDraft = published(); return s.themeDraft; };
  const dirty = () => !!App.state.session.themeDraft && JSON.stringify(App.state.session.themeDraft) !== JSON.stringify(published());
  const lum = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return 0; const n = parseInt(m[1], 16); const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]; };
  const contrast = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  const darken = (hex, f) => { const n = parseInt(hex.slice(1), 16); return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.round(v * f).toString(16).padStart(2, '0')).join('').toUpperCase(); };
  const fixColor = (hex) => { let c = hex; for (let i = 0; i < 40 && contrast(c, '#FFFFFF') < 4.5; i++) c = darken(c, 0.92); return c; };
  const contrastHtml = (d) => {
    const r = contrast(d.primary, '#FFFFFF'); const rs = r.toFixed(1) + ':1';
    if (r < 3) return UI.alert('danger', tt(`اللون الأساسي فاتح جدًا (${rs})`, `Primary color is too light (${rs})`), `<span class="small">${tt('الكلام الأبيض على الزراير مش هيتقري. اختار درجة أغمق.', 'White text on buttons will be unreadable. Pick a darker shade.')}</span>`, `<button class="btn btn-sm btn-outline" data-action="tm-th-fix">${tt('صلّحه تلقائيًا', 'Auto-fix')}</button>`);
    if (r < 4.5) return UI.alert('warning', tt(`التباين مقبول بس مش مثالي (${rs})`, `Contrast is borderline (${rs})`), `<span class="small">${tt('ممكن يبقى صعب على بعض الطلاب يقروا النص الصغير.', 'Small text may be hard to read for some students.')}</span>`, `<button class="btn btn-sm btn-outline" data-action="tm-th-fix">${tt('حسّن التباين', 'Improve')}</button>`);
    return `<div class="small row gap-6" style="color:var(--success)">${I('check-circle').replace('<svg', '<svg style="width:15px;height:15px"')}${tt(`التباين ممتاز (${rs}) — مناسب للقراءة`, `Great contrast (${rs}) — accessible`)}</div>`;
  };
  const tileHtml = (d) => Object.keys(PRESETS).map(p => `<div class="theme-tile ${d.preset === p ? 'active' : ''}" data-action="tm-th-set" data-k="preset" data-v="${p}" role="button" tabindex="0"><div class="tt-prev"><div class="themed tm-tile" ${UI.themeAttrs({ preset: p, primary: d.primary, secondary: d.secondary, font: d.font })}><div class="tl-head"><i></i><span></span></div><div class="tl-hero"><span></span><span class="s2"></span><b></b></div><div class="tl-cards"><i></i><i></i><i></i></div></div></div><div class="tt-meta"><div><b class="small" style="display:block">${tt(PRESETS[p][0], PRESETS[p][1])}</b><small class="muted">${tt(PRESETS[p][2], PRESETS[p][3])}</small></div>${d.preset === p ? `<span class="badge b-primary no-dot">${I('check')}</span>` : ''}</div></div>`).join('');
  const miniSite = (d, dev) => {
    const me = DB.me(); const th = { preset: d.preset, primary: d.primary, secondary: d.secondary, font: d.font };
    const mark = d.logo === 'image' ? `<span class="ms-mark">${I('graduation')}</span>` : `<span class="ms-mark">${esc(d.initials || '؟')}</span>`;
    const cs = DB.courses().filter(c => c.status === 'published' && !c.hidden).slice(0, 3);
    const tops = DB.examResults('e1').slice(0, 3);
    const blocks = {
      hero: () => `<div class="ms-hero">${d.preset === 'formal' || d.preset === 'dark' ? `<div class="ms-portrait">${esc(d.initials)}</div>` : ''}<div class="grow"><h2>${esc(L(d.tagline) || '')}</h2><p>${esc(L(me.short))} · ${esc(L(me.subject))} · ${tt(`${me.years} سنة خبرة`, `${me.years} yrs`)}</p><span class="ms-btn">${tt('اشترك دلوقتي', 'Enroll now')}</span><span class="ms-btn o">${tt('شوف الكورسات', 'Browse courses')}</span>${d.preset === 'modern' || d.preset === 'vivid' ? `<div class="ms-chips mt-12"><span>👨‍🎓 1,800+</span><span>⭐ 4.9</span><span>🏆 ${tt('أوائل الجمهورية', 'Top-ranked')}</span></div>` : ''}</div></div>`,
      courses: () => `<div class="ms-sec"><div class="ms-title">${tt('الكورسات', 'Courses')}</div><div class="ms-cards">${cs.map(c => `<div class="ms-card">${UI.courseCover(c)}<div class="mt-8" style="font-weight:700;font-size:11.5px">${esc(L(c.title))}</div><div class="ms-row mt-4" style="justify-content:space-between"><span class="ms-price">${App.money(c.price)}</span><span class="ms-muted" style="font-size:10.5px">${UI.saleTypeLabel(c.saleType)}</span></div></div>`).join('')}</div></div>`,
      about: () => `<div class="ms-sec"><div class="ms-title">${tt('عن المدرس', 'About')}</div><div class="ms-card" style="padding:12px">${esc(L(me.bio))}</div></div>`,
      top: () => `<div class="ms-sec"><div class="ms-title">${tt('أوائل الطلاب', 'Top students')}</div><div class="ms-row">${tops.map((r, i) => `<div class="ms-card ms-row" style="padding:8px 10px">${['🥇', '🥈', '🥉'][i]} <b style="font-size:11.5px">${esc(L(stu(r.studentId).name).split(' ')[0])}</b> <span class="ms-pill">${App.pct(pctOf(r))}</span></div>`).join('')}</div></div>`,
      groups: () => `<div class="ms-sec"><div class="ms-title">${tt('المجموعات والمواعيد', 'Groups & times')}</div><div class="col gap-6">${DB.groups().slice(0, 3).map(g => `<div class="ms-card ms-row" style="justify-content:space-between;padding:8px 10px"><b style="font-size:11.5px">${esc(L(g.name))}</b><span class="ms-muted" style="font-size:11px">${esc(DB.placeName(g.place))}</span></div>`).join('')}</div></div>`,
      reviews: () => `<div class="ms-sec"><div class="ms-title">${tt('آراء الطلاب', 'Reviews')}</div><div class="ms-cards" style="grid-template-columns:repeat(${dev === 'mobile' ? 1 : 2},minmax(0,1fr))">${App.state.reviews.slice(0, 2).map(r => `<div class="ms-card" style="padding:10px"><div style="color:#F59E0B">${'★'.repeat(r.stars)}</div><div style="font-size:11.5px">“${esc(L(r.text))}”</div><div class="ms-muted mt-4" style="font-size:10.5px">— ${esc(L(r.name))}</div></div>`).join('')}</div></div>`,
      faq: () => `<div class="ms-sec"><div class="ms-title">${tt('أسئلة شائعة', 'FAQ')}</div>${App.state.faq.slice(0, 2).map(f => `<div class="ms-card mb-8" style="padding:8px 10px"><b style="font-size:11.5px">${esc(L(f.q))}</b></div>`).join('')}</div>`,
      contact: () => `<div class="ms-sec"><div class="ms-title">${tt('تواصل', 'Contact')}</div><div class="ms-row"><span class="ms-pill">WhatsApp · <span class="ltr">${esc(me.phone)}</span></span><span class="ms-pill">Facebook</span><span class="ms-pill">YouTube</span></div></div>`,
    };
    const body = d.secs.filter(x => x.on && blocks[x.k]).map(x => blocks[x.k]()).join('') || `<div class="ms-sec ms-muted">${tt('كل الأقسام مخفية', 'All sections are hidden')}</div>`;
    const site = `<div class="themed tm-ms ${dev === 'mobile' ? 'mob' : ''}" ${UI.themeAttrs(th)}><div class="ms-head">${mark}<b>${esc(L(me.platform))}</b><nav class="ms-nav"><span>${tt('الكورسات', 'Courses')}</span><span>${tt('المواعيد', 'Schedule')}</span><span>${tt('عن المدرس', 'About')}</span></nav><span class="ms-cta">${tt('دخول', 'Log in')}</span></div>${body}<div class="ms-foot">© 2026 ${esc(L(me.platform))} · ${tt('مدعوم بواسطة فَصْل', 'Powered by Fasl')}</div></div>`;
    const url = `${esc(App.state.tmSite ? App.state.tmSite.subdomain : me.slug)}.${App.state.platform.domain}`;
    return dev === 'mobile' ? `<div class="mobile-frame-wrap"><div class="phone"><div class="phone-screen">${site}</div></div></div>` : `<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span class="url">https://${url}</span></div><div class="tm-scroll">${site}</div></div>`;
  };
  const refreshLive = () => { const d = draft(); setHTML('tm-th-preview', miniSite(d, App.state.session.tmPrevDev || 'desktop')); setHTML('tm-th-contrast', contrastHtml(d)); setHTML('tm-th-tiles', tileHtml(d)); setHTML('tm-th-state', themeState()); };
  const themeState = () => dirty() ? `<span class="badge b-warning">${tt('تغييرات غير منشورة', 'Unpublished changes')}</span>` : `<span class="badge b-success">${tt('مطابق للمنشور', 'Matches published')}</span>`;
  function setTheme() {
    const d = draft(); const dev = App.state.session.tmPrevDev || 'desktop'; const me = DB.me(); const isDirty = dirty();
    const colorRow = (k, label) => `<div class="field"><label>${label}</label><div class="row gap-6 wrap"><input type="color" id="tm-col-${k}" value="${d[k]}" data-change="tm-th-color" data-k="${k}" style="width:44px;height:40px;padding:2px;border:1px solid var(--border-2);border-radius:10px;background:var(--surface);cursor:pointer" aria-label="${label}"><input class="input mono" id="tm-hex-${k}" style="width:120px" value="${d[k]}" maxlength="7" data-change="tm-th-hex" data-k="${k}"></div></div>`;
    const controls = `
      <div class="card mb-16"><div class="card-head"><h3>1. ${tt('اختار الثيم', 'Choose a theme')}</h3><span class="small muted">${tt('بيغيّر التصميم مش اللون بس', 'Changes the layout, not just color')}</span></div><div class="card-body"><div class="tm-tiles" id="tm-th-tiles">${tileHtml(d)}</div></div></div>
      <div class="card mb-16"><div class="card-head"><h3>2. ${tt('الألوان', 'Colors')}</h3></div><div class="card-body">
        <div class="label mb-8">${tt('مجموعات جاهزة', 'Ready palettes')}</div><div class="row wrap gap-6 mb-16">${PAIRS.map(([p, s]) => `<button type="button" class="swatch ${d.primary.toUpperCase() === p && d.secondary.toUpperCase() === s ? 'active' : ''}" style="background:linear-gradient(135deg,${p} 50%,${s} 50%)" data-action="tm-th-pair" data-p="${p}" data-s="${s}" aria-label="${p} ${s}" data-tip="${p} / ${s}"></button>`).join('')}</div>
        <div class="form-grid">${colorRow('primary', tt('اللون الأساسي', 'Primary color'))}${colorRow('secondary', tt('اللون الثانوي', 'Secondary color'))}</div><div id="tm-th-contrast">${contrastHtml(d)}</div></div></div>
      <div class="card mb-16"><div class="card-head"><h3>3. ${tt('الخط', 'Font')}</h3></div><div class="card-body"><div class="radio-cards">${Object.keys(FONTS).map(f => `<button type="button" class="radio-card ${d.font === f ? 'active' : ''}" style="font:inherit;text-align:start;flex-direction:column" data-action="tm-th-set" data-k="font" data-v="${f}"><span class="tm-font-card" style="font-family:${FONTS[f][1]},sans-serif">أهلًا بيك يا بطل</span><small class="muted">${FONTS[f][0]}</small></button>`).join('')}</div></div></div>
      <div class="card mb-16"><div class="card-head"><h3>4. ${tt('اللوجو والغلاف', 'Logo & cover')}</h3></div><div class="card-body">
        <div class="mb-12">${UI.seg([{ key: 'initials', label: tt('حروف', 'Initials') }, { key: 'image', label: tt('صورة لوجو', 'Logo image') }], d.logo, 'tm-th-logo')}</div>
        ${d.logo === 'image' ? `<div class="upload mb-12" data-action="tm-th-upload">${I('upload')}<div><b>${tt('ارفع اللوجو', 'Upload logo')}</b></div><div class="small">PNG / SVG · 512×512 ${tt('(محاكاة)', '(simulated)')}</div></div>` : fld(tt('الحروف (حرف أو اتنين)', 'Initials (1–2 letters)'), `<input class="input" maxlength="2" style="width:120px" value="${esc(d.initials)}" data-change="tm-th-text" data-k="initials">`)}
        ${fld(tt('جملة الغلاف', 'Cover tagline') + ` <span class="badge b-neutral no-dot">${App.lang === 'ar' ? 'العربية' : 'English'}</span>`, `<input class="input" maxlength="80" value="${esc(L(d.tagline))}" data-change="tm-th-text" data-k="tagline">`, tt('بدّل اللغة من فوق عشان تكتب النسخة التانية.', 'Switch language at the top to edit the other version.'))}
      </div></div>
      <div class="card"><div class="card-head"><h3>5. ${tt('أقسام الصفحة الرئيسية', 'Homepage sections')}</h3><span class="small muted">${tt(`${d.secs.filter(x => x.on).length} ظاهر`, `${d.secs.filter(x => x.on).length} visible`)}</span></div><div class="card-body">${d.secs.map((x, i) => `<div class="tm-sec-row ${x.on ? '' : 'off'}"><span class="drag-handle">${I('grip')}</span><span class="grow">${tt(SECN[x.k][0], SECN[x.k][1])}</span><button type="button" class="btn btn-ghost btn-icon btn-sm" data-action="tm-th-move" data-i="${i}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="up">${I('chevron-up')}</button><button type="button" class="btn btn-ghost btn-icon btn-sm" data-action="tm-th-move" data-i="${i}" data-d="1" ${i === d.secs.length - 1 ? 'disabled' : ''} aria-label="down">${I('chevron-down')}</button>${UI.switch('sec_' + x.k, x.on, `data-change="tm-th-sec" data-k="${x.k}" ${x.k === 'hero' ? 'disabled' : ''}`)}</div>`).join('')}<div class="small muted mt-8">${tt('الواجهة الرئيسية دايمًا ظاهرة.', 'The hero is always visible.')}</div></div></div>`;
    const preview = `<div class="tm-sticky"><div class="card"><div class="card-head"><h3>${I('eye').replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-3px"')} ${tt('معاينة مباشرة', 'Live preview')}</h3>${UI.seg([{ key: 'desktop', label: tt('كمبيوتر', 'Desktop') }, { key: 'mobile', label: tt('موبايل', 'Mobile') }], dev, 'tm-th-dev')}</div><div class="card-body tm-prev-frame" style="background:var(--surface-2)" id="tm-th-preview">${miniSite(d, dev)}</div><div class="card-foot small muted">${tt('المعاينة بتعرض المسودة — الطلاب لسه شايفين النسخة المنشورة.', 'The preview shows your draft — students still see the published version.')}</div></div></div>`;
    return `<div class="card mb-16"><div class="card-body row between wrap gap-12"><div class="row gap-12"><span id="tm-th-state">${themeState()}</span><span class="small muted">${tt('المنشور حاليًا:', 'Published:')} <b>${tt(PRESETS[me.theme.preset][0], PRESETS[me.theme.preset][1])}</b> <span class="swatch" style="display:inline-block;width:16px;height:16px;vertical-align:-3px;border-radius:5px;background:${me.theme.primary}"></span></span></div>
      <div class="btn-group"><a class="btn btn-ghost" href="#/site/${me.slug}">${I('external')}${tt('عرض موقعي', 'View site')}</a><button class="btn btn-outline" data-action="tm-th-revert" ${isDirty ? '' : 'disabled'}>${I('refresh')}${tt('رجوع للمنشور', 'Revert to published')}</button><button class="btn btn-primary" data-action="tm-th-publish" ${isDirty ? '' : 'disabled'}>${I('rocket')}${tt('نشر التغييرات', 'Publish changes')}</button></div></div></div>
      <div class="tm-th-grid"><div>${controls}</div><div>${preview}</div></div>`;
  }
  const thSave = (rer = true) => { App.save(); if (rer) App.rerender(); else refreshLive(); };
  App.action('tm-th-set', (el) => { draft()[el.dataset.k] = el.dataset.v; thSave(); });
  App.action('tm-th-logo', (el) => { draft().logo = el.dataset.key; thSave(); });
  App.action('tm-th-dev', (el) => { App.state.session.tmPrevDev = el.dataset.key; thSave(); });
  App.action('tm-th-pair', (el) => { const d = draft(); d.primary = el.dataset.p; d.secondary = el.dataset.s; thSave(); });
  App.action('tm-th-fix', () => { const d = draft(); const before = d.primary; d.primary = fixColor(d.primary); thSave(); UI.toast(tt(`اللون اتعدّل من ${before} لـ ${d.primary}`, `Color adjusted from ${before} to ${d.primary}`), 'success'); });
  App.action('tm-th-upload', () => busy(null, () => { draft().logo = 'image'; thSave(); UI.toast(tt('اترفع اللوجو (محاكاة)', 'Logo uploaded (simulated)'), 'success'); }, 500));
  App.change('tm-th-color', (el) => { const d = draft(); d[el.dataset.k] = el.value.toUpperCase(); const h = document.getElementById('tm-hex-' + el.dataset.k); if (h) h.value = d[el.dataset.k]; thSave(false); });
  App.change('tm-th-hex', (el) => { let v = el.value.trim(); if (v && v[0] !== '#') v = '#' + v; if (!/^#[0-9a-f]{6}$/i.test(v)) return; draft()[el.dataset.k] = v.toUpperCase(); const c = document.getElementById('tm-col-' + el.dataset.k); if (c) c.value = v; thSave(false); });
  App.change('tm-th-text', (el) => { const d = draft(); if (el.dataset.k === 'initials') d.initials = el.value.slice(0, 2); else d.tagline = Object.assign({}, d.tagline, { [App.lang]: el.value }); thSave(false); });
  App.change('tm-th-sec', (el) => { const x = draft().secs.find(s => s.k === el.dataset.k); if (x && x.k !== 'hero') x.on = el.checked; thSave(); });
  App.action('tm-th-move', (el) => { const s = draft().secs; const i = +el.dataset.i; const j = i + (+el.dataset.d); if (j < 0 || j >= s.length) return; [s[i], s[j]] = [s[j], s[i]]; thSave(); });
  App.action('tm-th-publish', () => {
    if (!dirty()) return; const d = draft();
    UI.confirm({
      title: tt('نشر الثيم الجديد؟', 'Publish the new theme?'), ok: tt('نشر', 'Publish'),
      body: `${tt('التغييرات هتظهر فورًا في موقعك وفي تطبيق الطلاب.', 'Changes go live immediately on your site and in the student app.')}${contrast(d.primary, '#FFFFFF') < 3 ? `<br><b style="color:var(--danger)">${tt('تنبيه: اللون الأساسي فاتح جدًا.', 'Warning: primary color is very light.')}</b>` : ''}`,
      onOk: () => { const me = DB.me(); me.theme = Object.assign({}, me.theme, { preset: d.preset, primary: d.primary, secondary: d.secondary, font: d.font, sections: d.secs.filter(x => x.on).map(x => x.k) }); me.tagline = clone(d.tagline); me.initials = d.initials || me.initials; me.logoMode = d.logo; App.state.session.themeDraft = null; App.save(); App.rerender(); UI.toast(`${tt('اتنشر الثيم 🎉', 'Theme published 🎉')} <a href="#/site/${me.slug}" style="color:#93C5FD;font-weight:700">${tt('شوف موقعك', 'View site')}</a>`, 'success'); },
    });
  });
  App.action('tm-th-revert', () => UI.confirm({ title: tt('الرجوع للنسخة المنشورة؟', 'Revert to the published version?'), body: tt('كل التعديلات اللي لسه ما اتنشرتش هتتمسح.', 'All unpublished edits will be discarded.'), ok: tt('رجوع', 'Revert'), danger: true, onOk: () => { App.state.session.themeDraft = null; App.save(); App.rerender(); UI.toast(tt('رجعنا للنسخة المنشورة', 'Reverted to published'), 'success'); } }));

  // ---------------- site
  const TAKEN = ['mona', 'tarek', 'nada', 'alnour', 'alawael', 'www', 'admin', 'app', 'api', 'fasl'];
  function setSite() {
    const s = App.state.tmSite; const me = DB.me();
    return `<form class="card mb-16" data-submit="tm-site-save" novalidate><div class="card-head"><h3>${tt('رابط موقعك', 'Your site address')}</h3><a class="small" href="#/site/${me.slug}">${I('external').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('فتح الموقع', 'Open site')}</a></div><div class="card-body">
        ${fld(tt('الرابط الفرعي (Subdomain)', 'Subdomain'), `<div class="row gap-6 wrap"><div class="input-group grow ltr" style="direction:ltr;min-width:220px"><input class="input" name="subdomain" id="tm-sub" value="${esc(s.subdomain)}" data-change="tm-sub-live" style="text-align:left"><span class="addon">.${App.state.platform.domain}</span></div><button type="button" class="btn btn-outline" data-action="tm-sub-check">${I('search')}${tt('اتأكد إنه متاح', 'Check availability')}</button></div><div id="tm-sub-msg" class="small mt-4"></div>`, tt('حروف إنجليزي صغيرة وأرقام وشرطة، من 3 لـ 30 حرف.', 'Lowercase letters, digits and hyphens, 3–30 chars.'), '', 'tm-sub-f')}
        ${fld(`${tt('دومين خاص', 'Custom domain')} <span class="badge b-purple no-dot">${tt('قريبًا — خطة أعلى', 'Coming soon — higher plan')}</span>`, `<input class="input ltr" style="display:block" placeholder="www.mr-ahmed.com" disabled>`, tt('اربط دومينك الخاص في الخطة «سنتر» لما الميزة تنزل.', 'Connect your own domain on the Center plan once released.'))}
        <div class="form-grid">${fld(tt('عنوان الموقع (SEO)', 'Site title (SEO)'), `<input class="input" name="title" value="${esc(s.title || L(me.platform))}">`)}${fld(tt('وصف قصير', 'Short description'), `<input class="input" name="desc" value="${esc(s.desc || L(me.tagline))}">`)}</div>
        ${sw('visible', s.visible, tt('الموقع ظاهر للعامة', 'Site is public'), tt('لو قفلته، الطلاب المسجلين بس يقدروا يدخلوا.', 'If off, only signed-in students can access it.'))}
        ${sw('maintenance', s.maintenance, tt('وضع الصيانة', 'Maintenance mode'), tt('يعرض رسالة «راجعين قريب» للزوار.', 'Shows a “back soon” message to visitors.'))}
        ${saveFoot()}</div></form>`;
  }
  let subOk = null;
  App.change('tm-sub-live', () => { subOk = null; setHTML('tm-sub-msg', ''); });
  const subValid = (v) => /^[a-z0-9](?:[a-z0-9-]{1,28})[a-z0-9]$/.test(v);
  App.action('tm-sub-check', (el) => {
    const v = val('tm-sub').trim().toLowerCase();
    if (!subValid(v)) { invalid('tm-sub-f'); setHTML('tm-sub-msg', ''); return; } invalid('tm-sub-f', false);
    busy(el, () => { subOk = !TAKEN.includes(v) || v === DB.me().slug; setHTML('tm-sub-msg', subOk ? `<span style="color:var(--success)">${I('check-circle').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} <span class="ltr">${esc(v)}.${App.state.platform.domain}</span> ${tt('متاح!', 'is available!')}</span>` : `<span style="color:var(--danger)">${I('x-circle').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('محجوز — جرّب اسم تاني', 'Taken — try another')} (${esc(v)}-math?)</span>`); }, 700, tt('بنتأكد…', 'Checking…'));
  });
  App.submit('tm-site-save', (d) => {
    const s = App.state.tmSite; const v = String(d.subdomain || '').trim().toLowerCase();
    if (!subValid(v)) { invalid('tm-sub-f'); UI.toast(tt('الرابط مش صالح', 'Invalid subdomain'), 'error'); return; }
    if (TAKEN.includes(v) && v !== DB.me().slug) { setHTML('tm-sub-msg', `<span style="color:var(--danger)">${tt('الرابط ده محجوز', 'This subdomain is taken')}</span>`); UI.toast(tt('الرابط محجوز', 'Subdomain taken'), 'error'); return; }
    const changed = v !== s.subdomain; s.subdomain = v; s.title = d.title || ''; s.desc = d.desc || ''; s.visible = !!d.visible; s.maintenance = !!d.maintenance;
    App.save(); App.rerender(); UI.toast(changed ? tt(`اتحفظ — رابطك الجديد ${v}.${App.state.platform.domain} (في العرض الرابط الداخلي بيفضل #/site/ahmed)`, `Saved — your new address is ${v}.${App.state.platform.domain} (the demo keeps #/site/ahmed)`) : tt('اتحفظت إعدادات الموقع', 'Site settings saved'), 'success');
  });

  // ---------------- social
  function setSocial() {
    const so = DB.me().social || {};
    const row = (k, label, ph) => fld(label, `<div class="input-group ltr" style="direction:ltr"><span class="addon">${ph}</span><input class="input" name="${k}" value="${esc(so[k] || '')}" style="text-align:left"></div>`);
    return `<form class="card" data-submit="tm-social-save"><div class="card-head"><h3>${tt('بيانات التواصل والسوشيال', 'Contact & social links')}</h3></div><div class="card-body"><div class="form-grid">
      ${row('whatsapp', tt('واتساب للتواصل', 'Contact WhatsApp'), '+20')}${row('facebook', 'Facebook', 'https://')}${row('youtube', 'YouTube', 'https://')}${row('instagram', 'Instagram', '@')}${row('tiktok', 'TikTok', '@')}${row('telegram', 'Telegram', 't.me/')}
      ${fld(tt('عنوان / ملاحظة للتواصل', 'Address / contact note'), `<textarea class="textarea" name="note" rows="2">${esc(so.note || tt('للاستفسار: واتساب من 12 ظهرًا لـ 9 مساءً', 'Questions: WhatsApp 12 PM – 9 PM'))}</textarea>`, '', 'full')}
      </div>${saveFoot()}</div></form>`;
  }
  App.submit('tm-social-save', (d) => { const me = DB.me(); me.social = Object.assign({}, me.social, d); App.save(); App.rerender(); UI.toast(tt('اتحفظت روابط التواصل — هتظهر في موقعك', 'Contact links saved — shown on your site'), 'success'); });

  // ---------------- registration
  function setReg() {
    const r = App.state.tmReg;
    return `<form class="card" data-submit="tm-reg-save"><div class="card-head"><h3>${tt('تسجيل الطلاب الجداد', 'New student registration')}</h3></div><div class="card-body">
      ${sw('open', r.open, tt('التسجيل مفتوح', 'Registration open'), tt('أي حد يقدر يعمل حساب من موقعك.', 'Anyone can create an account from your site.'))}
      ${sw('otp', r.otp, tt('تأكيد الموبايل بكود OTP', 'Verify mobile with OTP'), tt('بيقلل الحسابات الوهمية.', 'Reduces fake accounts.'))}
      ${sw('parentPhone', r.parentPhone, tt('رقم ولي الأمر إجباري', 'Parent phone required'), tt('عشان تقارير وتنبيهات الواتساب.', 'Needed for WhatsApp reports and alerts.'))}
      ${sw('askSchool', r.askSchool, tt('اسأل عن المدرسة', 'Ask for school name'), '')}
      ${sw('approve', r.approve, tt('موافقة يدوية على كل طالب', 'Manually approve each student'), tt('الطالب مش هيدخل غير بعد موافقتك أو موافقة مساعدك.', 'Students wait for your or your assistant’s approval.'))}
      ${fld(tt('الصفوف المسموح بيها', 'Allowed grades'), `<div class="chips">${[['g10', tt('أولى ثانوي', 'Grade 10')], ['g11', tt('تانية ثانوي', 'Grade 11')], ['g12', tt('تالتة ثانوي', 'Grade 12')]].map(([k, l]) => `<label class="chip"><input type="checkbox" name="grades" value="${k}" ${r.grades.includes(k) ? 'checked' : ''} style="accent-color:var(--primary)">${l}</label>`).join('')}</div>`)}
      ${saveFoot()}</div></form>`;
  }
  App.submit('tm-reg-save', (d) => { App.state.tmReg = { open: !!d.open, otp: !!d.otp, parentPhone: !!d.parentPhone, askSchool: !!d.askSchool, approve: !!d.approve, grades: [].concat(d.grades || []) }; App.save(); App.rerender(); UI.toast(tt('اتحفظت إعدادات التسجيل', 'Registration settings saved'), 'success'); });

  // ---------------- payments
  function setPay() {
    const p = App.state.tmPayMethods; const today = App.state.today;
    const meth = [['card', tt('بطاقة بنكية (Visa/Meeza)', 'Bank card (Visa/Meeza)'), tt('عن طريق بوابة الدفع — رسوم 2.5%', 'Via payment gateway — 2.5% fee')], ['fawry', tt('فوري', 'Fawry'), tt('كود دفع يتدفع في أي منفذ فوري', 'Reference paid at any Fawry outlet')], ['instapay', 'InstaPay', tt('تحويل + رفع صورة الإيصال للمراجعة', 'Transfer + receipt upload for review')], ['vodafone', tt('فودافون كاش', 'Vodafone Cash'), tt('تحويل + رفع إيصال', 'Transfer + receipt upload')], ['cash', tt('نقدي في السنتر', 'Cash at center'), tt('بيسجله المساعد أو السنتر', 'Recorded by assistant or center')], ['code', tt('أكواد الشحن', 'Top-up codes'), tt('كروت مطبوعة تتباع في السناتر والمكتبات', 'Printed cards sold at centers & bookshops')], ['wallet', tt('محفظة الطالب', 'Student wallet'), tt('الطالب يشحن رصيد ويشتري منه', 'Students top up and pay from balance')]];
    return `<form class="card mb-16" data-submit="tm-paycfg-save"><div class="card-head"><h3>${tt('طرق الدفع', 'Payment methods')}</h3></div><div class="card-body">
        <div class="tm-perm-grid mb-16">${meth.map(([k, l, h]) => `<div class="tm-perm"><span><b class="small" style="display:block">${UI.method(k).replace(UI.methodLabel(k), l)}</b><small class="muted">${h}</small></span>${UI.switch(k, p[k])}</div>`).join('')}</div>
        <div class="form-grid">${fld(tt('عنوان InstaPay', 'InstaPay address'), `<input class="input ltr" style="display:block" name="instapayHandle" value="${esc(p.instapayHandle)}">`)}${fld(tt('رقم فودافون كاش', 'Vodafone Cash number'), `<input class="input ltr" style="display:block" name="vodafoneNumber" value="${esc(p.vodafoneNumber)}">`)}</div>
        ${sw('manualReview', p.manualReview, tt('مراجعة يدوية لإيصالات التحويل', 'Manually review transfer receipts'), tt('موصى بيه — الكورس مش بيتفتح غير بعد القبول.', 'Recommended — course unlocks only after approval.'))}
        ${sw('partial', p.partial, tt('السماح بالدفع على أقساط', 'Allow instalments'), tt('الطالب يدفع جزء ويكمل بعدين.', 'Students can pay part now and the rest later.'))}
        ${saveFoot()}</div></form>
      <div class="card"><div class="card-head"><h3>${tt('كوبونات الخصم', 'Discount coupons')}</h3><button class="btn btn-sm btn-primary" data-action="tm-cp-add">${I('plus')}${tt('كوبون جديد', 'New coupon')}</button></div>${UI.table({
        rows: App.state.coupons, empty: UI.empty({ icon: 'percent', title: tt('مفيش كوبونات', 'No coupons') }),
        cols: [{ label: tt('الكود', 'Code'), main: true, render: c => `<b class="mono">${esc(c.code)}</b>` }, { label: tt('الخصم', 'Discount'), render: c => c.pct ? `${c.pct}%` : App.money(c.amount) }, { label: tt('الاستخدام', 'Usage'), render: c => `<div style="min-width:120px"><div class="small num mb-4">${c.uses} / ${c.limit}</div>${UI.progress(c.uses / c.limit * 100)}</div>` }, { label: tt('ينتهي', 'Expires'), render: c => App.date(c.expires) }, { label: t('common.status'), render: c => UI.badge(c.expires < today ? 'expired' : c.uses >= c.limit ? 'used' : 'active') }, { label: '', render: c => `<button class="btn btn-sm btn-ghost btn-icon" style="color:var(--danger)" data-action="tm-cp-del" data-code="${esc(c.code)}" aria-label="delete">${I('trash')}</button>` }],
      })}</div>`;
  }
  App.submit('tm-paycfg-save', (d) => {
    const keys = ['card', 'fawry', 'instapay', 'vodafone', 'cash', 'code', 'wallet']; if (!keys.some(k => d[k])) { UI.toast(tt('لازم طريقة دفع واحدة على الأقل', 'Keep at least one payment method'), 'error'); return; }
    const p = App.state.tmPayMethods; keys.concat(['manualReview', 'partial']).forEach(k => { p[k] = !!d[k]; }); p.instapayHandle = d.instapayHandle || p.instapayHandle; p.vodafoneNumber = d.vodafoneNumber || p.vodafoneNumber;
    App.save(); App.rerender(); UI.toast(tt('اتحفظت إعدادات الدفع', 'Payment settings saved'), 'success');
  });
  App.action('tm-cp-add', () => UI.modal({
    title: tt('كوبون جديد', 'New coupon'), size: 'sm',
    body: `<form data-submit="tm-cp-new" id="tm-cp-form" novalidate>${fld(tt('الكود', 'Code'), `<input class="input mono" name="code" style="text-transform:uppercase" placeholder="WINTER20">`, '', '', 'tm-cp-cf', tt('كود غير صالح أو مستخدم', 'Invalid or duplicate code'))}<div class="form-grid">${fld(tt('النوع', 'Type'), `<select class="select" name="type">${opt('pct', tt('نسبة %', 'Percent %'), true)}${opt('amount', tt('مبلغ ثابت', 'Fixed amount'))}</select>`)}${fld(tt('القيمة', 'Value'), `<input class="input" type="number" name="value" value="10" min="1">`, '', '', 'tm-cp-vf', tt('قيمة غير صالحة', 'Invalid value'))}${fld(tt('الحد الأقصى', 'Usage limit'), `<input class="input" type="number" name="limit" value="50" min="1">`)}${fld(tt('ينتهي', 'Expires'), `<input class="input" type="date" name="expires" value="2027-01-31">`)}</div></form>`,
    foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" type="submit" form="tm-cp-form">${t('common.save')}</button>`,
  }));
  App.submit('tm-cp-new', (d) => {
    const code = String(d.code || '').trim().toUpperCase(); const v = parseFloat(d.value); let ok = true;
    if (!/^[A-Z0-9]{3,16}$/.test(code) || App.state.coupons.some(c => c.code === code)) { invalid('tm-cp-cf'); ok = false; }
    if (!v || v <= 0 || (d.type === 'pct' && v > 100)) { invalid('tm-cp-vf'); ok = false; } if (!ok) return;
    const c = { code, uses: 0, limit: parseInt(d.limit, 10) || 50, expires: d.expires || '2027-01-31' }; if (d.type === 'amount') c.amount = v; else c.pct = v;
    App.state.coupons.unshift(c); App.save(); UI.closeModal(); App.rerender(); UI.toast(tt(`اتعمل الكوبون ${code}`, `Coupon ${code} created`), 'success');
  });
  App.action('tm-cp-del', (el) => UI.confirm({ title: tt('حذف الكوبون؟', 'Delete coupon?'), body: `<span class="mono">${esc(el.dataset.code)}</span> — ${tt('مش هيشتغل تاني.', 'it will stop working.')}`, ok: t('common.delete'), danger: true, onOk: () => { App.state.coupons = App.state.coupons.filter(c => c.code !== el.dataset.code); App.save(); App.rerender(); UI.toast(tt('اتحذف الكوبون', 'Coupon deleted'), 'success'); } }));

  // ---------------- notifications prefs
  const NEV = [['student', 'طالب جديد', 'New student'], ['payment', 'دفعة ناجحة', 'Successful payment'], ['receipt', 'إيصال محتاج مراجعة', 'Receipt needs review'], ['code', 'استخدام كود', 'Code redeemed'], ['expiry', 'اشتراك قرب يخلص', 'Subscription expiring'], ['overdue', 'مستحقات متأخرة', 'Overdue payment'], ['exam', 'تسليم امتحان', 'Exam submitted'], ['attendance', 'نزول الحضور', 'Attendance drop'], ['center', 'طلبات السناتر', 'Center requests'], ['shift', 'تسليم وردية', 'Shift handover']];
  const notifPrefs = () => { if (!App.state.tmNotifPrefs) { const o = {}; NEV.forEach(([k]) => { o[k] = { inapp: true, email: ['payment', 'receipt', 'center'].includes(k), wa: ['receipt', 'center', 'shift'].includes(k) }; }); App.state.tmNotifPrefs = o; } return App.state.tmNotifPrefs; };
  function setNotif() {
    const p = notifPrefs();
    return `<form class="card" data-submit="tm-np-save"><div class="card-head"><h3>${tt('توصلك إشعارات إزاي؟', 'How do you get notified?')}</h3></div><div class="table-wrap"><table class="table tm-matrix"><thead><tr><th>${tt('الحدث', 'Event')}</th><th>${tt('داخل المنصة', 'In-app')}</th><th>${tt('إيميل', 'Email')}</th><th>${tt('واتساب لي', 'WhatsApp to me')}</th></tr></thead><tbody>${NEV.map(([k, ar, en]) => `<tr><td>${tt(ar, en)}</td>${['inapp', 'email', 'wa'].map(c => `<td><input type="checkbox" name="${k}__${c}" ${p[k] && p[k][c] ? 'checked' : ''} aria-label="${c}"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="card-body">${fld(tt('ملخص يومي', 'Daily digest'), `<select class="select" name="digest" style="max-width:260px">${opt('9', tt('كل يوم 9 الصبح', 'Every day at 9 AM'), true)}${opt('21', tt('كل يوم 9 بالليل', 'Every day at 9 PM'))}${opt('off', tt('متوقف', 'Off'))}</select>`)}${saveFoot()}</div></form>`;
  }
  App.submit('tm-np-save', (d) => { const p = notifPrefs(); NEV.forEach(([k]) => { p[k] = { inapp: !!d[k + '__inapp'], email: !!d[k + '__email'], wa: !!d[k + '__wa'] }; }); App.save(); App.rerender(); UI.toast(tt('اتحفظت تفضيلات الإشعارات', 'Notification preferences saved'), 'success'); });

  // ---------------- team
  const PERMS = [['attendance', 'تسجيل الحضور', 'Attendance', 'check-square'], ['cash', 'تحصيل نقدي', 'Cash collection', 'cash'], ['receipts', 'مراجعة الإيصالات', 'Review receipts', 'receipt'], ['codes', 'بيع وتفعيل الأكواد', 'Sell & activate codes', 'ticket'], ['addStudents', 'إضافة طلاب', 'Add students', 'user-plus'], ['grades', 'رصد الدرجات', 'Enter grades', 'edit'], ['whatsapp', 'رسائل واتساب', 'WhatsApp messages', 'whatsapp'], ['finance', 'التقارير المالية', 'Financial reports', 'chart']];
  function setTeam() {
    const team = App.state.team.filter(m => m.teacherId === 't1' || m.scope === 'center');
    const memberCard = (m) => {
      const ro = m.scope === 'center';
      return `<div class="card mb-16"><div class="card-head tm-hw"><div class="row gap-12" style="min-width:0">${UI.avatar(m.name, ro ? DB.center(m.centerId).color : 'var(--teal)', '')}<div><h3>${esc(L(m.name))}</h3><div class="small muted"><span class="ltr">${esc(m.phone)}</span> · ${ro ? tt('موظف سنتر', 'Center staff') : tt('مساعد', 'Assistant')} · ${m.places.map(p => esc(DB.placeName(p))).join('، ')}</div></div></div><div class="row gap-6">${UI.badge(m.status)}${!ro && m.status === 'invited' ? `<button class="btn btn-sm btn-ghost" data-action="tm-team-resend" data-id="${m.id}">${I('send')}${tt('إعادة الدعوة', 'Resend')}</button>` : ''}${!ro ? `<button class="btn btn-sm btn-ghost btn-icon" style="color:var(--danger)" data-action="tm-team-remove" data-id="${m.id}" aria-label="remove">${I('trash')}</button>` : ''}</div></div>
        <div class="card-body">${ro ? `<div class="mb-12">${UI.alert('neutral', tt(`تابعة لـ ${esc(L(DB.center(m.centerId).name))}`, `Managed by ${esc(L(DB.center(m.centerId).name))}`), `<span class="small">${tt('صلاحياتها بيحددها السنتر وبتشتغل على طلابك اللي في السنتر بس. للعرض فقط.', 'The center sets her permissions; she only handles your students at that center. Read-only.')}</span>`)}</div>` : ''}
        <div class="tm-perm-grid">${PERMS.map(([k, ar, en, ic]) => `<div class="tm-perm ${k === 'finance' && m.perms[k] ? 'risk' : ''}"><span class="row gap-6 small">${I(ic).replace('<svg', '<svg style="width:16px;height:16px;color:var(--muted)"')}${tt(ar, en)}</span>${UI.switch('p_' + k, m.perms[k], ro ? 'disabled' : `data-change="tm-perm" data-m="${m.id}" data-p="${k}"`)}</div>`).join('')}</div>
        ${!ro && m.perms.finance ? `<div class="small mt-8" style="color:var(--warning)">${I('alert').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('يقدر يشوف إجمالي الإيرادات والمستحقات.', 'Can see total revenue and dues.')}</div>` : ''}</div></div>`;
    };
    return `<div class="row between wrap gap-12 mb-16"><span class="muted small">${tt('كل تغيير في الصلاحيات بيتحفظ فورًا وبيتسجل في سجل النشاط.', 'Permission changes save instantly and are logged.')}</span><button class="btn btn-primary" data-action="tm-team-invite">${I('user-plus')}${tt('دعوة مساعد', 'Invite assistant')}</button></div>${team.map(memberCard).join('')}`;
  }
  App.change('tm-perm', (el) => { const m = DB.staff(el.dataset.m); if (!m || m.scope === 'center') return; m.perms[el.dataset.p] = el.checked; App.save(); App.rerender(); const pr = PERMS.find(x => x[0] === el.dataset.p); UI.toast(tt(`${esc(L(m.name))}: ${pr[1]} ${el.checked ? 'اتفعّلت' : 'اتقفلت'}`, `${esc(L(m.name))}: ${pr[2]} ${el.checked ? 'on' : 'off'}`), 'success'); });
  App.action('tm-team-resend', (el) => busy(el, () => UI.toast(tt('اتبعتت الدعوة تاني على واتساب و SMS', 'Invite resent via WhatsApp & SMS'), 'success'), 700, '…'));
  App.action('tm-team-remove', (el) => { const m = DB.staff(el.dataset.id); if (!m) return; UI.confirm({ title: tt(`إزالة ${esc(L(m.name))}؟`, `Remove ${esc(L(m.name))}?`), body: tt('هيفقد الوصول فورًا. سجلاته القديمة هتفضل محفوظة.', 'Access is revoked immediately. Their past records are kept.'), ok: tt('إزالة', 'Remove'), danger: true, onOk: () => { App.state.team = App.state.team.filter(x => x.id !== m.id); App.save(); App.rerender(); UI.toast(tt('اتشال من الفريق', 'Removed from team'), 'success'); } }); });
  const ROLE_PRESETS = { assistant: ['attendance', 'cash', 'addStudents', 'codes'], reviewer: ['receipts', 'codes', 'whatsapp'], grader: ['grades'] };
  App.action('tm-team-invite', () => UI.modal({
    title: tt('دعوة مساعد', 'Invite an assistant'),
    body: `<form data-submit="tm-team-new" id="tm-inv-form" novalidate>${fld(tt('الاسم', 'Name'), `<input class="input" name="name">`, '', '', 'tm-inv-n', tt('الاسم مطلوب', 'Name is required'))}${fld(tt('الموبايل', 'Mobile'), `<input class="input ltr" style="display:block" name="phone" placeholder="01xxxxxxxxx">`, tt('هيوصله لينك الدعوة على واتساب و SMS.', 'The invite link is sent via WhatsApp & SMS.'), '', 'tm-inv-p', tt('رقم مصري من 11 رقم', '11-digit Egyptian number'))}
      ${fld(tt('الدور', 'Role'), `<select class="select" name="role">${opt('assistant', tt('مساعد سنتر (حضور وتحصيل)', 'Center assistant (attendance & cash)'), true)}${opt('reviewer', tt('مراجع مدفوعات', 'Payments reviewer'))}${opt('grader', tt('مصحح', 'Grader'))}</select>`, tt('تقدر تعدّل الصلاحيات بالتفصيل بعدين.', 'Fine-tune permissions afterwards.'))}
      ${fld(tt('الأماكن', 'Places'), `<div class="chips">${['online', 'c1', 'c2'].map(p => `<label class="chip"><input type="checkbox" name="places" value="${p}" ${p === 'c1' ? 'checked' : ''} style="accent-color:var(--primary)">${esc(DB.placeName(p))}</label>`).join('')}</div>`)}</form>`,
    foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" type="submit" form="tm-inv-form">${I('send')}${tt('إرسال الدعوة', 'Send invite')}</button>`,
  }));
  App.submit('tm-team-new', (d) => {
    const name = String(d.name || '').trim(); const phone = String(d.phone || '').trim(); let ok = true;
    if (!name) { invalid('tm-inv-n'); ok = false; } if (!/^01\d{9}$/.test(phone)) { invalid('tm-inv-p'); ok = false; } if (!ok) return;
    const perms = {}; PERMS.forEach(([k]) => { perms[k] = (ROLE_PRESETS[d.role] || []).includes(k); });
    App.state.team.push({ id: DB.uid('a'), name: B(name, name), phone, role: 'assistant', scope: 'teacher', teacherId: 't1', places: [].concat(d.places || ['c1']), status: 'invited', perms });
    App.save(); UI.closeModal(); App.rerender(); UI.toast(tt(`اتبعتت الدعوة لـ ${esc(name)}`, `Invite sent to ${esc(name)}`), 'success');
  });

  // ---------------- centers
  function setCenters() {
    const links = myLinks(); const reqs = App.state.tmCenterRequests.filter(r => r.status === 'pending'); const acc = App.state.tmCenterRequests.filter(r => r.status === 'accepted');
    return `<div class="section-title" style="margin-top:0"><h2>${tt('السناتر المربوطة', 'Linked centers')}</h2></div>
      <div class="grid-2">${links.map(({ c, link }) => `<div class="card"><div class="card-body"><div class="row between top mb-12"><div class="row gap-12"><span class="tm-center-logo" style="background:${c.color}">${esc(c.initials)}</span><div><h3>${esc(L(c.name))}</h3><div class="small muted">${esc(L(c.area))} · ${esc(L(c.owner))}</div></div></div>${UI.badge(link.status === 'active' ? 'active' : link.status === 'pending' ? 'pending' : 'inactive')}</div>
        <dl class="kv small"><dt>${tt('الاتفاق', 'Deal')}</dt><dd>${dealText(link)}</dd><dt>${tt('مين بيحصّل', 'Collector')}</dt><dd>${link.collector === 'center' ? tt('السنتر', 'Center') : tt('انت / مساعدك', 'You / assistant')}</dd><dt>${tt('من', 'Since')}</dt><dd>${App.date(link.since)}</dd><dt>${tt('المجموعات', 'Groups')}</dt><dd>${DB.groups().filter(g => g.place === c.id).map(g => esc(L(g.name))).join('، ') || '—'}</dd></dl></div>
        <div class="card-foot row between wrap gap-6"><div class="btn-group">${c.id === 'c1' ? `<a class="btn btn-sm btn-ghost" href="#/center/alnour">${I('external')}${tt('موقع السنتر', 'Center site')}</a>` : ''}<a class="btn btn-sm btn-ghost" href="#/t/payments?tab=settlement">${I('cash')}${tt('التسوية', 'Settlement')}</a></div>${link.status === 'active' ? `<button class="btn btn-sm btn-danger-soft" data-action="tm-ctr-unlink" data-id="${c.id}">${tt('فك الربط', 'Unlink')}</button>` : `<button class="btn btn-sm btn-outline" data-action="tm-ctr-relink" data-id="${c.id}">${tt('طلب ربط تاني', 'Request re-link')}</button>`}</div></div>`).join('')}
      ${acc.map(r => `<div class="card"><div class="card-body"><div class="row gap-12 mb-12"><span class="tm-center-logo" style="background:#0369A1">${esc(L(r.name)[0])}</span><div><h3>${esc(L(r.name))}</h3><div class="small muted">${esc(L(r.area))}</div></div>${UI.badge('active')}</div><dl class="kv small"><dt>${tt('الاتفاق', 'Deal')}</dt><dd>${dealText(r)}</dd><dt>${tt('من', 'Since')}</dt><dd>${App.date(r.acceptedAt || App.state.today)}</dd></dl><div class="small muted mt-8">${tt('اعمل مجموعة في المكان ده من «المجموعات».', 'Create a group there from “Groups”.')}</div></div></div>`).join('')}</div>
      <div class="section-title"><h2>${tt('طلبات ربط مستنية ردك', 'Link requests awaiting you')} <span class="muted">(${reqs.length})</span></h2></div>
      ${reqs.length ? reqs.map(r => `<div class="card mb-16"><div class="card-body row between wrap gap-12"><div class="row gap-12"><span class="tm-center-logo" style="background:#0369A1">${esc(L(r.name)[0])}</span><div><b>${esc(L(r.name))}</b> <span class="small muted">· ${esc(L(r.area))} · ${esc(L(r.owner))}</span><div class="small">${tt('عرض:', 'Offer:')} <b>${dealText(r)}</b> · ${tt('السنتر بيحصّل', 'center collects')} · <span class="muted">${App.ago(r.at)}</span></div></div></div><div class="btn-group"><button class="btn btn-sm btn-ghost" data-action="tm-ctr-req" data-id="${r.id}" data-v="rejected">${tt('رفض', 'Decline')}</button><button class="btn btn-sm btn-success" data-action="tm-ctr-req" data-id="${r.id}" data-v="accepted">${I('check')}${tt('قبول', 'Accept')}</button></div></div></div>`).join('') : `<div class="card">${UI.empty({ icon: 'building', title: tt('مفيش طلبات جديدة', 'No pending requests'), text: tt('لما سنتر على فَصْل يطلب يربطك هيظهر هنا.', 'When a center on Fasl invites you, it shows up here.') })}</div>`}
      <div class="section-title"><h2>${tt('أماكن مش مسجلة على فَصْل', 'Places not on Fasl')}</h2></div>
      <div class="card"><div class="card-body">${App.state.tmPlaces.length ? `<ul class="tm-mini-list mb-16">${App.state.tmPlaces.map(p => `<li><span class="tm-center-logo" style="width:36px;height:36px;font-size:15px;background:#64748B">${esc(p.name[0] || '؟')}</span><span class="grow"><b class="small" style="display:block">${esc(p.name)}</b><small class="muted">${esc(p.area)}${p.deal ? ' · ' + esc(p.deal) : ''}</small></span><span class="badge b-neutral no-dot">${tt('غير مسجل', 'Unregistered')}</span><button class="btn btn-ghost btn-icon btn-sm" style="color:var(--danger)" data-action="tm-place-del" data-id="${p.id}" aria-label="remove">${I('trash')}</button></li>`).join('')}</ul>` : `<p class="small muted">${tt('بتدرّس في سنتر مش على المنصة؟ ضيفه هنا عشان تقدر تعمل له مجموعات وتسجل حضور وتحصيل — والسنتر نفسه مش هيشوف حاجة.', 'Teach at a center that isn’t on Fasl? Add it to create groups and track attendance and cash there — the center itself sees nothing.')}</p>`}
        <form data-submit="tm-place-add" class="form-grid" novalidate>${fld(tt('اسم المكان', 'Place name'), `<input class="input" name="name" placeholder="${tt('مثال: سنتر الرواد', 'e.g. Al-Rowad Center')}">`, '', '', 'tm-pl-n', tt('الاسم مطلوب', 'Name is required'))}${fld(tt('المنطقة', 'Area'), `<input class="input" name="area" placeholder="${tt('مثال: شبرا', 'e.g. Shubra')}">`)}${fld(tt('الاتفاق (ملاحظة لك)', 'Deal (your note)'), `<input class="input" name="deal" placeholder="${tt('مثال: 30 ج للطالب', 'e.g. EGP 30 per student')}">`, '', 'full')}<div class="full row end"><button class="btn btn-outline" type="submit">${I('plus')}${tt('إضافة مكان', 'Add place')}</button></div></form></div></div>`;
  }
  App.action('tm-ctr-unlink', (el) => { const c = DB.center(el.dataset.id); const link = c.links.find(l => l.teacherId === 't1'); UI.confirm({ title: tt(`فك الربط مع ${esc(L(c.name))}؟`, `Unlink from ${esc(L(c.name))}?`), body: tt('المجموعات هناك هتتوقف، والسنتر مش هيقدر يسجل حضور أو تحصيل لطلابك. لازم تخلّص التسوية الأول.', 'Groups there stop, and the center can no longer record attendance or cash for your students. Settle up first.'), ok: tt('فك الربط', 'Unlink'), danger: true, onOk: () => { link.status = 'inactive'; App.save(); App.rerender(); UI.toast(tt('اتفك الربط — اتبعت إشعار للسنتر', 'Unlinked — the center was notified'), 'success'); } }); });
  App.action('tm-ctr-relink', (el) => { const c = DB.center(el.dataset.id); const link = c.links.find(l => l.teacherId === 't1'); busy(el, () => { link.status = 'active'; App.save(); App.rerender(); UI.toast(tt('السنتر وافق على الربط تاني (محاكاة)', 'The center approved the re-link (simulated)'), 'success'); }, 900, tt('بيتبعت…', 'Sending…')); });
  App.action('tm-ctr-req', (el) => { const r = App.state.tmCenterRequests.find(x => x.id === el.dataset.id); if (!r) return; r.status = el.dataset.v; r.acceptedAt = App.state.today; App.save(); App.rerender(); UI.toast(r.status === 'accepted' ? tt(`اتربطت مع ${esc(L(r.name))} 🎉`, `Linked with ${esc(L(r.name))} 🎉`) : tt('اترفض الطلب', 'Request declined'), r.status === 'accepted' ? 'success' : 'info'); });
  App.submit('tm-place-add', (d) => { const name = String(d.name || '').trim(); if (!name) { invalid('tm-pl-n'); return; } App.state.tmPlaces.push({ id: DB.uid('pl'), name, area: String(d.area || '').trim(), deal: String(d.deal || '').trim() }); App.save(); App.rerender(); UI.toast(tt(`اتضاف «${esc(name)}»`, `“${esc(name)}” added`), 'success'); });
  App.action('tm-place-del', (el) => { App.state.tmPlaces = App.state.tmPlaces.filter(p => p.id !== el.dataset.id); App.save(); App.rerender(); UI.toast(tt('اتشال المكان', 'Place removed'), 'success'); });

  // ---------------- security
  function setSecurity() {
    const p = App.state.devicePolicy; const flagged = App.state.students.filter(s => (s.devices || []).some(d => d.flagged));
    const wm = [['name', tt('الاسم', 'Name')], ['namePhone', tt('الاسم + جزء من الموبايل', 'Name + part of phone')], ['off', tt('بدون', 'Off')]];
    return `${flagged.length ? `<div class="mb-16">${UI.alert('warning', tt(`${flagged.length} جهاز جديد محتاج انتباهك`, `${flagged.length} new device(s) need attention`), `<span class="small">${flagged.map(s => `${esc(L(s.name))}: ${esc(s.devices.find(d => d.flagged).name)} — ${esc(L(s.devices.find(d => d.flagged).city))}`).join('<br>')}</span>`, `<a class="btn btn-sm btn-outline" href="#/t/students/${flagged[0].id}">${tt('راجع', 'Review')}</a>`)}</div>` : ''}
      <form class="card" data-submit="tm-sec-save"><div class="card-head"><h3>${tt('سياسة الأجهزة وحماية المحتوى', 'Device policy & content protection')}</h3></div><div class="card-body">
        ${fld(tt('أقصى عدد أجهزة لكل طالب', 'Max devices per student'), `<div class="radio-cards" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[1, 2, 3].map(n => `<label class="radio-card ${p.maxDevices === n ? 'active' : ''}"><input type="radio" name="maxDevices" value="${n}" ${p.maxDevices === n ? 'checked' : ''} style="accent-color:var(--primary)"><b>${n}</b> <span class="small muted">${n === 1 ? tt('جهاز', 'device') : tt('أجهزة', 'devices')}</span></label>`).join('')}</div>`)}
        ${sw('requireOtp', p.requireOtp, tt('كود تأكيد عند تغيير الجهاز', 'Require OTP on device change'), tt('بيتبعت على موبايل الطالب أو ولي الأمر.', 'Sent to the student’s or parent’s phone.'))}
        ${sw('unusualAlert', p.unusualAlert, tt('تنبيه عند جلسة غير معتادة', 'Alert on unusual sessions'), tt('مثلًا: جهاز جديد في محافظة تانية بالليل.', 'E.g. a new device in another city late at night.'))}
        ${fld(tt('العلامة المائية على الفيديو', 'Video watermark'), `<div class="chips">${wm.map(([k, l]) => `<label class="chip"><input type="radio" name="watermark" value="${k}" ${p.watermark === k ? 'checked' : ''} style="accent-color:var(--primary)">${l}</label>`).join('')}</div>`, tt('بتتحرك على الشاشة عشان تصعّب التصوير.', 'Moves around the screen to discourage recording.'))}
        <div class="mb-16">${UI.alert('info', tt('بصراحة', 'To be honest'), `<span class="small">${tt('الحماية دي بتقلل مشاركة الحسابات والتسريب بشكل كبير، لكن مفيش منصة تقدر تمنع تصوير الشاشة 100%. العلامة المائية بتساعدك تعرف مين سرّب.', 'These protections greatly reduce account sharing and leaks, but no platform can fully prevent screen recording. The watermark helps you trace who leaked.')}</span>`)}</div>
        ${saveFoot()}</div></form>`;
  }
  App.submit('tm-sec-save', (d) => { App.state.devicePolicy = { maxDevices: parseInt(d.maxDevices, 10) || 2, requireOtp: !!d.requireOtp, watermark: d.watermark || 'namePhone', unusualAlert: !!d.unusualAlert }; App.save(); App.rerender(); UI.toast(tt('اتحفظت سياسة الأجهزة — هتتطبق على الدخول الجاي لكل طالب', 'Device policy saved — applies at each student’s next login'), 'success'); });

  // ---------------- plan
  function setPlan() {
    const me = DB.me(); const plan = me.plan; const n = App.state.students.length;
    const feats = { basic: [tt('150 طالب', '150 students'), tt('موقع باسمك', 'Branded site'), tt('امتحانات وأكواد', 'Exams & codes')], pro: [tt('500 طالب', '500 students'), tt('كل مميزات الأساسي', 'Everything in Basic'), tt('واتساب تلقائي', 'Automated WhatsApp'), tt('مساعدين غير محدود', 'Unlimited assistants'), tt('ربط سناتر', 'Center links')], center: [tt('2000 طالب', '2,000 students'), tt('كل مميزات الاحترافي', 'Everything in Pro'), tt('دومين خاص (قريبًا)', 'Custom domain (soon)'), tt('أكتر من مدرس', 'Multiple teachers')] };
    return `<div class="card mb-16"><div class="card-body row between wrap gap-16"><div><div class="row gap-6 mb-4"><h3>${tt('الخطة الاحترافية', 'Pro plan')}</h3>${UI.badge('trial')}</div><div class="muted small">${tt(`باقي ${plan.trialDaysLeft} أيام في التجربة المجانية — مفيش أي مبلغ اتخصم.`, `${plan.trialDaysLeft} days left in your free trial — nothing has been charged.`)}${plan.next ? ` · ${tt('بعد التجربة:', 'After trial:')} <b>${esc(L((App.state.plans.find(x => x.id === plan.next) || {}).name || ''))}</b>` : ''}</div></div>
      <div style="min-width:220px"><div class="small row between mb-4"><span>${tt('الطلاب', 'Students')}</span><b class="num">${n} / ${plan.limit}</b></div>${UI.progress(n / plan.limit * 100)}<div class="small row between mt-8 mb-4"><span>${tt('أيام التجربة', 'Trial days')}</span><b class="num">${14 - plan.trialDaysLeft} / 14</b></div>${UI.progress((14 - plan.trialDaysLeft) / 14 * 100, 'warning')}</div></div></div>
      <div class="grid-3 mb-16">${App.state.plans.map(p => `<div class="card card-pad tm-plan ${p.id === plan.id ? 'cur' : ''}">${p.id === plan.id ? `<span class="badge b-primary no-dot" style="position:absolute;top:14px;inset-inline-end:14px">${tt('خطتك', 'Current')}</span>` : ''}<h3>${esc(L(p.name))}</h3><div class="tm-price mt-8">${App.money(p.price)}<span class="muted small" style="font-weight:500"> / ${tt('شهر', 'mo')}</span></div><ul class="tm-tick">${(feats[p.id] || []).map(f => `<li>${I('check')}${f}</li>`).join('')}</ul><button class="btn btn-block ${p.id === plan.id ? 'btn-outline' : 'btn-primary'}" data-action="tm-plan-choose" data-id="${p.id}" ${plan.next === p.id ? 'disabled' : ''}>${plan.next === p.id ? tt('مختارة بعد التجربة', 'Selected after trial') : p.id === plan.id ? tt('كمّل على الخطة دي', 'Keep this plan') : tt('اختار الخطة', 'Choose plan')}</button></div>`).join('')}</div>
      <div class="card"><div class="card-head"><h3>${tt('الفواتير', 'Invoices')}</h3></div>${UI.table({ rows: App.state.invoices, cols: [{ label: tt('الفاتورة', 'Invoice'), main: true, render: i => `<span class="mono">${i.id}</span>` }, { label: t('common.date'), render: i => App.date(i.date) }, { label: tt('الخطة', 'Plan'), render: i => esc(L((App.state.plans.find(p => p.id === i.plan) || {}).name || i.plan)) }, { label: t('common.amount'), render: i => App.money(i.amount) }, { label: t('common.status'), render: i => UI.badge(i.status) }, { label: '', render: () => `<button class="btn btn-sm btn-ghost" data-action="export">${I('download')}PDF</button>` }] })}</div>`;
  }
  App.action('tm-plan-choose', (el) => {
    const p = App.state.plans.find(x => x.id === el.dataset.id); if (!p) return;
    UI.confirm({ title: tt(`اختيار خطة «${esc(L(p.name))}»؟`, `Choose the “${esc(L(p.name))}” plan?`), body: tt(`هتبدأ بعد انتهاء التجربة بـ ${App.money(p.price)} شهريًا. في النسخة الحقيقية هتتحول لصفحة الدفع — هنا محاكاة ومفيش خصم.`, `Starts when your trial ends at ${App.money(p.price)}/month. The real product opens checkout — this is a simulation, nothing is charged.`), ok: tt('تأكيد', 'Confirm'), onOk: () => { DB.me().plan.next = p.id; App.save(); App.rerender(); UI.toast(tt(`تمام — خطة ${esc(L(p.name))} هتبدأ بعد التجربة (محاكاة)`, `Done — ${esc(L(p.name))} starts after the trial (simulated)`), 'success'); } });
  });
})();
