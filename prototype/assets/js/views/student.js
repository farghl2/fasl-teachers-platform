/* =========================================================
   Fasl prototype — STUDENT APP (prefix st-)
   Auth (login/register/OTP/forgot/device policy/device limit),
   dashboard, courses, lesson player, exams, assignments,
   schedule, payments/checkout/codes, receipts, profile, devices.
   Themed with teacher t1's brand. Mobile-first.
   ========================================================= */
(function () {
  const esc = App.esc;
  const B = (ar, en) => ({ ar, en });

  // ---------------------------------------------------------------- CSS
  UI.css('student-css', `
  :where(.st-page) svg{width:1.2em;height:1.2em;flex:none}
  .st-page{--primary:var(--brand);--primary-600:color-mix(in srgb,var(--brand) 85%,#000);--primary-50:color-mix(in srgb,var(--brand) 9%,#fff);--primary-100:color-mix(in srgb,var(--brand) 18%,#fff)}
  .st-page .card{overflow:visible}
  .st-h1{font-size:22px;margin:0 0 4px}
  .st-sub{color:var(--s-muted);margin:0}
  .st-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px}
  .st-back{display:inline-flex;align-items:center;gap:6px;color:var(--s-muted)!important;font-weight:600;font-size:13.5px;margin-bottom:10px;text-decoration:none!important}
  .st-back svg{width:16px;height:16px}
  [dir=ltr] .st-flip svg,[dir=ltr] svg.st-flip{transform:scaleX(-1)}
  .st-hello{background:var(--s-hero);color:#fff;border-radius:var(--s-radius);padding:22px;position:relative;overflow:hidden}
  .st-hello::after{content:"";position:absolute;inset-inline-end:-60px;top:-60px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.1)}
  .st-hello h1{color:#fff;font-size:23px;margin-bottom:4px}
  .st-hello p{color:rgba(255,255,255,.85);margin:0}
  .st-cont{display:flex;gap:14px;align-items:center;background:rgba(255,255,255,.14);border-radius:calc(var(--s-radius) - 4px);padding:12px;margin-top:16px;color:#fff!important;text-decoration:none!important;position:relative;z-index:1;backdrop-filter:blur(4px)}
  .st-cont:hover{background:rgba(255,255,255,.2)}
  .st-cont .st-play{width:46px;height:46px;border-radius:50%;background:#fff;color:var(--brand);display:grid;place-items:center;flex:none}
  .st-cont .st-play svg{width:22px;height:22px}
  .st-cont .progress{background:rgba(255,255,255,.25)}.st-cont .progress>span{background:#fff}
  .st-sec{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:26px 0 12px}
  .st-sec h2{font-size:17px;margin:0;display:flex;align-items:center;gap:8px}
  .st-sec h2 svg{width:19px;height:19px;color:var(--brand)}
  .st-sec a{font-weight:600;font-size:13.5px}
  .st-tile{display:flex;gap:12px;align-items:center;padding:14px;text-decoration:none!important;color:var(--s-text)!important}
  .st-tile .st-ic{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--brand) 11%,transparent);color:var(--brand)}
  .st-tile .st-ic svg{width:21px;height:21px}
  .st-tile b{display:block;line-height:1.35}
  .st-tile small{color:var(--s-muted)}
  .st-ic.warn{background:var(--warning-bg);color:var(--warning)}.st-ic.danger{background:var(--danger-bg);color:var(--danger)}.st-ic.ok{background:var(--success-bg);color:var(--success)}.st-ic.purple{background:#F4EFFF;color:#6D28D9}
  .st-hscroll{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(250px,1fr);gap:14px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory}
  .st-hscroll>*{scroll-snap-align:start}
  .st-course{display:flex;flex-direction:column;overflow:hidden;text-decoration:none!important;color:var(--s-text)!important}
  .st-course .course-cover{border-radius:0;aspect-ratio:16/8}
  .st-course .st-cbody{padding:14px;display:flex;flex-direction:column;gap:8px;flex:1}
  .st-list{list-style:none;margin:0;padding:0}
  .st-list>li{display:flex;align-items:center;gap:12px;padding:13px 16px;border-bottom:1px solid var(--s-border)}
  .st-list>li:last-child{border-bottom:0}
  .st-list a.st-li-link{display:flex;align-items:center;gap:12px;color:inherit!important;text-decoration:none!important;flex:1;min-width:0}
  .st-dot{width:9px;height:9px;border-radius:50%;background:var(--brand);flex:none}
  .st-date{width:52px;flex:none;text-align:center;border-radius:12px;background:color-mix(in srgb,var(--brand) 10%,transparent);color:var(--brand);padding:6px 0;line-height:1.15}
  .st-date b{display:block;font-size:19px}.st-date small{font-size:11px;font-weight:600}
  .st-date.cancel{background:var(--danger-bg);color:var(--danger)}
  .st-big-num{font-size:30px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}
  .st-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
  @media(max-width:760px){.st-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}
  .st-kpi{padding:14px}.st-kpi small{color:var(--s-muted);font-weight:600;display:block}.st-kpi b{font-size:20px;font-variant-numeric:tabular-nums}
  .st-btn-lg{height:50px;font-size:15.5px;border-radius:var(--s-btn-radius)}
  .st-page .btn{min-height:40px}
  .st-page .btn-sm{min-height:34px}
  /* auth */
  .st-auth{min-height:100vh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}
  .st-auth-brand{background:var(--s-hero);color:#fff;padding:48px;display:flex;flex-direction:column;justify-content:space-between;gap:24px;position:relative;overflow:hidden}
  .st-auth-brand::after{content:"";position:absolute;inset-inline-start:-80px;bottom:-80px;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.08)}
  .st-auth-brand h2{color:#fff;font-size:30px;line-height:1.35;margin:0}
  .st-auth-brand p{color:rgba(255,255,255,.85)}
  .st-auth-logo{display:flex;align-items:center;gap:12px}
  .st-auth-logo .s-mark{width:52px;height:52px;border-radius:16px;background:#fff;color:var(--brand);display:grid;place-items:center;font-weight:800;font-size:24px}
  .st-auth-feat{display:flex;gap:10px;align-items:center;color:rgba(255,255,255,.92);margin-bottom:10px}
  .st-auth-feat svg{width:20px;height:20px;flex:none}
  .st-auth-main{display:flex;align-items:center;justify-content:center;padding:40px 20px;background:var(--s-surface)}
  .st-auth-box{width:100%;max-width:420px}
  .st-auth-mlogo{display:none;align-items:center;gap:12px;margin-bottom:22px}
  .st-auth-mlogo .s-mark{width:48px;height:48px;border-radius:14px;background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:800;font-size:22px;flex:none}
  .st-auth-box h1{font-size:24px;margin-bottom:6px}
  @media(max-width:900px){.st-auth{grid-template-columns:1fr}.st-auth-brand{display:none}.st-auth-mlogo{display:flex}.st-auth-main{align-items:flex-start;padding-top:64px}}
  .st-pass{position:relative}.st-pass .input{padding-inline-end:44px}
  .st-pass button{position:absolute;inset-inline-end:6px;top:50%;transform:translateY(-50%);border:0;background:none;color:var(--s-muted);cursor:pointer;width:32px;height:32px;display:grid;place-items:center}
  .st-pass button svg{width:18px;height:18px}
  .st-demo-note{background:var(--neutral-bg);border-radius:10px;padding:8px 12px;font-size:12.5px;color:var(--s-muted);display:flex;gap:8px;align-items:flex-start}
  .st-demo-note svg{width:15px;height:15px;flex:none;margin-top:3px}
  .st-otp-err{color:var(--danger);font-size:13px;text-align:center;margin-top:8px;display:none}
  .otp.error+.st-otp-err{display:block}
  .otp input{background:var(--s-surface)}
  @media(max-width:400px){.otp input{width:42px;height:50px}}
  .st-policy-ic{width:84px;height:84px;border-radius:26px;display:grid;place-items:center;margin:0 auto 16px;background:color-mix(in srgb,var(--brand) 12%,transparent);color:var(--brand)}
  .st-policy-ic svg{width:40px;height:40px}
  .st-points{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px}
  .st-points li{display:flex;gap:12px;align-items:flex-start}
  .st-points li>span{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--brand) 11%,transparent);color:var(--brand)}
  .st-points li>span svg{width:18px;height:18px}
  .st-device{display:flex;gap:12px;align-items:center;padding:14px;border:1.5px solid var(--s-border);border-radius:14px;background:var(--s-surface)}
  .st-device+.st-device{margin-top:10px}
  .st-device .st-dev-ic{width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:var(--neutral-bg);color:var(--text-2);flex:none}
  .st-device .st-dev-ic svg{width:22px;height:22px}
  .st-device.current{border-color:color-mix(in srgb,var(--brand) 45%,transparent);background:color-mix(in srgb,var(--brand) 5%,var(--s-surface))}
  .st-device.current .st-dev-ic{background:var(--brand);color:#fff}
  .st-device.flagged{border-color:var(--warning-bd);background:var(--warning-bg)}
  .st-device.flagged .st-dev-ic{background:#FDE3B0;color:var(--warning)}
  /* learn */
  .st-learn{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px;align-items:start}
  @media(max-width:1020px){.st-learn{grid-template-columns:1fr}}
  .st-side{position:sticky;top:80px;max-height:calc(100vh - 100px);overflow:auto}
  @media(max-width:1020px){.st-side{position:static;max-height:none}}
  .st-mod{padding:12px 16px;font-weight:700;font-size:13.5px;background:color-mix(in srgb,var(--s-text) 3%,transparent);border-bottom:1px solid var(--s-border);display:flex;justify-content:space-between;gap:8px}
  .st-les{display:flex;gap:10px;align-items:center;padding:11px 16px;border-bottom:1px solid var(--s-border);color:var(--s-text)!important;text-decoration:none!important;font-size:14px}
  .st-les:hover{background:color-mix(in srgb,var(--brand) 5%,transparent)}
  .st-les.cur{background:color-mix(in srgb,var(--brand) 10%,transparent);box-shadow:inset 3px 0 0 var(--brand)}
  [dir=rtl] .st-les.cur{box-shadow:inset -3px 0 0 var(--brand)}
  .st-les .st-st{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;flex:none;border:1.5px solid var(--s-border);color:var(--s-muted)}
  .st-les .st-st svg{width:14px;height:14px}
  .st-les .st-st.done{background:var(--success);border-color:var(--success);color:#fff}
  .st-les .st-st.cur{border-color:var(--brand);color:var(--brand)}
  .st-les.locked{color:var(--s-muted)!important}
  .st-les small{color:var(--s-muted);display:block;font-size:12px}
  .player .pl-board{flex-direction:column}
  .st-board-k{font-size:.5em;opacity:.7;letter-spacing:.04em;margin-bottom:6px}
  .st-board-t{font-weight:700;margin-bottom:12px}
  .st-board .math{background:transparent;color:#FFF8C5;font-size:1.05em}
  .player .pl-controls{z-index:3}
  .player .pl-time{font-variant-numeric:tabular-nums;direction:ltr;white-space:nowrap}
  @media(max-width:560px){.player .pl-skip{display:none}.player .pl-controls{padding:18px 8px 4px;gap:4px}.player .pl-row{gap:4px}.player .pl-btn{width:30px;height:30px}.player .pl-txt{padding:4px 5px}.player .pl-board{inset:6% 6% 24%;font-size:15px;border-width:4px}.st-board-k{display:none}.player .pl-watermark{font-size:11px}}
  .player .pl-spacer{flex:1}
  .player .pl-track{height:6px}
  .player .pl-track:hover{height:8px}
  .player .pl-txt{background:transparent;border:0;color:#fff;font:inherit;font-weight:700;font-size:12.5px;cursor:pointer;padding:6px 8px;border-radius:8px}
  .player .pl-txt:hover{background:rgba(255,255,255,.12)}
  .player .pl-watermark{z-index:4}
  .player .pl-watermark small{display:block;font-size:10.5px;opacity:.85}
  .st-menu{position:absolute;bottom:52px;inset-inline-end:10px;background:rgba(15,18,30,.96);border-radius:12px;padding:6px;min-width:150px;z-index:8;box-shadow:0 10px 30px rgba(0,0,0,.4)}
  .st-menu b{display:block;font-size:11.5px;opacity:.6;padding:4px 10px}
  .st-menu button{display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;border:0;background:none;color:#fff;font:inherit;font-size:13px;padding:7px 10px;border-radius:8px;cursor:pointer}
  .st-menu button:hover{background:rgba(255,255,255,.1)}
  .st-menu button.on{color:#A5B4FC;font-weight:700}
  .st-pl-load{position:absolute;inset:0;display:grid;place-items:center;background:rgba(5,7,13,.55);z-index:5}
  .st-pl-load .spinner{width:44px;height:44px;border-width:4px;border-color:rgba(255,255,255,.25);border-top-color:#fff}
  .st-pl-paused{position:absolute;top:12px;inset-inline-start:12px;z-index:3;font-size:12px;background:rgba(0,0,0,.45);padding:3px 10px;border-radius:999px}
  .st-shield{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--s-muted)}
  .st-shield svg{width:15px;height:15px;color:var(--success)}
  .st-pdf{background:#5b6272;border-radius:14px;padding:18px;display:flex;flex-direction:column;align-items:center;gap:12px;position:relative;overflow:hidden;user-select:none}
  .st-pdf-page{background:#fff;color:#0F172A;width:100%;max-width:520px;aspect-ratio:1/1.32;border-radius:4px;box-shadow:0 6px 24px rgba(0,0,0,.35);padding:8% 9%;position:relative;overflow:hidden;transform-origin:top center}
  .st-pdf-page .ln{height:9px;border-radius:5px;background:#E5E7EF;margin:10px 0}
  .st-pdf-wm{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;color:rgba(59,63,216,.12);font-weight:800;font-size:22px;transform:rotate(-28deg);white-space:nowrap;direction:ltr}
  .st-pdf-bar{display:flex;gap:8px;align-items:center;color:#fff;font-size:13px;flex-wrap:wrap;justify-content:center}
  .st-pdf-bar .btn{background:rgba(255,255,255,.14);color:#fff;border:0}
  .st-live{background:linear-gradient(135deg,#1F2937,#111827);color:#fff;border-radius:14px;padding:26px;text-align:center}
  .st-live h3{color:#fff}
  .st-count{display:flex;gap:10px;justify-content:center;margin:16px 0}
  .st-count div{background:rgba(255,255,255,.1);border-radius:12px;padding:10px 14px;min-width:66px}
  .st-count b{display:block;font-size:24px;font-variant-numeric:tabular-nums}
  .st-count small{opacity:.7}
  /* exams */
  .st-exbar{position:sticky;top:66px;z-index:20;background:var(--s-surface);border:1px solid var(--s-border);border-radius:var(--s-radius);padding:10px 14px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;box-shadow:var(--s-shadow);margin-bottom:16px}
  .st-timer{display:inline-flex;align-items:center;gap:6px;font-weight:800;font-variant-numeric:tabular-nums;padding:6px 12px;border-radius:999px;background:color-mix(in srgb,var(--brand) 10%,transparent);color:var(--brand);direction:ltr}
  .st-timer svg{width:16px;height:16px}
  .st-timer.low{background:var(--danger-bg);color:var(--danger);animation:stpulse 1s infinite}
  @keyframes stpulse{50%{opacity:.6}}
  .st-take{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:18px;align-items:start}
  @media(max-width:900px){.st-take{grid-template-columns:1fr}.st-take .st-navcard{order:-1}}
  .st-qnav{display:grid;grid-template-columns:repeat(auto-fill,minmax(42px,1fr));gap:8px}
  .st-qnav button{height:42px;border-radius:10px;border:1.5px solid var(--s-border);background:var(--s-surface);font:inherit;font-weight:700;cursor:pointer;position:relative;color:var(--s-text)}
  .st-qnav button.ans{background:color-mix(in srgb,var(--brand) 12%,transparent);border-color:color-mix(in srgb,var(--brand) 40%,transparent);color:var(--brand)}
  .st-qnav button.cur{border-color:var(--brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--brand) 18%,transparent)}
  .st-qnav button.flag::after{content:"";position:absolute;top:-4px;inset-inline-end:-4px;width:12px;height:12px;border-radius:50%;background:#F59E0B;border:2px solid var(--s-surface)}
  .st-qtext{font-size:17px;line-height:1.9;margin:6px 0 16px}
  .st-opt{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border:1.5px solid var(--s-border);border-radius:12px;background:var(--s-surface);cursor:pointer;font:inherit;text-align:start;margin-bottom:10px;color:var(--s-text);min-height:54px}
  .st-opt:hover{border-color:color-mix(in srgb,var(--brand) 45%,transparent)}
  .st-opt .st-key{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--s-border);font-weight:700;font-size:13px;flex:none}
  .st-opt.on{border-color:var(--brand);background:color-mix(in srgb,var(--brand) 7%,var(--s-surface))}
  .st-opt.on .st-key{background:var(--brand);border-color:var(--brand);color:#fff}
  .st-opt.right{border-color:var(--success);background:var(--success-bg)}
  .st-opt.wrong{border-color:var(--danger);background:var(--danger-bg)}
  .st-opt .math{font-size:1.05em}
  .st-qimg{background:#fff;border:1px solid var(--s-border);border-radius:12px;padding:10px;max-width:340px;margin-bottom:14px}
  .st-score{width:150px;height:150px;border-radius:50%;display:grid;place-items:center;margin:0 auto 12px;background:conic-gradient(var(--c,var(--brand)) calc(var(--p)*1%),color-mix(in srgb,var(--s-text) 8%,transparent) 0)}
  .st-score>div{width:122px;height:122px;border-radius:50%;background:var(--s-surface);display:grid;place-items:center;text-align:center}
  .st-score b{font-size:32px;line-height:1}
  .st-rev{padding:16px;border-bottom:1px solid var(--s-border)}
  .st-rev:last-child{border-bottom:0}
  .st-rank-row{display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--s-border)}
  .st-rank-row.me{background:color-mix(in srgb,var(--brand) 9%,transparent);font-weight:700}
  .st-rank-row .n{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:800;background:var(--neutral-bg)}
  /* payments */
  .st-wallet{background:linear-gradient(135deg,#0F172A,#1E293B);color:#fff;border-radius:var(--s-radius);padding:20px;position:relative;overflow:hidden}
  .st-wallet::after{content:"";position:absolute;inset-inline-end:-40px;bottom:-60px;width:180px;height:180px;border-radius:50%;background:color-mix(in srgb,var(--brand) 55%,transparent);filter:blur(10px)}
  .st-wallet>*{position:relative;z-index:1}
  .st-wallet small{opacity:.7}
  .st-redeem{display:flex;gap:8px}
  .st-redeem .input{font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;text-transform:uppercase;direction:ltr;text-align:center;height:46px;font-size:15px}
  .st-redeem .btn{height:46px}
  .st-msg{margin-top:10px}
  .st-sum{display:flex;justify-content:space-between;gap:10px;padding:7px 0;font-size:14.5px}
  .st-sum.total{border-top:1px dashed var(--s-border);margin-top:6px;padding-top:12px;font-weight:800;font-size:17px}
  .st-pay-detail{border:1px solid var(--s-border);border-radius:14px;padding:16px;margin-top:14px;background:color-mix(in srgb,var(--s-text) 2%,var(--s-surface))}
  .st-handle{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--s-surface);border:1.5px dashed var(--s-border);border-radius:12px;padding:12px 14px}
  .st-handle b{font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr}
  .st-thumb{display:flex;align-items:center;gap:12px;border:1px solid var(--success-bd);background:var(--success-bg);border-radius:12px;padding:10px}
  .st-thumb .img{width:54px;height:72px;border-radius:8px;background:linear-gradient(180deg,#EDE9FE,#fff 40%,#F1F5F9);border:1px solid var(--s-border);display:grid;place-items:center;color:#7C3AED;flex:none}
  .st-thumb .img svg{width:22px;height:22px}
  .st-ref{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;font-weight:800;letter-spacing:.12em;direction:ltr;text-align:center;padding:14px;border-radius:14px;background:#FFF7E6;color:#9A3412;border:1.5px dashed #FDBA74}
  .st-paper{max-width:560px;margin:0 auto;background:#fff;color:#0F172A;border-radius:16px;border:1px solid var(--s-border);overflow:hidden}
  .st-paper-top{padding:20px;color:#fff;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,var(--brand),var(--brand-2))}
  .st-paper-body{padding:22px}
  .st-stamp{border:2px solid currentColor;border-radius:10px;padding:6px 12px;font-weight:800;display:inline-block;transform:rotate(-4deg)}
  .st-disabled-card{opacity:.55;cursor:not-allowed!important}
  .st-page .radio-card{position:relative}
  .st-page .radio-card .rc-ic{background:color-mix(in srgb,var(--s-text) 6%,transparent)}
  .st-page .radio-card.active{border-color:var(--brand);background:color-mix(in srgb,var(--brand) 6%,var(--s-surface));box-shadow:0 0 0 3px color-mix(in srgb,var(--brand) 12%,transparent)}
  .st-page .radio-card.active .rc-ic{background:var(--brand);color:#fff}
  .st-steps{display:flex;gap:6px;margin-bottom:18px}.st-steps span{flex:1;height:5px;border-radius:9px;background:var(--s-border)}.st-steps span.on{background:var(--brand)}
  .st-empty-mini{padding:22px;text-align:center;color:var(--s-muted);font-size:14px}
  .st-empty-mini svg{width:28px;height:28px;margin:0 auto 6px;display:block;opacity:.6}
  @media print{.s-header,.s-bottom-nav,.demo-fab,.st-noprint,.lang-btn{display:none!important}.s-main{padding:0}.themed{background:#fff}.st-paper{border:0}}
  `);

  // ---------------------------------------------------------------- MOCK additions
  MOCK.studentNotifs = [
    { id: 'sn1', at: '2026-12-12T09:00', icon: 'calendar', read: false, groups: ['g1'], text: B('تذكير: حصة النهارده الساعة 4 م في سنتر النور — قاعة 1. متنساش الملزمة 📚', 'Reminder: class today at 4 PM — Al-Nour Center, Hall 1. Bring your booklet 📚'), link: '#/s/schedule' },
    { id: 'sn2', at: '2026-12-11T23:52', icon: 'shield', read: false, for: ['s3'], text: B('تسجيل دخول جديد من جهاز iPad 9 (الجيزة). لو مش انت، اخرج من الأجهزة التانية فورًا.', 'New sign-in from an iPad 9 (Giza). If this wasn’t you, sign out of other devices now.'), link: '#/s/devices' },
    { id: 'sn3', at: '2026-12-11T21:20', icon: 'receipt', read: false, for: ['s2'], text: B('استلمنا إيصال InstaPay بتاعك (1,200 ج.م) وهو قيد المراجعة دلوقتي.', 'We received your InstaPay receipt (EGP 1,200) — it’s under review now.'), link: '#/s/payments' },
    { id: 'sn4', at: '2026-12-10T19:00', icon: 'clipboard', read: false, course: 'co2', text: B('امتحان مراجعة التفاضل متاح دلوقتي — آخر ميعاد 20 ديسمبر.', 'The Calculus revision exam is open — closes 20 Dec.'), link: '#/s/exam/e2' },
    { id: 'sn5', at: '2026-12-08T10:00', icon: 'wallet', read: true, for: ['s3'], text: B('تذكير: باقي عليك 600 ج.م في كورس رياضيات 3 ث.', 'Reminder: EGP 600 remaining for Grade 12 Mathematics.'), link: '#/s/payments' },
    { id: 'sn6', at: '2026-12-06T16:00', icon: 'edit', read: true, course: 'co1', text: B('واجب جديد: واجب التكامل 1 — التسليم 15 ديسمبر.', 'New assignment: Integration homework 1 — due 15 Dec.'), link: '#/s/assignment/as1' },
    { id: 'sn7', at: '2026-12-06T12:00', icon: 'trophy', read: true, for: ['s1'], text: B('نتيجتك في امتحان الوحدة الأولى اتنشرت 🎉', 'Your Unit 1 exam result is out 🎉'), link: '#/s/exam/e1/result' },
    { id: 'sn8', at: '2026-12-05T18:00', icon: 'radio', read: true, course: 'co1', text: B('حصة لايف: حل مسائل التكامل يوم الأربعاء 16 ديسمبر 8 م.', 'Live session: integration problem solving — Wed 16 Dec, 8 PM.'), link: '#/s/learn/co1/l8' },
    { id: 'sn9', at: '2026-11-06T12:30', icon: 'refresh', read: true, for: ['s4'], text: B('تم استرداد 450 ج.م لكورس مراجعة التفاضل على البطاقة.', 'EGP 450 for Calculus Revision was refunded to your card.'), link: '#/s/payments' },
  ];
  MOCK.stDeviceRequests = [];

  // ---------------------------------------------------------------- helpers
  const ensure = () => {
    const s = App.state;
    if (!s.studentNotifs) s.studentNotifs = JSON.parse(JSON.stringify(MOCK.studentNotifs));
    if (!s.stDeviceRequests) s.stDeviceRequests = [];
  };
  const T1 = () => DB.teacher('t1');
  const ME = () => DB.currentStudent();
  const TODAY = () => App.state.today;
  const NOW = () => App.state.today + 'T12:00';
  const pad2 = (n) => String(n).padStart(2, '0');
  const stamp = () => { const d = new Date(); return App.state.today + 'T12:' + pad2(d.getMinutes()); };
  const ic = (n) => UI.icon(n);
  const firstName = (s) => String(L(s.name)).split(' ')[0];
  const digits = (v) => String(v || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
  const phoneOk = (v) => /^01[0125]\d{8}$/.test(digits(v).replace(/\s|-/g, ''));
  const page = (html) => `<div class="st-page">${html}</div>`;
  const back = (href, label) => `<a class="st-back" href="${href}"><span class="st-flip">${ic('arrow-right')}</span>${label}</a>`;
  const head = (title, sub, actions = '') => `<div class="st-head"><div><h1 class="st-h1">${title}</h1>${sub ? `<p class="st-sub">${sub}</p>` : ''}</div>${actions ? `<div class="row wrap">${actions}</div>` : ''}</div>`;
  const sec = (icon, title, link = '') => `<div class="st-sec"><h2>${ic(icon)}${title}</h2>${link}</div>`;
  const miniEmpty = (icon, text, action = '') => `<div class="st-empty-mini">${ic(icon)}${text}${action ? `<div class="mt-12">${action}</div>` : ''}</div>`;
  const mmss = (sec) => { sec = Math.max(0, Math.floor(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' + pad2(m) : m) + ':' + pad2(s); };
  const durSec = (d) => { if (!d) return 0; const p = String(d).split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + (p[1] || 0); };
  const hashOf = (str) => { let h = 0; for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const daysBetween = (a, b) => Math.round((new Date(b.slice(0, 10) + 'T00:00:00Z') - new Date(a.slice(0, 10) + 'T00:00:00Z')) / 86400000);
  const whenLabel = (iso) => { const d = daysBetween(TODAY(), iso); if (d === 0) return tt('النهارده', 'Today'); if (d === 1) return tt('بكرة', 'Tomorrow'); return App.weekday(iso.slice(0, 10), true) + ' ' + App.dateShort(iso.slice(0, 10)); };
  const deviceIcon = (type) => ({ mobile: 'phone', laptop: 'laptop', tablet: 'tablet', desktop: 'laptop' }[type] || 'phone');
  const roomName = (placeId, roomId) => { const c = DB.center(placeId); const r = c && c.rooms.find(x => x.id === roomId); return r ? L(r.name) : ''; };
  const pendingBadge = () => UI.badge('pending', tt('قيد المراجعة', 'Under review'));

  // ---- timers: every interval/timeout is named, replaced on re-run and cleared on navigation
  const TIMERS = {};
  const setTimer = (name, fn, ms, once) => { clearTimer(name); TIMERS[name] = { id: once ? setTimeout(() => { delete TIMERS[name]; fn(); }, ms) : setInterval(fn, ms), once }; };
  const clearTimer = (name) => { const t = TIMERS[name]; if (!t) return; t.once ? clearTimeout(t.id) : clearInterval(t.id); delete TIMERS[name]; };
  const clearAllTimers = () => Object.keys(TIMERS).forEach(clearTimer);
  window.addEventListener('hashchange', () => { clearAllTimers(); if (PL) { PL.playing = false; PL.loading = false; PL.menu = null; } });
  const alive = (id) => !!document.getElementById(id);

  // ---- access model
  const enr = (s, cid) => s.enrollments.find(e => e.courseId === cid);
  const dueOf = (s, cid) => DB.dues(s.id).find(d => d.courseId === cid);
  /** 'active' | 'partial' | 'pending' | 'refunded' | 'unpaid' | 'expired' | 'none' */
  const access = (s, cid) => {
    const e = enr(s, cid); if (!e) return 'none';
    const d = dueOf(s, cid); const st = d ? d.status : 'unpaid';
    if ((st === 'paid' || st === 'partial') && e.expires && e.expires < TODAY()) return 'expired';
    return st === 'paid' ? 'active' : st;
  };
  const hasAccess = (s, cid) => ['active', 'partial'].includes(access(s, cid));
  const boughtLecture = (s, lid) => App.state.transactions.some(t => t.studentId === s.id && t.lessonId === lid && t.status === 'paid');
  const lessonOpen = (s, c, l) => !!(l.free || hasAccess(s, c.id) || (c.saleType === 'perLecture' && boughtLecture(s, l.id)));
  const myCourseIds = (s) => { const ids = s.enrollments.map(e => e.courseId); App.state.transactions.forEach(t => { if (t.studentId === s.id && t.lessonId && t.status === 'paid' && !ids.includes(t.courseId)) ids.push(t.courseId); }); return ids; };
  const accessBadge = (s, cid) => {
    const a = access(s, cid); const d = dueOf(s, cid);
    if (a === 'active') return UI.badge('active', tt('مفعّل', 'Active'));
    if (a === 'partial') return UI.badge('partial', tt(`مفعّل — باقي ${App.money(d.remaining)}`, `Active — ${App.money(d.remaining)} left`));
    if (a === 'pending') return UI.badge('pending', tt('الدفع قيد المراجعة', 'Payment under review'));
    if (a === 'refunded') return UI.badge('refunded', tt('مسترد — بدون وصول', 'Refunded — no access'));
    if (a === 'expired') return UI.badge('expired', tt('الاشتراك انتهى', 'Subscription expired'));
    if (a === 'none') return UI.badge('info', tt('محاضرات مشتراة', 'Lectures bought'));
    return UI.badge('unpaid', tt('غير مدفوع', 'Unpaid'));
  };
  const studentGroupIds = (s) => { const ids = s.groups.slice(); if (hasAccess(s, 'co2') && !ids.includes('g3')) ids.push('g3'); return ids; };
  App.stUnread = (s) => myNotifs(s).filter(n => !n.read).length;
  const myNotifs = (s) => (App.state.studentNotifs || []).filter(n => n.for ? n.for.includes(s.id) : n.course ? hasAccess(s, n.course) : n.groups ? n.groups.some(g => s.groups.includes(g)) : true).sort((a, b) => b.at.localeCompare(a.at));
  const flagged = (s) => s.devices.find(d => d.flagged);
  const markDone = (s, cid, lid) => {
    const e = enr(s, cid); if (!e) return false;
    if (!e.done.includes(lid)) e.done.push(lid);
    const all = DB.lessons(cid); e.done = e.done.filter(id => all.some(l => l.id === id));
    e.progress = all.length ? Math.round(e.done.length / all.length * 100) : 0; e.lastLesson = lid; return true;
  };
  const ensureEnrollment = (s, cid) => {
    if (enr(s, cid)) return enr(s, cid);
    const c = DB.course(cid); const first = DB.lessons(cid)[0];
    const end = (() => { const d = new Date(TODAY() + 'T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() + 1, 0); return d.toISOString().slice(0, 10); })();
    const e = { courseId: cid, since: TODAY(), expires: c.saleType === 'monthly' ? end : c.availability.end, progress: 0, done: [], lastLesson: first && first.id };
    s.enrollments.push(e); return e;
  };
  const nextNum = (list, prefix) => { let m = 0; list.forEach(x => { const n = parseInt(String(x.id || '').replace(prefix, ''), 10); if (!isNaN(n) && n > m) m = n; }); return m + 1; };
  const addTx = (o, s = ME()) => { const tx = Object.assign({ id: 'TX-' + nextNum(App.state.transactions, 'TX-'), studentId: s.id, place: s.place, currency: 'EGP', date: stamp(), by: 'student' }, o); App.state.transactions.unshift(tx); return tx; };
  const teacherNotif = (text, link) => App.state.notifications.unshift({ id: DB.uid('n'), type: 'payment', at: stamp(), read: false, text, link });
  const lessonPrice = (c, l) => (l && l.price) || c.lecturePrice || 0;

  // ---- OTP widget
  const otpBoxes = (id, err) => `<div class="otp ${err ? 'error' : ''}" id="${id}">${Array.from({ length: 6 }, (_, i) => `<input inputmode="numeric" maxlength="1" autocomplete="one-time-code" aria-label="${tt('رقم', 'Digit')} ${i + 1}" data-i="${i}">`).join('')}</div><div class="st-otp-err">${tt('الكود غلط. راجع الرسالة وجرّب تاني.', 'Wrong code. Check the SMS and try again.')}</div>`;
  const wireOtp = (root, id, onComplete) => {
    const box = root.querySelector('#' + id); if (!box) return;
    const ins = Array.from(box.querySelectorAll('input'));
    ins.forEach((inp, i) => {
      inp.addEventListener('input', () => {
        inp.value = digits(inp.value).replace(/\D/g, '').slice(-1); box.classList.remove('error');
        if (inp.value && ins[i + 1]) ins[i + 1].focus();
        if (ins.every(x => x.value) && onComplete) onComplete();
      });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !inp.value && ins[i - 1]) { ins[i - 1].focus(); ins[i - 1].value = ''; } });
      inp.addEventListener('paste', (e) => { const txt = digits((e.clipboardData || window.clipboardData).getData('text')).replace(/\D/g, '').slice(0, 6); if (!txt) return; e.preventDefault(); ins.forEach((x, k) => x.value = txt[k] || ''); (ins[Math.min(txt.length, 5)]).focus(); if (txt.length === 6 && onComplete) onComplete(); });
    });
    setTimeout(() => ins[0] && ins[0].focus(), 60);
  };
  const otpValue = (id) => Array.from(document.querySelectorAll('#' + id + ' input')).map(i => i.value).join('');
  const otpError = (id) => { const b = document.getElementById(id); if (!b) return; b.classList.add('error'); b.querySelectorAll('input').forEach(i => i.value = ''); const f = b.querySelector('input'); f && f.focus(); };
  /** resend countdown: renders into #st-resend */
  const startResend = (secs = 45) => {
    let left = secs;
    const paint = () => { const el = document.getElementById('st-resend'); if (!el) { clearTimer('resend'); return; }
      el.innerHTML = left > 0 ? `<span class="muted">${tt('إعادة إرسال الكود بعد', 'Resend code in')} <b class="num ltr">${mmss(left)}</b></span>` : `<button class="link-btn" data-action="st-otp-resend">${tt('إعادة إرسال الكود', 'Resend code')}</button>`; };
    paint(); setTimer('resend', () => { left--; paint(); if (left <= 0) clearTimer('resend'); }, 1000);
  };
  App.action('st-otp-resend', () => { UI.toast(tt('بعتنالك كود جديد في رسالة SMS (محاكاة)', 'A new code was sent by SMS (simulated)'), 'success'); startResend(45); });

  // ---- password show/hide
  const passField = (name, label, opts = {}) => `<div class="field" data-f="${name}"><label>${label}</label><div class="st-pass"><input class="input" type="password" name="${name}" ${opts.change ? `data-change="${opts.change}"` : ''} autocomplete="${opts.auto || 'current-password'}" placeholder="${opts.ph || '••••••••'}"><button type="button" data-action="st-eye" aria-label="show">${ic('eye')}</button></div>${opts.hint ? `<span class="hint">${opts.hint}</span>` : ''}<span class="err">${opts.err || ''}</span></div>`;
  App.action('st-eye', (el) => { const i = el.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; el.innerHTML = ic(i.type === 'password' ? 'eye' : 'eye-off'); });
  const setErr = (form, name, msg) => { const f = form.querySelector(`[data-f="${name}"]`); if (!f) return; f.classList.toggle('invalid', !!msg); const e = f.querySelector('.err'); if (e && msg) e.textContent = msg; };
  const btnBusy = (btn, label) => { if (!btn) return; btn.disabled = true; btn.innerHTML = `<span class="spinner" style="width:18px;height:18px;border-width:2px;border-color:rgba(255,255,255,.35);border-top-color:#fff"></span>${label || ''}`; };

  // =================================================================
  // AUTH (layout 'bare' + our own themed shell)
  // =================================================================
  const authShell = (inner) => {
    const tch = T1();
    return `<div class="themed st-page" ${UI.themeAttrs(tch.theme)}><div class="st-auth">
      <aside class="st-auth-brand">
        <div class="st-auth-logo"><span class="s-mark">${esc(tch.initials)}</span><div><b style="font-size:18px;display:block">${esc(L(tch.platform))}</b><small style="opacity:.85">${esc(L(tch.name))} · ${esc(L(tch.subject))}</small></div></div>
        <div><h2>${esc(L(tch.tagline))}</h2><p class="mt-12">${tt('منصة الطالب: كورساتك، امتحاناتك، مواعيد حصصك ومدفوعاتك — في مكان واحد ومن الموبايل.', 'Your student space: courses, exams, class times and payments — in one place, right from your phone.')}</p>
          <div class="mt-24">${[['play-circle', tt('فيديوهات وشروحات بجودة عالية', 'High-quality video lessons')], ['clipboard', tt('امتحانات أسبوعية بنتيجة فورية', 'Weekly exams with instant results')], ['calendar', tt('مواعيد الحصص في السنتر والأونلاين', 'Center & online class schedule')], ['qr', tt('كارنيه QR للحضور في السنتر', 'QR card for center attendance')]].map(f => `<div class="st-auth-feat">${ic(f[0])}<span>${f[1]}</span></div>`).join('')}</div></div>
        <small style="opacity:.75">${tt('مدعوم بواسطة', 'Powered by')} <b>${L(App.state.platform.name)}</b></small>
      </aside>
      <main class="st-auth-main"><div class="st-auth-box">
        <div class="st-auth-mlogo"><span class="s-mark">${esc(tch.initials)}</span><div><b style="display:block;font-size:16px">${esc(L(tch.platform))}</b><small class="muted">${esc(L(tch.name))} · ${esc(L(tch.subject))}</small></div></div>
        ${inner}
      </div></main></div></div>`;
  };

  // ---- login
  App.route('/s/login', () => {
    ensure();
    const s = ME();
    return { title: tt('تسجيل الدخول', 'Log in'), html: authShell(`
      <h1>${tt('أهلًا بيك تاني 👋', 'Welcome back 👋')}</h1>
      <p class="muted mb-24">${tt('ادخل برقم موبايلك وكلمة السر.', 'Log in with your mobile number and password.')}</p>
      <form data-submit="st-login" novalidate>
        <div class="field" data-f="phone"><label>${tt('رقم الموبايل', 'Mobile number')}</label><input class="input" style="direction:ltr;text-align:start" name="phone" inputmode="tel" autocomplete="tel" value="${esc(s.phone)}" placeholder="01xxxxxxxxx"><span class="err">${tt('اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01)', 'Enter a valid Egyptian mobile (11 digits starting with 01)')}</span></div>
        ${passField('password', tt('كلمة السر', 'Password'), { err: tt('كلمة السر لازم تكون 6 حروف على الأقل', 'Password must be at least 6 characters') })}
        <div class="row between mb-16 wrap"><label class="check small"><input type="checkbox" checked> ${tt('افتكرني على الجهاز ده', 'Remember this device')}</label><a href="#/s/forgot" class="small" style="font-weight:600">${tt('نسيت كلمة السر؟', 'Forgot password?')}</a></div>
        <button class="btn btn-brand btn-block st-btn-lg" type="submit">${tt('دخول', 'Log in')}</button>
      </form>
      <p class="text-center mt-16">${tt('معندكش حساب؟', 'No account yet?')} <a href="#/s/register" style="font-weight:700">${tt('اعمل حساب جديد', 'Create an account')}</a></p>
      <div class="st-demo-note mt-16">${ic('info')}<span>${tt(`عرض تجريبي: هتدخل بحساب ${esc(L(s.name))}. أي كلمة سر من 6 حروف أو أكتر تنفع.`, `Demo: you’ll log in as ${esc(L(s.name))}. Any password of 6+ characters works.`)}<br><a href="#/s/device-limit">${tt('محاكاة: الحساب شغال على جهاز تاني', 'Simulate: account in use on another device')}</a></span></div>`) };
  }, { layout: 'bare', noLoading: true });
  App.submit('st-login', (d, form) => {
    const okP = phoneOk(d.phone), okW = String(d.password || '').length >= 6;
    setErr(form, 'phone', okP ? '' : 'x'); setErr(form, 'password', okW ? '' : 'x');
    if (!okP || !okW) return;
    btnBusy(form.querySelector('button[type=submit]'), tt('جاري الدخول…', 'Logging in…'));
    setTimeout(() => {
      UI.toast(tt('أهلًا ' + firstName(ME()) + '!', 'Welcome, ' + firstName(ME()) + '!'), 'success');
      App.go(App.state.session.devicePolicySeen ? '#/s/dashboard' : '#/s/device-policy');
    }, 650);
  });

  // ---- register
  let REG = null;
  App.route('/s/register', () => {
    ensure();
    const grades = [B('الصف الأول الثانوي', 'Grade 10'), B('الصف الثاني الثانوي', 'Grade 11'), B('الصف الثالث الثانوي', 'Grade 12')];
    return { title: tt('حساب جديد', 'Create account'), html: authShell(`
      <h1>${tt('اعمل حسابك في دقيقة', 'Create your account in a minute')}</h1>
      <p class="muted mb-16">${tt(`هتشترك على منصة ${esc(L(T1().platform))}.`, `You’re joining ${esc(L(T1().platform))}.`)}</p>
      <form data-submit="st-register" id="st-reg-form" novalidate>
        <div class="field" data-f="name"><label>${tt('الاسم بالكامل', 'Full name')}</label><input class="input" name="name" data-change="st-reg-check" autocomplete="name" placeholder="${tt('مثال: محمد علي حسن', 'e.g. Mohamed Ali Hassan')}"><span class="err">${tt('اكتب اسمك الثنائي على الأقل', 'Enter at least your first and last name')}</span></div>
        <div class="field" data-f="phone"><label>${tt('رقم موبايلك', 'Your mobile')}</label><input class="input" style="direction:ltr;text-align:start" name="phone" data-change="st-reg-check" inputmode="tel" placeholder="01xxxxxxxxx"><span class="hint">${tt('هيوصلك عليه كود تأكيد SMS', 'We’ll send a verification code by SMS')}</span><span class="err">${tt('رقم مصري صحيح: 11 رقم يبدأ بـ 010 / 011 / 012 / 015', 'Valid Egyptian number: 11 digits starting 010 / 011 / 012 / 015')}</span></div>
        <div class="form-grid" style="gap:0 12px">
          <div class="field" data-f="parent"><label>${tt('موبايل ولي الأمر', 'Parent’s mobile')}</label><input class="input" style="direction:ltr;text-align:start" name="parent" data-change="st-reg-check" inputmode="tel" placeholder="01xxxxxxxxx"><span class="err">${tt('رقم صحيح ومختلف عن رقمك', 'Valid and different from yours')}</span></div>
          <div class="field" data-f="relation"><label>${tt('صلة القرابة', 'Relation')}</label><select class="select" name="relation" data-change="st-reg-check"><option value="father">${tt('الأب', 'Father')}</option><option value="mother">${tt('الأم', 'Mother')}</option><option value="guardian">${tt('ولي أمر آخر', 'Other guardian')}</option></select></div>
        </div>
        <div class="field" data-f="grade"><label>${tt('الصف الدراسي', 'Grade')}</label><select class="select" name="grade" data-change="st-reg-check"><option value="">${tt('اختار الصف', 'Choose grade')}</option>${grades.map((g, i) => `<option value="${i}">${L(g)}</option>`).join('')}</select><span class="err">${tt('اختار الصف', 'Choose your grade')}</span></div>
        ${passField('password', tt('كلمة السر', 'Password'), { change: 'st-reg-check', auto: 'new-password', hint: tt('8 حروف على الأقل وفيها رقم', 'At least 8 characters including a number'), err: tt('8 حروف على الأقل وفيها رقم', 'At least 8 characters including a number') })}
        <label class="check small mb-16"><input type="checkbox" name="terms" data-change="st-reg-check"> ${tt('موافق على سياسة استخدام المنصة وسياسة الأجهزة', 'I agree to the platform terms and device policy')}</label>
        <button class="btn btn-brand btn-block st-btn-lg" type="submit" id="st-reg-btn" disabled>${tt('إنشاء الحساب', 'Create account')}</button>
        <p class="small muted text-center mt-8" id="st-reg-left">${tt('كمّل البيانات عشان الزرار يتفعّل', 'Complete the form to enable the button')}</p>
      </form>
      <p class="text-center mt-16">${tt('عندك حساب؟', 'Have an account?')} <a href="#/s/login" style="font-weight:700">${tt('سجّل دخول', 'Log in')}</a></p>`) };
  }, { layout: 'bare', noLoading: true });
  const regCheck = (form, showAll) => {
    const v = (n) => (form.elements[n] && form.elements[n].value || '').trim();
    const r = {
      name: v('name').split(/\s+/).filter(Boolean).length >= 2 && v('name').length >= 5,
      phone: phoneOk(v('phone')),
      parent: phoneOk(v('parent')) && digits(v('parent')) !== digits(v('phone')),
      grade: v('grade') !== '',
      password: v('password').length >= 8 && /\d/.test(digits(v('password'))),
      terms: !!(form.elements.terms && form.elements.terms.checked),
    };
    ['name', 'phone', 'parent', 'grade', 'password'].forEach(k => setErr(form, k, (showAll || v(k)) && !r[k] ? 'x' : ''));
    const ok = Object.values(r).every(Boolean);
    const btn = form.querySelector('#st-reg-btn'); if (btn) btn.disabled = !ok;
    const left = form.querySelector('#st-reg-left'); if (left) left.style.visibility = ok ? 'hidden' : 'visible';
    return ok;
  };
  App.change('st-reg-check', (el) => regCheck(el.form));
  App.submit('st-register', (d, form) => {
    if (!regCheck(form, true)) return;
    REG = { name: d.name, phone: digits(d.phone) };
    btnBusy(form.querySelector('#st-reg-btn'), tt('جاري الإرسال…', 'Sending…'));
    setTimeout(() => App.go('#/s/otp?flow=register'), 600);
  });

  // ---- OTP (register)
  App.route('/s/otp', () => {
    ensure();
    const phone = (REG && REG.phone) || ME().phone;
    return { title: tt('تأكيد رقم الموبايل', 'Verify mobile'), html: authShell(`
      <div class="st-policy-ic">${ic('phone')}</div>
      <h1 class="text-center">${tt('اكتب كود التأكيد', 'Enter the verification code')}</h1>
      <p class="muted text-center mb-24">${tt('بعتنا كود من 6 أرقام في رسالة SMS على', 'We sent a 6-digit code by SMS to')} <b class="ltr">${esc(App.phoneMask(phone))}</b> · <a href="#/s/register">${tt('تغيير الرقم', 'Change number')}</a></p>
      <form data-submit="st-otp" novalidate>${otpBoxes('st-otp')}
        <button class="btn btn-brand btn-block st-btn-lg mt-24" type="submit" id="st-otp-btn">${tt('تأكيد', 'Verify')}</button></form>
      <p class="text-center mt-16" id="st-resend"></p>
      <div class="st-demo-note mt-16">${ic('info')}<span>${tt('عرض تجريبي: أي 6 أرقام تنفع، ما عدا 000000 هيظهر حالة الكود الغلط.', 'Demo: any 6 digits work; 000000 shows the wrong-code state.')}</span></div>`),
      after(root) { wireOtp(root, 'st-otp', () => { const b = document.getElementById('st-otp-btn'); b && b.click(); }); startResend(45); } };
  }, { layout: 'bare', noLoading: true });
  App.submit('st-otp', (d, form) => {
    const code = otpValue('st-otp');
    if (code.length < 6 || code === '000000') { otpError('st-otp'); return; }
    btnBusy(form.querySelector('button[type=submit]'), tt('جاري التأكيد…', 'Verifying…'));
    setTimeout(() => { clearTimer('resend'); UI.toast(tt('تم تأكيد رقمك وإنشاء الحساب ✅', 'Number verified, account created ✅'), 'success'); App.go('#/s/device-policy'); }, 600);
  });

  // ---- forgot password: phone → otp → new → done
  const FORGOT = { phone: '' };
  App.route('/s/forgot', (ctx) => {
    ensure();
    const step = ctx.query.step || 'phone';
    const idx = { phone: 0, otp: 1, new: 2, done: 3 }[step] || 0;
    const steps = `<div class="st-steps">${[0, 1, 2].map(i => `<span class="${i <= Math.min(idx, 2) ? 'on' : ''}"></span>`).join('')}</div>`;
    let inner;
    if (step === 'otp') inner = `${steps}<h1>${tt('اكتب الكود', 'Enter the code')}</h1><p class="muted mb-24">${tt('بعتنا كود على', 'We sent a code to')} <b class="ltr">${esc(App.phoneMask(FORGOT.phone || ME().phone))}</b></p>
      <form data-submit="st-forgot-otp" novalidate>${otpBoxes('st-otp-f')}<button class="btn btn-brand btn-block st-btn-lg mt-24" id="st-otpf-btn" type="submit">${tt('تأكيد', 'Verify')}</button></form><p class="text-center mt-16" id="st-resend"></p>
      <div class="st-demo-note mt-8">${ic('info')}<span>${tt('أي 6 أرقام تنفع (000000 = كود غلط).', 'Any 6 digits work (000000 = wrong code).')}</span></div>`;
    else if (step === 'new') inner = `${steps}<h1>${tt('كلمة سر جديدة', 'New password')}</h1><p class="muted mb-24">${tt('اختار كلمة سر قوية متستخدمهاش في حتة تانية.', 'Choose a strong password you don’t use elsewhere.')}</p>
      <form data-submit="st-forgot-new" novalidate>${passField('p1', tt('كلمة السر الجديدة', 'New password'), { auto: 'new-password', hint: tt('8 حروف على الأقل وفيها رقم', 'At least 8 characters including a number'), err: tt('8 حروف على الأقل وفيها رقم', 'At least 8 characters including a number') })}${passField('p2', tt('تأكيد كلمة السر', 'Confirm password'), { auto: 'new-password', err: tt('كلمتين السر مش متطابقين', 'Passwords don’t match') })}
      <button class="btn btn-brand btn-block st-btn-lg" type="submit">${tt('حفظ كلمة السر', 'Save password')}</button></form>`;
    else if (step === 'done') inner = `<div class="text-center"><div class="st-policy-ic" style="background:var(--success-bg);color:var(--success)">${ic('check-circle')}</div><h1>${tt('تم تغيير كلمة السر', 'Password changed')}</h1><p class="muted mb-24">${tt('سجّل دخول دلوقتي بكلمة السر الجديدة. خرّجنا الحساب من الأجهزة التانية للأمان.', 'Log in now with your new password. We signed you out of other devices for safety.')}</p><a class="btn btn-brand btn-block st-btn-lg" href="#/s/login">${tt('تسجيل الدخول', 'Log in')}</a></div>`;
    else inner = `${steps}<h1>${tt('نسيت كلمة السر؟', 'Forgot your password?')}</h1><p class="muted mb-24">${tt('اكتب رقم موبايلك المسجل وهنبعتلك كود تغيير كلمة السر.', 'Enter your registered mobile and we’ll send you a reset code.')}</p>
      <form data-submit="st-forgot-phone" novalidate><div class="field" data-f="phone"><label>${tt('رقم الموبايل', 'Mobile number')}</label><input class="input" style="direction:ltr;text-align:start" name="phone" inputmode="tel" value="${esc(FORGOT.phone || '')}" placeholder="01xxxxxxxxx"><span class="err">${tt('اكتب رقم موبايل مصري صحيح', 'Enter a valid Egyptian mobile')}</span></div>
      <button class="btn btn-brand btn-block st-btn-lg" type="submit">${tt('ابعت الكود', 'Send code')}</button></form>
      <p class="text-center mt-16"><a href="#/s/login">${tt('رجوع لتسجيل الدخول', 'Back to log in')}</a></p>`;
    return { title: tt('استعادة كلمة السر', 'Reset password'), html: authShell(inner),
      after(root) { if (step === 'otp') { wireOtp(root, 'st-otp-f', () => { const b = document.getElementById('st-otpf-btn'); b && b.click(); }); startResend(45); } } };
  }, { layout: 'bare', noLoading: true });
  App.submit('st-forgot-phone', (d, form) => { if (!phoneOk(d.phone)) return setErr(form, 'phone', 'x'); FORGOT.phone = digits(d.phone); btnBusy(form.querySelector('button'), tt('جاري الإرسال…', 'Sending…')); setTimeout(() => App.go('#/s/forgot?step=otp'), 500); });
  App.submit('st-forgot-otp', () => { const c = otpValue('st-otp-f'); if (c.length < 6 || c === '000000') return otpError('st-otp-f'); clearTimer('resend'); App.go('#/s/forgot?step=new'); });
  App.submit('st-forgot-new', (d, form) => {
    const ok1 = String(d.p1 || '').length >= 8 && /\d/.test(d.p1); const ok2 = d.p1 === d.p2;
    setErr(form, 'p1', ok1 ? '' : 'x'); setErr(form, 'p2', ok1 && !ok2 ? 'x' : '');
    if (ok1 && ok2) App.go('#/s/forgot?step=done');
  });

  // ---- device policy (first login)
  App.route('/s/device-policy', () => {
    ensure();
    const max = App.state.devicePolicy.maxDevices; const s = ME();
    return { title: tt('سياسة الأجهزة', 'Device policy'), html: authShell(`
      <div class="st-policy-ic">${ic('shield-check')}</div>
      <h1 class="text-center">${tt(`حسابك يشتغل على ${max} أجهزة بس`, `Your account works on ${max} devices only`)}</h1>
      <p class="muted text-center mb-24">${tt('قبل ما تبدأ، خد دقيقة تعرف إزاي بنحمي الشرح ومجهود المدرس.', 'Before you start, here’s how we protect the lessons and your teacher’s work.')}</p>
      <ul class="st-points mb-24">
        <li><span>${ic('phone')}</span><div><b>${tt(`حد أقصى ${max} أجهزة`, `Up to ${max} devices`)}</b><div class="small muted">${tt('زي موبايلك واللابتوب. لو عايز تغيّر جهاز، تقدر تخرج من جهاز قديم بكود تأكيد أو تطلب من المدرس.', 'e.g. your phone and laptop. To switch, sign out of an old device with a code, or ask your teacher.')}</div></div></li>
        <li><span>${ic('user')}</span><div><b>${tt('علامة مائية باسمك على الفيديو', 'A watermark with your name on videos')}</b><div class="small muted">${tt(`هيظهر اسمك وجزء من رقمك (${esc(App.phoneMask(s.phone))}) بيتحرك على الشاشة أثناء المشاهدة.`, `Your name and part of your number (${esc(App.phoneMask(s.phone))}) move around the screen while you watch.`)}</div></div></li>
        <li><span>${ic('alert')}</span><div><b>${tt('تنبيه لو فيه دخول غريب', 'Alerts on unusual sign-ins')}</b><div class="small muted">${tt('لو حسابك اتفتح من جهاز أو مكان جديد هنبلغك انت والمدرس.', 'If your account is opened from a new device or place, you and your teacher get notified.')}</div></div></li>
        <li><span>${ic('heart')}</span><div><b>${tt('ليه؟', 'Why?')}</b><div class="small muted">${tt('مشاركة الحساب بتضر المدرس وبتخلي الأسعار تعلى على الكل. الهدف إننا نقلل المشاركة والتسريب — مش نراقبك. ومحدش يقدر يمنع تصوير الشاشة بكاميرا 100%، عشان كده العلامة المائية بتساعد المدرس يعرف مصدر أي تسريب.', 'Account sharing hurts your teacher and raises prices for everyone. The goal is to reduce sharing and leaks — not to watch you. Nothing can 100% stop someone filming a screen, which is why the watermark helps trace leaks.')}</div></div></li>
      </ul>
      <button class="btn btn-brand btn-block st-btn-lg" data-action="st-policy-ok">${tt('فهمت، يلا نبدأ', 'Got it, let’s start')}</button>
      <p class="small muted text-center mt-12">${tt('تقدر تراجع أجهزتك في أي وقت من صفحة «أجهزتي».', 'You can review your devices anytime from “My devices”.')}</p>`) };
  }, { layout: 'bare', noLoading: true });
  App.action('st-policy-ok', () => { App.state.session.devicePolicySeen = true; App.save(); App.go('#/s/dashboard'); });

  // ---- device limit reached
  const DLIM = { sent: false };
  App.route('/s/device-limit', () => {
    ensure();
    const s = ME(); const max = App.state.devicePolicy.maxDevices;
    const req = App.state.stDeviceRequests.find(r => r.studentId === s.id && r.status === 'pending');
    const devs = s.devices.map(d => `<div class="st-device ${d.flagged ? 'flagged' : ''}"><span class="st-dev-ic">${ic(deviceIcon(d.type))}</span><div class="grow"><b>${esc(d.name)}</b><div class="small muted">${esc([d.os, d.browser].filter(Boolean).join(' · '))} · ${esc(L(d.city))}</div><div class="small muted">${tt('آخر استخدام', 'Last active')}: ${App.ago(d.last)}</div></div><button class="btn btn-outline btn-sm" data-action="st-dl-signout" data-id="${d.id}">${ic('logout')}${tt('خروج', 'Sign out')}</button></div>`).join('');
    return { title: tt('الحساب مستخدم على جهاز تاني', 'Account in use elsewhere'), html: authShell(`
      <div class="st-policy-ic" style="background:var(--warning-bg);color:var(--warning)">${ic('laptop')}</div>
      <h1 class="text-center">${tt('حسابك مفتوح على أجهزة تانية', 'Your account is open on other devices')}</h1>
      <p class="muted text-center mb-16">${tt(`حسابك وصل للحد الأقصى (${max} أجهزة). عشان تكمل على الجهاز ده لازم تخرج من جهاز قديم أو تطلب من المدرس تغيير الجهاز.`, `Your account reached the limit (${max} devices). To continue on this device, sign out of an old one or ask your teacher for a device change.`)}</p>
      <div class="mb-16">${devs || miniEmpty('laptop', tt('مفيش أجهزة مسجلة', 'No registered devices'))}</div>
      ${req || DLIM.sent ? UI.alert('success', tt('طلبك اتبعت للمدرس', 'Request sent to your teacher'), `<span class="small">${tt('هيوصلك إشعار ورسالة واتساب أول ما المساعد يوافق (عادةً خلال ساعات).', 'You’ll get a notification and WhatsApp message once approved (usually within hours).')}</span>`)
        : `<button class="btn btn-outline btn-block st-btn-lg" data-action="st-dl-request">${ic('send')}${tt('اطلب تغيير الجهاز من المدرس', 'Request a device change from the teacher')}</button>`}
      <p class="small muted text-center mt-16">${tt('الخروج من جهاز بيحتاج كود تأكيد على موبايلك عشان محدش غيرك يقدر يعمله.', 'Signing out a device needs a code sent to your phone, so only you can do it.')}</p>
      <p class="text-center"><a href="#/s/login">${tt('رجوع لتسجيل الدخول', 'Back to log in')}</a></p>`) };
  }, { layout: 'bare', noLoading: true });
  App.action('st-dl-request', () => {
    const s = ME(); App.state.stDeviceRequests.push({ studentId: s.id, at: stamp(), status: 'pending' }); DLIM.sent = true; App.save();
    UI.toast(tt('اتبعت الطلب للمدرس', 'Request sent to the teacher'), 'success'); App.rerender();
  });
  const otpModal = (title, sub, onOk) => {
    App.action('st-otpm-ok', () => {
      const c = otpValue('st-otp-m'); if (c.length < 6 || c === '000000') return otpError('st-otp-m');
      const btn = document.querySelector('[data-action="st-otpm-ok"]'); btnBusy(btn, tt('جاري التأكيد…', 'Verifying…'));
      setTimeout(() => { clearTimer('resend'); UI.closeModal(); onOk(); }, 550);
    });
    UI.modal({ title, size: 'sm', body: `<p class="muted text-center">${sub}</p>${otpBoxes('st-otp-m')}<p class="text-center mt-16 small" id="st-resend"></p><div class="st-demo-note mt-8">${ic('info')}<span>${tt('أي 6 أرقام تنفع (000000 = كود غلط).', 'Any 6 digits work (000000 = wrong code).')}</span></div>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn btn-primary" data-action="st-otpm-ok">${tt('تأكيد', 'Confirm')}</button>`,
      onOpen: (el) => { wireOtp(el, 'st-otp-m', () => { const b = el.querySelector('[data-action="st-otpm-ok"]'); b && b.click(); }); startResend(45); } });
  };
  App.action('st-dl-signout', (el) => {
    const s = ME(); const d = s.devices.find(x => x.id === el.dataset.id); if (!d) return;
    otpModal(tt('تأكيد الخروج من الجهاز', 'Confirm device sign-out'), tt(`هنخرج حسابك من «${esc(d.name)}». اكتب الكود اللي وصلك على ${esc(App.phoneMask(s.phone))}.`, `We’ll sign your account out of “${esc(d.name)}”. Enter the code sent to ${esc(App.phoneMask(s.phone))}.`), () => {
      s.devices = s.devices.filter(x => x.id !== d.id); App.save();
      UI.toast(tt(`تم الخروج من ${esc(d.name)} — الجهاز ده اتسجل بداله`, `Signed out of ${esc(d.name)} — this device took its place`), 'success');
      App.go('#/s/dashboard');
    });
  });

  // ---- access denied / expired
  App.route('/s/access-denied', (ctx) => {
    ensure();
    const s = ME();
    let cid = ctx.query.course; if (!cid || !DB.course(cid)) { const c = DB.courses('t1').find(c => c.status === 'published' && !hasAccess(s, c.id)); cid = c ? c.id : 'co3'; }
    const c = DB.course(cid); const a = access(s, cid); const d = dueOf(s, cid);
    const msg = {
      pending: [tt('الدفع بتاعك لسه قيد المراجعة', 'Your payment is still under review'), tt('هيتفتحلك الكورس أول ما المدرس أو المساعد يأكد الإيصال — عادةً خلال ساعات.', 'The course unlocks once the teacher or assistant confirms your receipt — usually within hours.'), 'clock', 'warning'],
      refunded: [tt('الكورس ده اتسترد', 'This course was refunded'), tt('الفلوس رجعتلك، فالوصول للمحتوى اتقفل. تقدر تشترك تاني في أي وقت.', 'Your money was returned, so access is closed. You can enroll again anytime.'), 'refresh', 'purple'],
      unpaid: [tt('لازم تدفع الأول', 'Payment required'), tt('انت مسجل في الكورس بس لسه مدفعتش. ادفع أونلاين أو بكود من السنتر.', 'You’re registered but haven’t paid yet. Pay online or with a center code.'), 'wallet', 'danger'],
      expired: [tt('اشتراكك انتهى', 'Your subscription has ended'), tt('جدد الاشتراك عشان تكمل.', 'Renew to continue.'), 'calendar', 'warning'],
    }[a] || [tt('مش مشترك في الكورس ده', 'You’re not enrolled in this course'), tt('اشترك عشان تشوف كل الدروس والامتحانات.', 'Enroll to unlock all lessons and exams.'), 'lock', 'danger'];
    const tone = { warning: 'background:var(--warning-bg);color:var(--warning)', danger: 'background:var(--danger-bg);color:var(--danger)', purple: 'background:#F4EFFF;color:#6D28D9' }[msg[3]];
    const amount = d && d.remaining > 0 && a !== 'refunded' ? d.remaining : c.price;
    const cta = a === 'pending' ? `<a class="btn btn-brand st-btn-lg" href="#/s/payments">${ic('receipt')}${tt('تابع حالة الدفع', 'Track payment status')}</a>` : `<a class="btn btn-brand st-btn-lg" href="#/s/checkout/${cid}">${ic('card')}${a === 'expired' ? tt('جدد الاشتراك', 'Renew') : tt('ادفع واشترك', 'Pay & enroll')} · ${App.money(amount)}</a>`;
    return { title: tt('مفيش وصول', 'No access'), nav: 's-courses', html: page(`<div class="state-page" style="min-height:60vh"><div class="state-box">
      <div class="state-ic" style="${tone}">${ic(msg[2])}</div><h1>${msg[0]}</h1><p>${msg[1]}</p>
      <div class="s-card card-pad mb-16" style="text-align:start"><div class="row"><span class="st-tile p-0"><span class="st-ic">${ic(c.icon || 'book')}</span></span><div class="grow"><b>${esc(L(c.title))}</b><div class="small muted">${UI.saleTypeLabel(c.saleType)} · ${App.money(c.price)}</div></div>${accessBadge(s, cid)}</div></div>
      <div class="col" style="align-items:stretch">${cta}<button class="btn btn-wa st-btn-lg" data-action="st-wa">${ic('whatsapp')}${tt('كلّم المدرس واتساب', 'Message the teacher on WhatsApp')}</button><a class="btn btn-ghost" href="#/s/dashboard">${tt('رجوع للرئيسية', 'Back to home')}</a></div>
    </div></div>`) };
  }, { layout: 'student' });
  App.action('st-wa', () => UI.toast(tt('هيفتح محادثة واتساب مع المساعد على 01000000101 (محاكاة)', 'Opens a WhatsApp chat with the assistant at 01000000101 (simulated)'), 'info'));

  App.route('/s/expired', (ctx) => {
    ensure();
    const cid = DB.course(ctx.query.course || '') ? ctx.query.course : 'co3'; const c = DB.course(cid);
    return { title: tt('الاشتراك انتهى', 'Subscription expired'), nav: 's-courses', html: page(`<div class="state-page" style="min-height:60vh"><div class="state-box">
      <div class="state-ic" style="background:var(--warning-bg);color:var(--warning)">${ic('calendar')}</div>
      <h1>${tt('اشتراكك الشهري انتهى', 'Your monthly subscription has ended')}</h1>
      <p>${tt(`اشتراك «${esc(L(c.title))}» خلص. جدد بـ ${App.money(c.price)} للشهر وكمّل من مكان ما وقفت — تقدمك محفوظ.`, `Your “${esc(L(c.title))}” subscription ended. Renew for ${App.money(c.price)}/month and continue where you left off — your progress is saved.`)}</p>
      <div class="col" style="align-items:stretch"><a class="btn btn-brand st-btn-lg" href="#/s/checkout/${cid}">${ic('refresh')}${tt('جدد الاشتراك', 'Renew subscription')}</a>
      <a class="btn btn-outline st-btn-lg" href="#/s/payments">${ic('ticket')}${tt('عندي كود اشتراك', 'I have a subscription code')}</a>
      <button class="btn btn-ghost" data-action="st-wa">${ic('whatsapp')}${tt('اسأل المدرس', 'Ask the teacher')}</button></div></div></div>`) };
  }, { layout: 'student' });

  // =================================================================
  // DASHBOARD
  // =================================================================
  const upcomingSessions = (s, n = 6) => {
    const gids = studentGroupIds(s);
    return DB.sessions({ from: TODAY() }).filter(x => gids.includes(x.groupId) && x.status !== 'completed' && !(x.date === TODAY() && x.time < '12:00'))
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, n);
  };
  const sessionPlace = (x) => x.place === 'online' ? tt('أونلاين — لايف', 'Online — live') : DB.placeName(x.place) + (x.roomId ? ' · ' + roomName(x.place, x.roomId) : '');
  const examsFor = (s) => App.state.exams.filter(e => e.status !== 'draft' && myCourseIds(s).includes(e.courseId));
  const myResults = (s, eid) => App.state.results.filter(r => r.examId === eid && r.studentId === s.id).sort((a, b) => (b.attempt || 1) - (a.attempt || 1));
  const examOpenNow = (e) => e.status === 'open' && (!e.opens || e.opens.slice(0, 10) <= TODAY()) && (!e.closes || e.closes.slice(0, 10) >= TODAY());
  const subOf = (s, aid) => App.state.submissions.find(x => x.studentId === s.id && x.assignmentId === aid);

  const dueAlerts = (s) => DB.dues(s.id).map(d => {
    const t = esc(L(d.course.title));
    if (d.status === 'pending') return UI.alert('warning', tt('إيصال الدفع قيد المراجعة', 'Payment receipt under review'), `<span class="small">${tt(`إيصالك بـ ${App.money(d.pending)} لكورس «${t}» بيتراجع دلوقتي. الكورس هيتفتح أول ما يتأكد — عادةً خلال ساعات.`, `Your ${App.money(d.pending)} receipt for “${t}” is being reviewed. The course unlocks once confirmed — usually within hours.`)}</span>`, `<a class="btn btn-sm btn-outline" href="#/s/payments">${tt('التفاصيل', 'Details')}</a>`);
    if (d.status === 'partial') return UI.alert('info', tt(`باقي عليك ${App.money(d.remaining)}`, `${App.money(d.remaining)} remaining`), `<span class="small">${tt(`دفعت ${App.money(d.paid)} من ${App.money(d.required)} في «${t}».`, `You paid ${App.money(d.paid)} of ${App.money(d.required)} for “${t}”.`)}</span>`, `<a class="btn btn-sm btn-brand" href="#/s/checkout/${d.courseId}">${tt('ادفع الباقي', 'Pay the rest')}</a>`);
    if (d.status === 'refunded') return UI.alert('neutral', tt('تم استرداد مبلغ الكورس', 'Course refunded'), `<span class="small">${tt(`استرجعت ${App.money(d.refunded)} لكورس «${t}» — الوصول للمحتوى اتقفل.`, `${App.money(d.refunded)} for “${t}” was refunded — content access is closed.`)}</span>`, `<a class="btn btn-sm btn-outline" href="#/s/payments">${tt('المدفوعات', 'Payments')}</a>`);
    if (d.status === 'unpaid') return UI.alert('danger', tt('عليك مستحقات', 'Payment due'), `<span class="small">${tt(`كورس «${t}» محتاج ${App.money(d.remaining)} عشان يتفتح.`, `“${t}” needs ${App.money(d.remaining)} to unlock.`)}</span>`, `<a class="btn btn-sm btn-brand" href="#/s/checkout/${d.courseId}">${tt('ادفع دلوقتي', 'Pay now')}</a>`);
    return '';
  }).filter(Boolean);

  const courseCard = (s, c) => {
    const e = enr(s, c.id); const prog = e ? e.progress : 0; const a = access(s, c.id);
    const href = hasAccess(s, c.id) || a === 'none' ? `#/s/learn/${c.id}/${(e && e.lastLesson) || DB.lessons(c.id)[0].id}` : `#/s/access-denied?course=${c.id}`;
    return `<a class="s-card st-course" href="${href}">${UI.courseCover(c)}<div class="st-cbody"><div class="row between wrap gap-6">${accessBadge(s, c.id)}<span class="small muted">${DB.lessons(c.id).length} ${tt('درس', 'lessons')}</span></div>
      ${UI.progressLine(prog)}<span class="small muted">${e ? tt(`${e.done.length} من ${DB.lessons(c.id).length} مكتمل`, `${e.done.length} of ${DB.lessons(c.id).length} done`) : ''}</span></div></a>`;
  };
  const availableCourses = (s) => DB.courses('t1').filter(c => c.status === 'published' && !c.hidden && !myCourseIds(s).includes(c.id));
  const buyCard = (c) => `<a class="s-card st-course" href="#/site/ahmed/course/${c.id}">${UI.courseCover(c)}<div class="st-cbody"><span class="small muted">${esc(L(c.grade))} · ${UI.saleTypeLabel(c.saleType)}</span><div class="row between"><b class="num">${App.money(c.price)}${c.saleType === 'monthly' ? `<small class="muted"> /${tt('شهر', 'mo')}</small>` : ''}</b><span class="btn btn-brand-soft btn-sm">${tt('التفاصيل', 'Details')}</span></div>${c.saleType === 'perLecture' ? `<span class="small muted">${tt(`أو المحاضرة بـ ${App.money(c.lecturePrice)}`, `or ${App.money(c.lecturePrice)} per lecture`)}</span>` : ''}</div></a>`;

  App.route('/s/dashboard', () => {
    ensure();
    const s = ME();
    const acc = s.enrollments.filter(e => hasAccess(s, e.courseId));
    const cont = acc.find(e => e.progress < 100) || acc[0];
    let contHtml;
    if (cont) {
      const c = DB.course(cont.courseId); const l = DB.lesson(c.id, cont.lastLesson) || DB.lessons(c.id)[0];
      contHtml = `<a class="st-cont" href="#/s/learn/${c.id}/${l.id}"><span class="st-play">${ic('play')}</span><div class="grow"><small style="opacity:.8">${tt('كمّل من مكان ما وقفت', 'Continue where you left off')} · ${esc(L(c.title))}</small><b style="display:block">${esc(L(l.title))}</b>${UI.progress(cont.progress)}</div><span class="st-flip">${ic('chevron-left')}</span></a>`;
    } else {
      contHtml = `<a class="st-cont" href="#/s/courses"><span class="st-play">${ic('book')}</span><div class="grow"><b style="display:block">${tt('مفيش كورس مفعّل دلوقتي', 'No active course right now')}</b><small style="opacity:.85">${tt('اشترك في كورس أو تابع حالة الدفع عشان تبدأ.', 'Enroll in a course or check your payment to get started.')}</small></div><span class="st-flip">${ic('chevron-left')}</span></a>`;
    }
    const alerts = dueAlerts(s);
    const fl = flagged(s);
    if (fl) alerts.unshift(UI.alert('warning', tt('دخول غير معتاد على حسابك', 'Unusual sign-in on your account'), `<span class="small">${tt(`اتفتح حسابك من ${esc(fl.name)} في ${esc(L(fl.city))} ${App.ago(fl.last)}. لو مش انت، اخرج من الأجهزة التانية.`, `Your account was opened on ${esc(fl.name)} in ${esc(L(fl.city))} ${App.ago(fl.last)}. If it wasn’t you, sign out other devices.`)}</span>`, `<a class="btn btn-sm btn-outline" href="#/s/devices">${tt('أجهزتي', 'My devices')}</a>`));
    // next session
    const next = upcomingSessions(s, 3).find(x => x.status !== 'cancelled');
    const nextHtml = next ? (() => { const g = DB.group(next.groupId); return `<a class="s-card st-tile" href="#/s/schedule"><span class="st-date"><small>${App.weekday(next.date)}</small><b>${next.date.slice(8)}</b></span><div class="grow"><b>${whenLabel(next.date)} · ${App.time(next.time)}</b><small style="display:block">${esc(L(g.name))}</small><div class="row gap-6 mt-4 wrap">${UI.placeChip(next.place)}${next.roomId ? `<span class="tag">${ic('door').replace('<svg', '<svg style="width:12px;height:12px;vertical-align:-2px"')} ${esc(roomName(next.place, next.roomId))}</span>` : ''}</div></div>${next.date === TODAY() ? UI.badge('upcoming', tt('النهارده', 'Today')) : ''}</a>`; })()
      : `<div class="s-card">${miniEmpty('calendar', tt('مفيش حصص جاية في جدولك', 'No upcoming classes on your schedule'), `<a class="btn btn-sm btn-brand-soft" href="#/site/ahmed">${tt('شوف مجموعات المدرس', 'See the teacher’s groups')}</a>`)}</div>`;
    // exams + assignments
    const reqExams = examsFor(s).filter(e => hasAccess(s, e.courseId) && ((examOpenNow(e) && myResults(s, e.id).length < e.attempts && !myResults(s, e.id).length) || e.status === 'scheduled'));
    const reqAs = App.state.assignments.filter(a => hasAccess(s, a.courseId) && !subOf(s, a.id) && a.due.slice(0, 10) >= TODAY());
    const tasks = reqExams.map(e => `<li><a class="st-li-link" href="#/s/exam/${e.id}"><span class="st-tile p-0"><span class="st-ic ${e.status === 'open' ? 'ok' : ''}">${ic('clipboard')}</span></span><div class="grow"><b>${esc(L(e.title))}</b><div class="small muted">${e.status === 'open' ? tt(`متاح لحد ${App.dateShort(e.closes)}`, `Open until ${App.dateShort(e.closes)}`) : tt(`يفتح ${App.dateShort(e.opens)}`, `Opens ${App.dateShort(e.opens)}`)} · ${e.duration} ${tt('دقيقة', 'min')}</div></div>${e.status === 'open' ? UI.badge('open', tt('ابدأ', 'Start')) : UI.badge('scheduled')}</a></li>`)
      .concat(reqAs.map(a => { const left = daysBetween(TODAY(), a.due); return `<li><a class="st-li-link" href="#/s/assignment/${a.id}"><span class="st-tile p-0"><span class="st-ic purple">${ic('edit')}</span></span><div class="grow"><b>${esc(L(a.title))}</b><div class="small muted">${tt('التسليم', 'Due')} ${App.datetime(a.due)}</div></div>${UI.badge(left <= 3 ? 'late' : 'upcoming', left === 0 ? tt('النهارده', 'Today') : tt(`باقي ${left} يوم`, `${left}d left`))}</a></li>`; }));
    const notifs = myNotifs(s).slice(0, 4);
    const mine = myCourseIds(s).map(id => DB.course(id)).filter(Boolean);
    const avail = availableCourses(s);
    const att = DB.attendanceRate(s.id);
    const due = DB.totalDue(s.id);
    return { title: tt('الرئيسية', 'Home'), html: page(`
      <div class="st-hello"><h1>${tt(`أهلًا يا ${esc(firstName(s))} 👋`, `Hi ${esc(firstName(s))} 👋`)}</h1><p>${esc(L(s.grade))} · ${App.weekday(TODAY(), true)} ${App.date(TODAY())}</p>${contHtml}</div>
      ${alerts.length ? `<div class="col mt-16">${alerts.join('')}</div>` : ''}
      <div class="st-kpis mt-16">
        <a class="s-card st-kpi" href="#/s/courses" style="text-decoration:none;color:inherit"><small>${tt('كورساتي', 'My courses')}</small><b>${mine.length}</b></a>
        <a class="s-card st-kpi" href="#/s/schedule" style="text-decoration:none;color:inherit"><small>${tt('نسبة الحضور', 'Attendance')}</small><b>${att == null ? '—' : att + '%'}</b></a>
        <a class="s-card st-kpi" href="#/s/exams?tab=finished" style="text-decoration:none;color:inherit"><small>${tt('امتحانات خلصتها', 'Exams done')}</small><b>${DB.studentResults(s.id).length}</b></a>
        <a class="s-card st-kpi" href="#/s/payments" style="text-decoration:none;color:inherit"><small>${tt('عليك', 'You owe')}</small><b style="${due ? 'color:var(--danger)' : ''}">${App.money(due)}</b></a>
      </div>
      <div class="grid-2 mt-8" style="align-items:start">
        <div>${sec('calendar', tt('الحصة الجاية', 'Next class'), `<a href="#/s/schedule">${tt('الجدول', 'Schedule')}</a>`)}${nextHtml}
          ${sec('target', tt('مطلوب منك', 'To do'), `<a href="#/s/exams">${tt('كل الامتحانات', 'All exams')}</a>`)}<div class="s-card">${tasks.length ? `<ul class="st-list">${tasks.join('')}</ul>` : miniEmpty('check-circle', tt('مفيش امتحانات أو واجبات مطلوبة دلوقتي 🎉', 'No exams or assignments due right now 🎉'))}</div></div>
        <div>${sec('bell', tt('آخر الإشعارات', 'Latest notifications'), `<a href="#/s/notifications">${tt('الكل', 'All')}</a>`)}<div class="s-card">${notifs.length ? `<ul class="st-list">${notifs.map(n => notifLi(n)).join('')}</ul>` : miniEmpty('bell', tt('مفيش إشعارات', 'No notifications'))}</div></div>
      </div>
      ${sec('book', tt('كورساتي', 'My courses'), `<a href="#/s/courses">${tt('الكل', 'All')}</a>`)}
      ${mine.length ? `<div class="st-hscroll">${mine.map(c => courseCard(s, c)).join('')}</div>` : `<div class="s-card">${UI.empty({ icon: 'book', title: tt('لسه مشتركتش في كورسات', 'No courses yet'), text: tt('اختار كورس من تحت وابدأ.', 'Pick a course below to get started.') })}</div>`}
      ${avail.length ? `${sec('sparkles', tt('كورسات متاحة للاشتراك', 'Available courses'), `<a href="#/site/ahmed">${tt('موقع المدرس', 'Teacher site')}</a>`)}<div class="st-hscroll">${avail.map(buyCard).join('')}</div>` : ''}
    `) };
  }, { layout: 'student', nav: 's-dashboard' });

  const notifLi = (n) => `<li style="${n.read ? '' : 'background:color-mix(in srgb,var(--brand) 4%,transparent)'}"><a class="st-li-link" href="${n.link}" data-action="st-notif-open" data-id="${n.id}" data-href="${n.link}"><span class="st-tile p-0"><span class="st-ic">${ic(n.icon || 'bell')}</span></span><div class="grow"><span style="${n.read ? 'color:var(--s-muted)' : 'font-weight:600'}">${esc(L(n.text))}</span><small class="muted" style="display:block">${App.ago(n.at)}</small></div>${n.read ? '' : '<span class="st-dot"></span>'}</a></li>`;
  App.action('st-notif-open', (el) => { const n = (App.state.studentNotifs || []).find(x => x.id === el.dataset.id); if (n) { n.read = true; App.save(); } App.go(el.dataset.href); });
  App.action('st-notif-readall', () => { myNotifs(ME()).forEach(n => n.read = true); App.save(); UI.toast(tt('كل الإشعارات اتعلمت كمقروءة', 'All marked as read'), 'success'); App.rerender(); });

  App.route('/s/notifications', () => {
    ensure();
    const list = myNotifs(ME()); const unread = list.filter(n => !n.read).length;
    return { title: tt('الإشعارات', 'Notifications'), html: page(`${back('#/s/dashboard', tt('الرئيسية', 'Home'))}${head(tt('الإشعارات', 'Notifications'), unread ? tt(`${unread} غير مقروءة`, `${unread} unread`) : tt('كله مقروء', 'All caught up'), unread ? `<button class="btn btn-outline btn-sm" data-action="st-notif-readall">${ic('check')}${tt('تحديد الكل كمقروء', 'Mark all read')}</button>` : '')}
      <div class="s-card">${list.length ? `<ul class="st-list">${list.map(notifLi).join('')}</ul>` : UI.empty({ icon: 'bell', title: tt('مفيش إشعارات', 'No notifications'), text: tt('هنبلغك هنا بالحصص والامتحانات والمدفوعات.', 'Classes, exams and payments updates will show up here.') })}</div>
      <p class="small muted mt-16 text-center">${ic('whatsapp').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px"')} ${tt('الإشعارات المهمة بتوصل كمان لولي الأمر على واتساب.', 'Important notifications are also sent to your parent on WhatsApp.')}</p>`) };
  }, { layout: 'student' });

  // =================================================================
  // COURSES
  // =================================================================
  App.route('/s/courses', () => {
    ensure();
    const s = ME(); const mine = myCourseIds(s).map(id => DB.course(id)).filter(Boolean); const avail = availableCourses(s);
    const row = (c) => {
      const e = enr(s, c.id); const a = access(s, c.id); const n = DB.lessons(c.id).length;
      const go = hasAccess(s, c.id) || a === 'none' ? `<a class="btn btn-brand btn-sm" href="#/s/learn/${c.id}/${(e && e.lastLesson) || DB.lessons(c.id)[0].id}">${ic('play')}${e && e.progress ? tt('كمّل', 'Continue') : tt('ابدأ', 'Start')}</a>`
        : a === 'pending' ? `<a class="btn btn-outline btn-sm" href="#/s/payments">${ic('clock')}${tt('حالة الدفع', 'Payment status')}</a>`
        : `<a class="btn btn-brand btn-sm" href="#/s/checkout/${c.id}">${ic('card')}${a === 'refunded' ? tt('اشترك تاني', 'Re-enroll') : tt('ادفع', 'Pay')}</a>`;
      const extra = a === 'none' ? tt(`${App.state.transactions.filter(t => t.studentId === s.id && t.courseId === c.id && t.lessonId && t.status === 'paid').length} محاضرة مشتراة`, `${App.state.transactions.filter(t => t.studentId === s.id && t.courseId === c.id && t.lessonId && t.status === 'paid').length} lecture(s) bought`) : '';
      return `<div class="s-card" style="overflow:hidden"><div class="row top" style="padding:14px;gap:14px;flex-wrap:wrap"><div style="width:150px;flex:none">${UI.courseCover(c)}</div>
        <div class="grow col gap-6" style="min-width:200px"><div class="row between wrap"><b style="font-size:16px">${esc(L(c.title))}</b>${accessBadge(s, c.id)}</div>
        <span class="small muted">${esc(L(c.grade))} · ${UI.saleTypeLabel(c.saleType)} · ${n} ${tt('درس', 'lessons')}${e && e.expires ? ' · ' + tt('متاح لحد', 'Access until') + ' ' + App.dateShort(e.expires) : ''}${extra ? ' · ' + extra : ''}</span>
        ${UI.progressLine(e ? e.progress : 0)}<div class="row wrap">${go}${hasAccess(s, c.id) ? `<a class="btn btn-ghost btn-sm" href="#/s/exams">${ic('clipboard')}${tt('الامتحانات', 'Exams')}</a>` : ''}</div></div></div></div>`;
    };
    return { title: tt('كورساتي', 'My courses'), html: page(`${head(tt('كورساتي', 'My courses'), tt('كل الكورسات اللي انت مشترك فيها وحالتها.', 'All your courses and their status.'))}
      ${mine.length ? `<div class="col gap-16">${mine.map(row).join('')}</div>` : `<div class="s-card">${UI.empty({ icon: 'book', title: tt('مفيش كورسات لسه', 'No courses yet'), text: tt('اشترك في كورس من القائمة تحت.', 'Enroll in a course from the list below.'), action: `<a class="btn btn-brand" href="#/site/ahmed">${tt('تصفح الكورسات', 'Browse courses')}</a>` })}</div>`}
      ${avail.length ? `${sec('sparkles', tt('متاح للاشتراك', 'Available to enroll'))}<div class="grid-auto">${avail.map(buyCard).join('')}</div>` : ''}
      <div class="s-card card-pad mt-24 row wrap between"><div class="row"><span class="st-tile p-0"><span class="st-ic">${ic('ticket')}</span></span><div><b>${tt('معاك كود من السنتر أو المكتبة؟', 'Got a code from the center or a bookshop?')}</b><div class="small muted">${tt('فعّله من صفحة المدفوعات والكورس هيتفتح فورًا.', 'Redeem it on the Payments page to unlock instantly.')}</div></div></div><a class="btn btn-brand-soft" href="#/s/payments?focus=redeem">${tt('فعّل كود', 'Redeem a code')}</a></div>`) };
  }, { layout: 'student', nav: 's-courses' });

  // =================================================================
  // LEARN — course player
  // =================================================================
  let PL = null;
  const plFor = (s, cid, lid) => {
    const key = s.id + '/' + cid + '/' + lid;
    if (!PL || PL.key !== key) PL = { key, t: 0, playing: false, started: false, loading: false, error: false, ended: false, speed: 1, quality: 'auto', muted: false, menu: null, unusual: !!flagged(s), unusualHidden: false, wm: { top: 14, left: 8 }, page: 1, zoom: 1 };
    return PL;
  };
  const EQ = {
    l1: '$\\lim_{x\\to2} (x^2+1) = 5$', l2: '$\\frac{d}{dx}(x^n) = n x^{n-1}$', l3: '$\\frac{d}{dx}\\sin x = \\cos x$',
    l6: '$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + c$', l7: '$\\int 2x(x^2+1)^3\\,dx$', l11: '$A, B, C \\to$ plane $ABC$', l12: '$\\theta = 60°$',
    l20: '$\\lim_{x\\to0} \\frac{\\sin x}{x} = 1$', l21: '$x^2+y^2=25 \\to y\' = -\\frac{x}{y}$', l22: '$\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$', l23: '$f\'(x)=0$', l24: '$y = x^3 - 3x$',
    l30: '$x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$', l31: '$\\sin^2\\theta + \\cos^2\\theta = 1$', l40: '$V = \\frac{1}{3} A h$',
  };
  const lessonDesc = (c, l) => {
    const ti = esc(L(l.title));
    return {
      video: tt(`في الدرس ده هنشرح «${ti}» خطوة بخطوة، مع أمثلة محلولة من امتحانات السنين اللي فاتت. بعد المشاهدة حل تمارين الملزمة واكتب أي سؤال للمساعد.`, `This lesson explains “${ti}” step by step, with worked examples from past exams. After watching, solve the booklet exercises and send any question to the assistant.`),
      pdf: tt(`ملزمة «${ti}» فيها الشرح المختصر والقوانين وتمارين متدرجة. افتحها من هنا واقرأها جوه المنصة.`, `The “${ti}” booklet has a short summary, the key rules and graded exercises. Read it right here in the app.`),
      live: tt('حصة تفاعلية على الهواء مع المدرس. حضّر أسئلتك، والتسجيل هيكون متاح بعد الحصة.', 'An interactive live class with the teacher. Bring your questions — the recording is available afterwards.'),
      quiz: tt('امتحان على اللي اتشرح. نتيجته بتظهر في صفحة الامتحانات وبتوصل لولي الأمر.', 'An exam on what was covered. Your result appears on the Exams page and is shared with your parent.'),
      assignment: tt('واجب لازم يتسلم قبل الميعاد. صوّر الحل بوضوح أو اكتب الإجابة.', 'An assignment to hand in before the deadline. Upload a clear photo or type your answer.'),
    }[l.type] || '';
  };

  const lockBlock = (s, c, l, dark) => {
    const a = access(s, c.id); const d = dueOf(s, c.id); const price = lessonPrice(c, l);
    const btnCls = dark ? 'btn btn-brand' : 'btn btn-brand';
    let title, text, btns;
    if (a === 'pending') { title = tt('الدفع بتاعك قيد المراجعة', 'Your payment is under review'); text = tt('الدرس هيتفتح أول ما الإيصال يتأكد — عادةً خلال ساعات.', 'This lesson unlocks once your receipt is confirmed — usually within hours.'); btns = `<a class="${btnCls}" href="#/s/payments">${ic('receipt')}${tt('حالة الدفع', 'Payment status')}</a>`; }
    else if (c.saleType === 'perLecture') {
      title = tt('المحاضرة دي مقفولة', 'This lecture is locked');
      text = tt(`اشتري المحاضرة دي لوحدها بـ ${App.money(price)} (أو من محفظتك — رصيدك ${App.money(s.wallet)})، أو المراجعة كاملة بـ ${App.money(c.price)}.`, `Buy this lecture alone for ${App.money(price)} (or from your wallet — balance ${App.money(s.wallet)}), or the full revision for ${App.money(c.price)}.`);
      btns = `<a class="${btnCls}" href="#/s/checkout/${c.id}?lesson=${l.id}">${ic('unlock')}${tt(`اشتري المحاضرة · ${App.money(price)}`, `Buy lecture · ${App.money(price)}`)}</a>${s.wallet >= price ? `<a class="btn btn-outline" ${dark ? 'style="color:#fff;border-color:rgba(255,255,255,.35);background:transparent"' : ''} href="#/s/checkout/${c.id}?lesson=${l.id}&method=wallet">${ic('wallet')}${tt('ادفع من المحفظة', 'Pay from wallet')}</a>` : ''}<a class="btn btn-ghost" ${dark ? 'style="color:#C7CEE0"' : ''} href="#/s/checkout/${c.id}">${tt(`المراجعة كاملة · ${App.money(c.price)}`, `Full pack · ${App.money(c.price)}`)}</a>`;
    }
    else if (a === 'refunded') { title = tt('الكورس اتسترد', 'Course refunded'); text = tt('الوصول اتقفل بعد الاسترداد. تقدر تشترك تاني.', 'Access closed after the refund. You can enroll again.'); btns = `<a class="${btnCls}" href="#/s/checkout/${c.id}">${ic('card')}${tt('اشترك تاني', 'Enroll again')} · ${App.money(c.price)}</a>`; }
    else if (a === 'expired') { title = tt('اشتراكك انتهى', 'Subscription ended'); text = tt('جدد الاشتراك وكمّل من مكان ما وقفت.', 'Renew to continue where you left off.'); btns = `<a class="${btnCls}" href="#/s/checkout/${c.id}">${ic('refresh')}${tt('جدد', 'Renew')} · ${App.money(c.price)}</a>`; }
    else if (a === 'unpaid') { title = tt('لازم تدفع الأول', 'Payment required'); text = tt('انت مسجل في الكورس بس لسه مدفعتش.', 'You’re registered but haven’t paid yet.'); btns = `<a class="${btnCls}" href="#/s/checkout/${c.id}">${ic('card')}${tt('ادفع', 'Pay')} · ${App.money(d ? d.remaining : c.price)}</a>`; }
    else { title = tt('الدرس ده للمشتركين بس', 'This lesson is for enrolled students'); text = tt('اشترك في الكورس عشان تفتح كل الدروس. أول درس مجاني تقدر تجربه.', 'Enroll to unlock every lesson. The first lesson is free to try.'); btns = `<a class="${btnCls}" href="#/s/checkout/${c.id}">${ic('card')}${tt('اشترك', 'Enroll')} · ${App.money(c.price)}</a><a class="btn btn-ghost" ${dark ? 'style="color:#C7CEE0"' : ''} href="#/site/ahmed/course/${c.id}">${tt('تفاصيل الكورس', 'Course details')}</a>`; }
    return `<div style="max-width:440px">${dark ? `<div style="width:56px;height:56px;border-radius:16px;background:rgba(255,255,255,.12);display:grid;place-items:center;margin:0 auto 12px">${ic('lock')}</div>` : `<div class="st-policy-ic" style="width:64px;height:64px">${ic('lock')}</div>`}<h3>${title}</h3><p class="${dark ? '' : 'muted'}">${text}</p><div class="row wrap" style="justify-content:center">${btns}<button class="btn btn-ghost" ${dark ? 'style="color:#C7CEE0"' : ''} data-action="st-wa">${ic('whatsapp')}${tt('كلّم المدرس', 'Contact teacher')}</button></div></div>`;
  };

  const qLabel = (q) => q === 'auto' ? tt('تلقائي', 'Auto') : q;
  const playerHtml = (s, c, l, open, modTitle) => {
    const p = PL; const dur = durSec(l.dur) || 1500; const pct = Math.min(100, p.t / dur * 100);
    const menu = p.menu === 'speed' ? `<div class="st-menu"><b>${tt('السرعة', 'Speed')}</b>${[1, 1.25, 1.5, 2].map(v => `<button class="${p.speed === v ? 'on' : ''}" data-action="st-pl-set" data-m="speed" data-v="${v}">${v}x${p.speed === v ? ic('check').replace('<svg', '<svg style="width:14px;height:14px"') : ''}</button>`).join('')}</div>`
      : p.menu === 'quality' ? `<div class="st-menu"><b>${tt('الجودة', 'Quality')}</b>${['auto', '1080p', '720p', '480p', '360p'].map(v => `<button class="${p.quality === v ? 'on' : ''}" data-action="st-pl-set" data-m="quality" data-v="${v}">${qLabel(v)}${p.quality === v ? ic('check').replace('<svg', '<svg style="width:14px;height:14px"') : ''}</button>`).join('')}</div>` : '';
    return `<div class="player" id="st-player">
      <div class="pl-stage"><div class="pl-board st-board"><div class="st-board-k">${esc(L(T1().short))} · ${esc(L(modTitle))}</div><div class="st-board-t">${esc(L(l.title))}</div><div>${UI.math(EQ[l.id] || '$f\'(x) = \\lim_{h\\to0} \\frac{f(x+h)-f(x)}{h}$')}</div></div>
        ${open && !p.started && !p.loading && !p.error ? `<button class="pl-big" data-action="st-pl-toggle" aria-label="play">${ic('play')}</button>` : ''}</div>
      ${open && p.started && !p.playing && !p.loading && !p.ended && !p.error ? `<span class="st-pl-paused">${tt('متوقف مؤقتًا', 'Paused')}</span>` : ''}
      <div class="pl-watermark" id="st-wm" style="top:${p.wm.top}%;left:${p.wm.left}%">${esc(L(s.name))}<small>${esc(App.phoneMask(s.phone))} · ${esc(s.card)}</small></div>
      ${p.loading ? `<div class="st-pl-load"><span class="spinner"></span></div>` : ''}
      ${open && p.ended && !p.error ? `<div class="pl-overlay"><div><div style="width:56px;height:56px;border-radius:50%;background:var(--success);display:grid;place-items:center;margin:0 auto 12px">${ic('check')}</div><h3>${tt('خلصت الدرس 👏', 'Lesson finished 👏')}</h3><p>${tt('علّمه كمكتمل وكمّل على اللي بعده.', 'Mark it complete and move on to the next one.')}</p><div class="row wrap" style="justify-content:center"><button class="btn btn-brand" data-action="st-mark" data-c="${c.id}" data-l="${l.id}" data-next="1">${ic('check-circle')}${tt('مكتمل — الدرس التالي', 'Complete — next lesson')}</button><button class="btn btn-ghost" style="color:#C7CEE0" data-action="st-pl-replay">${ic('refresh')}${tt('إعادة', 'Replay')}</button></div></div></div>` : ''}
      ${p.error ? `<div class="pl-overlay"><div><div style="width:56px;height:56px;border-radius:16px;background:rgba(239,68,68,.18);color:#FCA5A5;display:grid;place-items:center;margin:0 auto 12px">${ic('wifi-off')}</div><h3>${tt('الفيديو مش راضي يشتغل', 'The video couldn’t load')}</h3><p>${tt('اتأكد من النت وجرّب تاني. لو المشكلة مستمرة جرّب جودة أقل.', 'Check your connection and try again. If it persists, try a lower quality.')}</p><div class="row wrap" style="justify-content:center"><button class="btn btn-brand" data-action="st-pl-retry">${ic('refresh')}${tt('حاول تاني', 'Try again')}</button><button class="btn btn-ghost" style="color:#C7CEE0" data-action="st-pl-set" data-m="quality" data-v="360p">${tt('جودة 360p', 'Use 360p')}</button></div></div></div>` : ''}
      ${!open ? `<div class="pl-overlay">${lockBlock(s, c, l, true)}</div>` : ''}
      ${open && !p.error ? `<div class="pl-controls" style="direction:ltr">
        <div class="pl-track" data-action="st-pl-seek" id="st-track" title="${tt('اضغط للتقديم', 'Click to seek')}"><span id="st-fill" style="width:${pct}%"></span></div>
        <div class="pl-row">
          <button class="pl-btn" data-action="st-pl-toggle" aria-label="play/pause">${ic(p.playing ? 'pause' : 'play')}</button>
          <button class="pl-btn pl-skip" data-action="st-pl-skip" data-d="-10" aria-label="-10s">${ic('skip-back')}</button>
          <button class="pl-btn pl-skip" data-action="st-pl-skip" data-d="10" aria-label="+10s">${ic('skip-fwd')}</button>
          <button class="pl-btn" data-action="st-pl-mute" aria-label="volume" style="${p.muted ? 'opacity:.45' : ''}">${ic('volume')}</button>
          <span class="pl-time"><span id="st-cur">${mmss(p.t)}</span> / ${esc(l.dur || '—')}</span>
          <span class="pl-spacer"></span>
          <button class="pl-txt" data-action="st-pl-menu" data-m="speed">${p.speed}x</button>
          <button class="pl-txt" data-action="st-pl-menu" data-m="quality">${qLabel(p.quality)}</button>
          <button class="pl-btn" data-action="st-pl-fs" aria-label="fullscreen">${ic('maximize')}</button>
        </div></div>` : ''}
      ${menu}
    </div>`;
  };

  const pdfHtml = (s, c, l) => {
    const pages = Math.max(6, Math.round(parseFloat(l.size || '2') * 4)); const p = PL; p.page = Math.min(Math.max(1, p.page), pages);
    return `<div class="st-pdf">
      <div class="st-pdf-bar"><button class="btn btn-sm" data-action="st-pdf-page" data-d="-1" ${p.page <= 1 ? 'disabled' : ''}><span class="st-flip">${ic('chevron-right')}</span></button><span class="num">${tt('صفحة', 'Page')} ${p.page} / ${pages}</span><button class="btn btn-sm" data-action="st-pdf-page" data-d="1" ${p.page >= pages ? 'disabled' : ''}><span class="st-flip">${ic('chevron-left')}</span></button>
        <span style="opacity:.4">|</span><button class="btn btn-sm" data-action="st-pdf-zoom" data-d="-0.1">−</button><span class="num">${Math.round(p.zoom * 100)}%</span><button class="btn btn-sm" data-action="st-pdf-zoom" data-d="0.1">+</button></div>
      <div class="st-pdf-page" style="transform:scale(${p.zoom})">
        <div class="row between small" style="color:#64748B"><span>${esc(L(T1().platform))}</span><span>${p.page}</span></div>
        <h3 style="color:#0F172A;margin:14px 0 6px">${esc(L(l.title))} — ${tt('صفحة', 'page')} ${p.page}</h3>
        <div class="ln" style="width:92%"></div><div class="ln" style="width:80%"></div><div class="ln" style="width:86%"></div>
        <div style="margin:16px 0;font-size:18px;text-align:center">${UI.math(Object.values(EQ)[p.page % Object.values(EQ).length])}</div>
        <div class="ln" style="width:70%"></div><div class="ln" style="width:94%"></div><div class="ln" style="width:60%"></div>
        <div style="margin:16px 0;font-size:16px">${tt('تمرين', 'Exercise')} ${p.page}: ${UI.math('$y = x^2 + ' + p.page + 'x$')}</div>
        <div class="ln" style="width:88%"></div><div class="ln" style="width:75%"></div>
        <div class="st-pdf-wm">${esc(L(s.name))} · ${esc(App.phoneMask(s.phone))}</div>
      </div>
      <div class="small" style="color:#E2E8F0;display:flex;gap:6px;align-items:center">${ic('lock').replace('<svg', '<svg style="width:14px;height:14px"')}${tt('عرض فقط داخل المنصة — التحميل مقفول من المدرس، والصفحات عليها اسمك.', 'View-only in the app — downloading is disabled by the teacher and pages carry your name.')}</div>
    </div>`;
  };
  const liveHtml = (l) => {
    const target = new Date(l.date); const now = new Date(NOW()); let ms = target - now;
    const started = ms <= 15 * 60000; const past = ms < -2 * 3600000; ms = Math.max(0, ms);
    const d = Math.floor(ms / 86400000), h = Math.floor(ms % 86400000 / 3600000), m = Math.floor(ms % 3600000 / 60000);
    return `<div class="st-live"><span class="badge b-danger no-dot" style="background:rgba(239,68,68,.18);color:#FCA5A5;border:0">${ic('radio')} ${tt('حصة لايف', 'Live session')}</span>
      <h3 class="mt-12" style="font-size:20px">${esc(L(l.title))}</h3><p style="color:#CBD5E1" class="mb-0">${App.weekday(l.date.slice(0, 10), true)} ${App.date(l.date.slice(0, 10))} · ${App.time(l.date)}</p>
      ${past ? `<p class="mt-16" style="color:#CBD5E1">${tt('الحصة خلصت — التسجيل متاح قريب.', 'Session ended — the recording will be available soon.')}</p>` : `<div class="st-count"><div><b>${d}</b><small>${tt('يوم', 'days')}</small></div><div><b>${h}</b><small>${tt('ساعة', 'hours')}</small></div><div><b>${m}</b><small>${tt('دقيقة', 'min')}</small></div></div>`}
      <div class="row wrap" style="justify-content:center"><button class="btn btn-brand" ${started && !past ? '' : 'disabled'} data-action="toast" data-msg="${tt('هيفتح غرفة الحصة اللايف (محاكاة)', 'Opens the live room (simulated)')}">${ic('video')}${tt('ادخل الحصة', 'Join session')}</button>
        <button class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,.3);background:transparent" data-action="toast" data-type="success" data-msg="${tt('هنفكرك قبل الحصة بساعة على واتساب وبإشعار', 'We’ll remind you 1 hour before via WhatsApp and a notification')}">${ic('bell')}${tt('فكّرني', 'Remind me')}</button></div>
      ${started || past ? '' : `<p class="small mt-12 mb-0" style="color:#94A3B8">${tt('زرار الدخول بيتفعّل قبل الحصة بـ 15 دقيقة.', 'The join button activates 15 minutes before start.')}</p>`}</div>`;
  };
  const examCardHtml = (s, e) => {
    if (!e) return '';
    const res = myResults(s, e.id); const total = DB.examTotal(e);
    const st = res.length ? (res[0].status === 'needsGrading' ? UI.badge('needsGrading', tt('في انتظار التصحيح', 'Awaiting grading')) : UI.badge('graded', `${res[0].score}/${res[0].total}`)) : UI.badge(examOpenNow(e) ? 'open' : e.status);
    return `<div class="s-card card-pad"><div class="row top"><span class="st-tile p-0"><span class="st-ic ok">${ic('clipboard')}</span></span><div class="grow"><div class="row between wrap"><b style="font-size:16px">${esc(L(e.title))}</b>${st}</div>
      <div class="row wrap gap-6 small muted mt-4"><span>${ic('clock').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${e.duration} ${tt('دقيقة', 'min')}</span>·<span>${e.qIds.length} ${tt('سؤال', 'questions')}</span>·<span>${total} ${tt('درجة', 'marks')}</span>·<span>${tt('المحاولات', 'Attempts')} ${res.length}/${e.attempts}</span></div>
      <div class="row wrap mt-12"><a class="btn btn-brand" href="#/s/exam/${e.id}">${res.length && res.length >= e.attempts ? tt('عرض الامتحان', 'View exam') : tt('افتح الامتحان', 'Open exam')}</a>${res.length ? `<a class="btn btn-outline" href="#/s/exam/${e.id}/result">${tt('النتيجة', 'Result')}</a>` : ''}</div></div></div></div>`;
  };
  const asCardHtml = (s, a) => {
    if (!a) return '';
    const sub = subOf(s, a.id); const overdue = !sub && a.due.slice(0, 10) < TODAY();
    return `<div class="s-card card-pad"><div class="row top"><span class="st-tile p-0"><span class="st-ic purple">${ic('edit')}</span></span><div class="grow"><div class="row between wrap"><b style="font-size:16px">${esc(L(a.title))}</b>${sub ? UI.badge(sub.status, sub.status === 'graded' ? `${sub.grade}/${a.marks}` : '') : UI.badge(overdue ? 'late' : 'notSubmitted', overdue ? tt('فات الميعاد', 'Past due') : '')}</div>
      <div class="small muted mt-4">${tt('التسليم', 'Due')} ${App.datetime(a.due)} · ${a.marks} ${tt('درجات', 'marks')}</div>
      <div class="row wrap mt-12"><a class="btn btn-brand" href="#/s/assignment/${a.id}">${sub ? tt('عرض التسليم', 'View submission') : tt('سلّم الواجب', 'Submit assignment')}</a></div></div></div></div>`;
  };

  App.route('/s/learn/:courseId', (ctx) => {
    ensure(); const s = ME(); const c = DB.course(ctx.params.courseId); const ls = c ? DB.lessons(c.id) : [];
    if (!c || !ls.length) return { html: page(UI.empty({ icon: 'book', title: tt('الكورس مش موجود', 'Course not found'), action: `<a class="btn btn-brand" href="#/s/courses">${tt('كورساتي', 'My courses')}</a>` })) };
    const e = enr(s, c.id); const target = (e && e.lastLesson) || ls[0].id;
    return { html: page(`<div class="state-page"><span class="spinner"></span></div>`), after() { App.go(`#/s/learn/${c.id}/${target}`); } };
  }, { layout: 'student', nav: 's-courses', noLoading: true });

  App.route('/s/learn/:courseId/:lessonId', (ctx) => {
    ensure();
    const s = ME(); const c = DB.course(ctx.params.courseId);
    const all = c ? DB.lessons(c.id) : []; const l = all.find(x => x.id === ctx.params.lessonId);
    if (!c || !l) return { title: tt('غير موجود', 'Not found'), html: page(`<div class="s-card">${UI.empty({ icon: 'video', title: tt('الدرس ده مش موجود', 'Lesson not found'), text: tt('يمكن المدرس نقله أو حذفه.', 'The teacher may have moved or removed it.'), action: `<a class="btn btn-brand" href="#/s/courses">${tt('كورساتي', 'My courses')}</a>` })}</div>`) };
    plFor(s, c.id, l.id);
    const e = enr(s, c.id); const open = lessonOpen(s, c, l); const idx = all.indexOf(l);
    const prev = all[idx - 1], next = all[idx + 1];
    const mod = c.modules.find(m => m.lessons.includes(l));
    const done = e ? e.done : []; const isDone = done.includes(l.id);
    const tracked = !!e && hasAccess(s, c.id);
    // sidebar
    const side = `<aside class="s-card st-side p-0" style="overflow:hidden"><div style="padding:16px;border-bottom:1px solid var(--s-border)"><b style="display:block">${esc(L(c.title))}</b><div class="row between small muted mt-4"><span>${done.length}/${all.length} ${tt('مكتمل', 'done')}</span>${accessBadge(s, c.id)}</div><div class="mt-8">${UI.progressLine(e ? e.progress : 0)}</div></div>
      ${c.modules.map(m => `<div class="st-mod"><span>${esc(L(m.title))}</span><span class="muted">${m.lessons.filter(x => done.includes(x.id)).length}/${m.lessons.length}</span></div>${m.lessons.map(x => {
        const o = lessonOpen(s, c, x); const dn = done.includes(x.id); const cur = x.id === l.id;
        return `<a class="st-les ${cur ? 'cur' : ''} ${o ? '' : 'locked'}" href="#/s/learn/${c.id}/${x.id}"><span class="st-st ${dn ? 'done' : cur ? 'cur' : ''}">${ic(dn ? 'check' : !o ? 'lock' : cur ? 'play' : ({ video: 'play', pdf: 'file-text', live: 'radio', quiz: 'clipboard', assignment: 'edit' }[x.type] || 'file'))}</span><span class="grow">${esc(L(x.title))}<small>${UI.lessonTypeLabel(x.type)}${x.dur ? ' · ' + x.dur : ''}${x.size ? ' · ' + x.size : ''}${x.free ? ' · ' + tt('مجاني', 'Free') : ''}${!o && c.saleType === 'perLecture' && access(s, c.id) !== 'pending' ? ' · ' + App.money(lessonPrice(c, x)) : ''}</small></span></a>`;
      }).join('')}`).join('')}</aside>`;
    // main content by type
    let main;
    if (l.type === 'video') main = playerHtml(s, c, l, open, mod.title) + `<div class="row between wrap mt-8 st-noprint"><span class="st-shield">${ic('shield-check')}${tt('محمي بعلامة مائية باسمك · بدون تحميل', 'Protected by a watermark with your name · no downloads')}</span><span class="small"><button class="link-btn small" style="color:var(--s-muted)" data-action="st-pl-sim" data-k="unusual">${tt('محاكاة: جلسة غير معتادة', 'Simulate: unusual session')}</button> · <button class="link-btn small" style="color:var(--s-muted)" data-action="st-pl-sim" data-k="error">${tt('محاكاة: خطأ', 'Simulate: error')}</button></span></div>`;
    else if (!open) main = `<div class="s-card card-pad text-center" style="display:grid;place-items:center;min-height:300px">${lockBlock(s, c, l, false)}</div>`;
    else if (l.type === 'pdf') main = pdfHtml(s, c, l);
    else if (l.type === 'live') main = liveHtml(l);
    else if (l.type === 'quiz') main = examCardHtml(s, DB.exam(l.examId));
    else if (l.type === 'assignment') main = asCardHtml(s, DB.assignment(l.assignmentId));
    else main = `<div class="s-card card-pad">${esc(L(l.title))}</div>`;
    const unusual = l.type === 'video' && open && PL.unusual && !PL.unusualHidden ? (() => { const fl = flagged(s); return `<div class="mb-12">${UI.alert('warning', tt('تم رصد جلسة غير معتادة', 'Unusual session detected'), `<span class="small">${fl ? tt(`حسابك شغال دلوقتي على جهاز تاني (${esc(fl.name)} · ${esc(L(fl.city))}). مينفعش المشاهدة من جهازين في نفس الوقت. لو مش انت، اخرج من الأجهزة التانية وغيّر كلمة السر.`, `Your account is active on another device right now (${esc(fl.name)} · ${esc(L(fl.city))}). Watching on two devices at once isn’t allowed. If it isn’t you, sign out other devices and change your password.`) : tt('لاحظنا تشغيل من مكان مختلف في نفس الوقت. لو مش انت، اخرج من الأجهزة التانية وغيّر كلمة السر.', 'We noticed playback from a different location at the same time. If it isn’t you, sign out other devices and change your password.')}</span>`, `<a class="btn btn-sm btn-outline" href="#/s/devices">${tt('أجهزتي', 'My devices')}</a><button class="btn btn-sm btn-ghost" data-action="st-pl-unusual-hide">${tt('ده أنا', 'It’s me')}</button>`)}</div>`; })() : '';
    // linked quiz/assignment cards from same module
    const linked = mod.lessons.filter(x => x.id !== l.id && (x.type === 'quiz' || x.type === 'assignment'));
    const atts = l.type === 'video' ? [[tt(`ملخص — ${L(l.title)}.pdf`, `Summary — ${L(l.title)}.pdf`), '420 KB'], [tt('تمارين على الدرس.pdf', 'Practice exercises.pdf'), '180 KB']] : [];
    const doneList = all.filter(x => done.includes(x.id)); const remList = all.filter(x => !done.includes(x.id));
    const mini = (arr, ok) => arr.length ? `<ul class="st-list">${arr.slice(0, 6).map(x => `<li style="padding:9px 0"><span style="color:${ok ? 'var(--success)' : 'var(--s-muted)'}">${ic(ok ? 'check-circle' : 'clock').replace('<svg', '<svg style="width:16px;height:16px"')}</span><a href="#/s/learn/${c.id}/${x.id}" class="grow small" style="color:var(--s-text)">${esc(L(x.title))}</a></li>`).join('')}${arr.length > 6 ? `<li style="padding:9px 0" class="small muted">${tt(`و ${arr.length - 6} كمان`, `and ${arr.length - 6} more`)}</li>` : ''}</ul>` : `<p class="small muted mb-0">${ok ? tt('لسه مخلصتش دروس', 'No lessons completed yet') : tt('خلصت كل الدروس 🎉', 'All lessons done 🎉')}</p>`;
    const markBtn = !tracked ? `<button class="btn btn-outline" data-action="toast" data-type="info" data-msg="${tt('تتبع التقدم متاح للمشتركين في الكورس كامل', 'Progress tracking is available with a full enrollment')}" ${open ? '' : 'disabled'}>${ic('check-circle')}${tt('علّم كمكتمل', 'Mark complete')}</button>`
      : `<button class="btn ${isDone ? 'btn-success' : 'btn-brand-soft'}" data-action="st-mark" data-c="${c.id}" data-l="${l.id}" ${open ? '' : 'disabled'}>${ic('check-circle')}${isDone ? tt('مكتمل ✓', 'Completed ✓') : tt('علّم كمكتمل', 'Mark complete')}</button>`;
    return { title: L(l.title), nav: 's-courses', html: page(`
      <div class="row between wrap mb-8">${back('#/s/courses', tt('كورساتي', 'My courses'))}<span class="small muted">${esc(L(mod.title))}</span></div>
      ${unusual}
      <div class="st-learn"><div class="col gap-16" style="min-width:0">
        ${main}
        <div class="s-card card-pad">
          <div class="row between wrap top"><div><span class="row gap-6 small muted">${UI.lessonTypeLabel(l.type)}${l.dur ? ' · ' + l.dur : ''}${l.size ? ' · ' + l.size : ''} · ${tt('درس', 'Lesson')} ${idx + 1}/${all.length}</span><h2 style="font-size:20px;margin-top:4px">${esc(L(l.title))}</h2></div>${isDone ? UI.badge('done', tt('مكتمل', 'Completed')) : ''}</div>
          <p class="muted mt-8">${lessonDesc(c, l)}</p>
          ${atts.length && open ? `<div class="col gap-6 mb-16">${atts.map(a => `<button class="st-device" style="padding:10px;cursor:pointer;font:inherit;text-align:start;width:100%" data-action="toast" data-msg="${tt('الملف هيفتح في العارض داخل المنصة (محاكاة)', 'Opens in the in-app viewer (simulated)')}"><span class="st-dev-ic" style="width:38px;height:38px;background:#FFF1E6;color:#C2410C">${ic('paperclip')}</span><span class="grow"><b style="font-size:14px">${esc(a[0])}</b><small class="muted" style="display:block">PDF · ${a[1]}</small></span>${ic('eye')}</button>`).join('')}</div>` : ''}
          <div class="mb-12">${UI.progressLine(e ? e.progress : 0)}<span class="small muted">${tt('تقدمك في الكورس', 'Your course progress')}</span></div>
          <div class="row between wrap gap-6">
            ${prev ? `<a class="btn btn-outline" href="#/s/learn/${c.id}/${prev.id}"><span class="st-flip">${ic('chevron-right')}</span>${tt('السابق', 'Previous')}</a>` : `<span class="btn btn-outline disabled"><span class="st-flip">${ic('chevron-right')}</span>${tt('السابق', 'Previous')}</span>`}
            ${markBtn}
            ${next ? `<a class="btn btn-brand" href="#/s/learn/${c.id}/${next.id}">${tt('التالي', 'Next')}<span class="st-flip">${ic('chevron-left')}</span></a>` : `<a class="btn btn-brand" href="#/s/courses">${tt('خلصت الكورس', 'Finish')}${ic('check')}</a>`}
          </div>
        </div>
        ${linked.length ? `<div>${sec('target', tt('امتحانات وواجبات الوحدة', 'Unit exams & assignments'))}<div class="col">${linked.map(x => x.type === 'quiz' ? examCardHtml(s, DB.exam(x.examId)) : asCardHtml(s, DB.assignment(x.assignmentId))).join('')}</div></div>` : ''}
        <div class="grid-2"><div class="s-card card-pad"><b class="row gap-6 mb-8">${tt('اللي خلصته', 'Completed')} <span class="badge b-success no-dot">${doneList.length}</span></b>${mini(doneList, true)}</div><div class="s-card card-pad"><b class="row gap-6 mb-8">${tt('الباقي', 'Remaining')} <span class="badge b-neutral no-dot">${remList.length}</span></b>${mini(remList, false)}</div></div>
      </div>${side}</div>`),
      after() {
        if (tracked && open && e.lastLesson !== l.id) { e.lastLesson = l.id; App.save(); }
        if (l.type !== 'video' || !open) return;
        setTimer('pl-tick', () => {
          if (!alive('st-player')) return clearTimer('pl-tick');
          if (!PL.playing) return;
          const dur = durSec(l.dur) || 1500; PL.t += 0.25 * PL.speed;
          if (PL.t >= dur) { PL.t = dur; PL.playing = false; PL.ended = true; App.rerender(); return; }
          const f = document.getElementById('st-fill'); if (f) f.style.width = (PL.t / dur * 100) + '%';
          const cur = document.getElementById('st-cur'); if (cur) cur.textContent = mmss(PL.t);
        }, 250);
        setTimer('pl-wm', () => {
          const wm = document.getElementById('st-wm'); if (!wm) return clearTimer('pl-wm');
          PL.wm = { top: Math.round(6 + Math.random() * 74), left: Math.round(3 + Math.random() * 60) }; wm.style.top = PL.wm.top + '%'; wm.style.left = PL.wm.left + '%';
        }, 4000);
      } };
  }, { layout: 'student', nav: 's-courses' });

  const plStart = () => {
    PL.loading = true; PL.error = false; PL.menu = null; App.rerender();
    const key = PL.key;
    setTimer('pl-load', () => { if (!PL || PL.key !== key) return; PL.loading = false; PL.started = true; PL.playing = true; App.rerender(); }, 700, true);
  };
  App.action('st-pl-toggle', () => { if (!PL) return; if (!PL.started) return plStart(); if (PL.ended) { PL.t = 0; PL.ended = false; } PL.playing = !PL.playing; PL.menu = null; App.rerender(); });
  App.action('st-pl-replay', () => { PL.t = 0; PL.ended = false; PL.playing = true; App.rerender(); });
  App.action('st-pl-retry', () => plStart());
  App.action('st-pl-skip', (el) => { if (!PL) return; const parts = PL.key.split('/'); const l = DB.lesson(parts[1], parts[2]); const dur = durSec(l && l.dur) || 1500; PL.t = Math.max(0, Math.min(dur - 1, PL.t + Number(el.dataset.d))); if (!PL.started) PL.started = true; App.rerender(); });
  App.action('st-pl-seek', (el, e) => {
    if (!PL) return; const parts = PL.key.split('/'); const l = DB.lesson(parts[1], parts[2]); const dur = durSec(l && l.dur) || 1500;
    const r = el.getBoundingClientRect(); const ratio = r.width ? Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) : 0;
    PL.t = ratio * dur; PL.ended = false; if (!PL.started) PL.started = true; App.rerender();
  });
  App.action('st-pl-mute', () => { PL.muted = !PL.muted; UI.toast(PL.muted ? tt('الصوت مكتوم', 'Muted') : tt('الصوت شغال', 'Sound on'), 'info'); App.rerender(); });
  App.action('st-pl-menu', (el) => { PL.menu = PL.menu === el.dataset.m ? null : el.dataset.m; App.rerender(); });
  App.action('st-pl-set', (el) => {
    if (el.dataset.m === 'speed') { PL.speed = Number(el.dataset.v); UI.toast(tt('السرعة: ', 'Speed: ') + PL.speed + 'x', 'info'); }
    else { PL.quality = el.dataset.v; UI.toast(tt('الجودة: ', 'Quality: ') + qLabel(PL.quality), 'info'); if (PL.error) { PL.menu = null; return plStart(); } }
    PL.menu = null; App.rerender();
  });
  App.action('st-pl-fs', () => UI.toast(tt('ملء الشاشة (محاكاة) — العلامة المائية بتفضل ظاهرة في ملء الشاشة كمان', 'Fullscreen (simulated) — the watermark stays visible in fullscreen too'), 'info'));
  App.action('st-pl-sim', (el) => { if (!PL) return; if (el.dataset.k === 'error') { PL.error = true; PL.playing = false; PL.loading = false; clearTimer('pl-load'); } else { PL.unusual = true; PL.unusualHidden = false; PL.playing = false; UI.toast(tt('تم إيقاف التشغيل مؤقتًا بسبب جلسة غير معتادة', 'Playback paused due to an unusual session'), 'warning'); } App.rerender(); });
  App.action('st-pl-unusual-hide', () => { PL.unusualHidden = true; UI.toast(tt('تمام — هنبلغ المدرس إن الجهاز ده بتاعك', 'OK — we’ll let the teacher know this device is yours'), 'success'); App.rerender(); });
  App.action('st-pdf-page', (el) => { PL.page += Number(el.dataset.d); App.rerender(); });
  App.action('st-pdf-zoom', (el) => { PL.zoom = Math.min(1.5, Math.max(0.7, Math.round((PL.zoom + Number(el.dataset.d)) * 10) / 10)); App.rerender(); });
  App.action('st-mark', (el) => {
    const s = ME(); const e = enr(s, el.dataset.c); if (!e) return;
    const lid = el.dataset.l;
    if (e.done.includes(lid) && !el.dataset.next) { e.done = e.done.filter(x => x !== lid); const all = DB.lessons(el.dataset.c); e.progress = Math.round(e.done.length / all.length * 100); App.save(); UI.toast(tt('اتشال من المكتمل', 'Marked as not complete'), 'info'); App.rerender(); return; }
    markDone(s, el.dataset.c, lid); App.save();
    UI.toast(tt(`عاش! تقدمك بقى ${e.progress}%`, `Nice! Progress is now ${e.progress}%`), 'success');
    if (el.dataset.next) { const all = DB.lessons(el.dataset.c); const n = all[all.findIndex(x => x.id === lid) + 1]; if (n) return App.go(`#/s/learn/${el.dataset.c}/${n.id}`); }
    App.rerender();
  });

  // =================================================================
  // EXAMS
  // =================================================================
  const qTypeLabel = (t) => ({ mcq: tt('اختيار من متعدد', 'Multiple choice'), tf: tt('صح أو غلط', 'True / False'), short: tt('إجابة قصيرة', 'Short answer'), essay: tt('سؤال مقالي', 'Essay') }[t] || t);
  const norm = (v) => digits(String(v == null ? '' : v)).trim().replace(/\s+/g, '').toLowerCase();
  const isCorrect = (q, a) => {
    if (a == null || a === '') return false;
    if (q.type === 'mcq') return String(a) === String(q.correct);
    if (q.type === 'tf') return String(a) === String(q.correct);
    if (q.type === 'short') return norm(a) === norm(q.answer);
    return false;
  };
  const examState = (s, e) => {
    const res = myResults(s, e.id);
    if (examOpenNow(e) && res.length < e.attempts && e.mode !== 'paper') return 'available';
    if (e.status === 'scheduled' || (e.opens && e.opens.slice(0, 10) > TODAY())) return 'upcoming';
    return 'finished';
  };
  const qImage = (kind) => kind === 'curve'
    ? `<div class="st-qimg"><svg viewBox="0 0 240 150" style="width:100%;height:auto"><line x1="10" y1="75" x2="230" y2="75" stroke="#94A3B8"/><line x1="120" y1="8" x2="120" y2="142" stroke="#94A3B8"/><path d="M30 140 C 60 10, 90 10, 120 75 S 180 140, 210 10" fill="none" stroke="#3B3FD8" stroke-width="2.5"/><circle cx="75" cy="33" r="4" fill="#C62828"/><text x="64" y="24" font-size="11" fill="#C62828">x = -1</text></svg></div>`
    : kind === 'planes' ? `<div class="st-qimg"><svg viewBox="0 0 240 150" style="width:100%;height:auto"><path d="M20 110 L90 60 L220 60 L150 110 Z" fill="#EEF0FF" stroke="#3B3FD8"/><circle cx="80" cy="90" r="4" fill="#0F172A"/><circle cx="140" cy="75" r="4" fill="#0F172A"/><circle cx="170" cy="98" r="4" fill="#0F172A"/><text x="72" y="106" font-size="11">A</text><text x="136" y="70" font-size="11">B</text><text x="175" y="112" font-size="11">C</text></svg></div>` : '';

  App.route('/s/exams', (ctx) => {
    ensure();
    const s = ME(); const tab = ctx.query.tab || 'available';
    const list = examsFor(s); const by = { available: [], upcoming: [], finished: [] };
    list.forEach(e => by[examState(s, e)].push(e));
    const card = (e) => {
      const c = DB.course(e.courseId); const res = myResults(s, e.id); const best = res.slice().sort((a, b) => b.score - a.score)[0]; const locked = !hasAccess(s, e.courseId);
      const st = examState(s, e); const total = DB.examTotal(e);
      let right;
      if (locked) right = `<a class="btn btn-outline btn-sm" href="#/s/access-denied?course=${e.courseId}">${ic('lock')}${tt('مقفول', 'Locked')}</a>`;
      else if (st === 'available') right = `<a class="btn btn-brand btn-sm" href="#/s/exam/${e.id}">${res.length ? tt('محاولة تانية', 'Retake') : tt('ابدأ الامتحان', 'Start exam')}</a>`;
      else if (st === 'upcoming') right = `<a class="btn btn-outline btn-sm" href="#/s/exam/${e.id}">${tt('التفاصيل', 'Details')}</a>`;
      else right = best ? `<a class="btn btn-brand-soft btn-sm" href="#/s/exam/${e.id}/result">${tt('النتيجة', 'Result')}</a>` : `<span class="badge b-neutral">${tt('ما اتقدمتش', 'Not taken')}</span>`;
      const scoreHtml = best ? (best.status === 'needsGrading' ? UI.badge('needsGrading', tt('المقالي في انتظار التصحيح', 'Essay awaiting grading')) : `<span class="row gap-6"><b class="num" style="font-size:18px">${best.score}/${best.total}</b>${UI.badge(best.score / best.total * 100 >= e.passPct ? 'pass' : 'fail')}${DB.rank(e.id, s.id) ? `<span class="tag">${ic('trophy').replace('<svg', '<svg style="width:12px;height:12px;vertical-align:-2px"')} #${DB.rank(e.id, s.id)} ${tt('من', 'of')} ${DB.examResults(e.id).length}</span>` : ''}</span>`) : '';
      return `<div class="s-card card-pad"><div class="row top"><span class="st-tile p-0"><span class="st-ic ${st === 'available' && !locked ? 'ok' : ''}">${ic(e.mode === 'paper' ? 'file-text' : 'clipboard')}</span></span><div class="grow col gap-4"><div class="row between wrap"><b style="font-size:15.5px">${esc(L(e.title))}</b>${right}</div>
        <span class="small muted">${esc(L(c.title))}${e.mode === 'paper' ? ' · ' + tt('ورقي في السنتر', 'Paper, in-center') : ''}</span>
        <div class="row wrap gap-6 small muted"><span>${e.duration} ${tt('دقيقة', 'min')}</span>·<span>${e.qIds.length} ${tt('سؤال', 'questions')}</span>·<span>${total} ${tt('درجة', 'marks')}</span>·<span>${tt('المحاولات', 'Attempts')} ${res.length}/${e.attempts}</span>${e.opens ? `·<span>${st === 'upcoming' ? tt('يفتح', 'Opens') + ' ' + App.datetime(e.opens) : tt('لحد', 'Until') + ' ' + App.datetime(e.closes)}</span>` : ''}</div>${scoreHtml ? `<div class="mt-4">${scoreHtml}</div>` : ''}</div></div></div>`;
    };
    const items = by[tab] || [];
    const emptyTxt = { available: tt('مفيش امتحانات متاحة دلوقتي. هنبلغك أول ما امتحان يفتح.', 'No exams open right now. We’ll notify you when one opens.'), upcoming: tt('مفيش امتحانات مجدولة.', 'No scheduled exams.'), finished: tt('لسه مخلصتش أي امتحان.', 'You haven’t finished any exam yet.') }[tab];
    return { title: tt('الامتحانات', 'Exams'), html: page(`${head(tt('الامتحانات', 'Exams'), tt('امتحانات كورساتك — المتاح والقادم واللي خلصته.', 'Exams for your courses — open, upcoming and finished.'))}
      ${UI.tabs([{ key: 'available', label: tt('متاحة', 'Available'), count: by.available.length }, { key: 'upcoming', label: tt('قادمة', 'Upcoming'), count: by.upcoming.length }, { key: 'finished', label: tt('منتهية', 'Finished'), count: by.finished.length }], tab)}
      ${items.length ? `<div class="col gap-16">${items.map(card).join('')}</div>` : `<div class="s-card">${UI.empty({ icon: 'clipboard', title: tt('مفيش حاجة هنا', 'Nothing here'), text: emptyTxt, action: list.length ? '' : `<a class="btn btn-brand" href="#/s/courses">${tt('كورساتي', 'My courses')}</a>` })}</div>`}`) };
  }, { layout: 'student', nav: 's-exams' });

  // ---- exam intro + taking
  let EX = null;
  App.route('/s/exam/:id', (ctx) => {
    ensure();
    const s = ME(); const e = DB.exam(ctx.params.id); const preview = ctx.query.preview === '1';
    if (!e || (e.status === 'draft' && !preview)) return { title: tt('الامتحان', 'Exam'), nav: 's-exams', html: page(`<div class="s-card">${UI.empty({ icon: 'clipboard', title: tt('الامتحان ده مش متاح', 'This exam isn’t available'), action: `<a class="btn btn-brand" href="#/s/exams">${tt('الامتحانات', 'Exams')}</a>` })}</div>`) };
    const c = DB.course(e.courseId); const total = DB.examTotal(e); const res = myResults(s, e.id);
    const pvBanner = preview ? `<div class="mb-16">${UI.alert('info', tt('وضع المعاينة للمدرس', 'Teacher preview mode'), `<span class="small">${tt('ده شكل الامتحان عند الطالب. الإجابات مش هتتحفظ ومش هتأثر على النتايج.', 'This is what students see. Answers are not saved and don’t affect results.')}</span>`, `<a class="btn btn-sm btn-outline" href="#/t/exams">${tt('رجوع للوحة المدرس', 'Back to dashboard')}</a>`)}</div>` : '';
    if (!preview && !hasAccess(s, e.courseId)) return { title: L(e.title), nav: 's-exams', html: page(`${back('#/s/exams', tt('الامتحانات', 'Exams'))}<div class="s-card card-pad text-center" style="display:grid;place-items:center;min-height:300px">${lockBlock(s, c, DB.lessons(c.id).find(l => l.examId === e.id) || DB.lessons(c.id)[0], false)}</div>`) };

    // ---------- taking
    if (EX && EX.examId === e.id && EX.sid === s.id && EX.preview === preview) {
      const qs = EX.order.map(id => DB.q(id)); const i = Math.min(EX.cur, qs.length - 1); const q = qs[i]; const a = EX.answers[q.id];
      const answered = qs.filter(x => EX.answers[x.id] != null && EX.answers[x.id] !== '' || EX.imgs[x.id]).length;
      let input = '';
      if (q.type === 'mcq') input = q.options.map((o, k) => `<button class="st-opt ${String(a) === String(k) ? 'on' : ''}" data-action="st-ex-pick" data-q="${q.id}" data-v="${k}"><span class="st-key">${tt('أبجد'[k] || k + 1, 'ABCD'[k] || k + 1)}</span><span class="grow">${UI.math(o)}</span></button>`).join('');
      else if (q.type === 'tf') input = [['true', tt('صح', 'True'), 'check'], ['false', tt('غلط', 'False'), 'x']].map(([v, lab, icn]) => `<button class="st-opt ${a === v ? 'on' : ''}" data-action="st-ex-pick" data-q="${q.id}" data-v="${v}"><span class="st-key">${ic(icn).replace('<svg', '<svg style="width:15px;height:15px"')}</span><span class="grow" style="font-weight:600">${lab}</span></button>`).join('');
      else if (q.type === 'short') input = `<div class="field"><label>${tt('إجابتك', 'Your answer')}</label><input class="input" style="height:50px;font-size:17px" data-change="st-ex-text" data-q="${q.id}" value="${esc(a || '')}" placeholder="${tt('اكتب الناتج النهائي', 'Type the final answer')}" autocomplete="off"></div>`;
      else input = `<div class="field"><label>${tt('اكتب الحل بالخطوات', 'Write your solution step by step')}</label><textarea class="textarea" rows="6" data-change="st-ex-text" data-q="${q.id}" placeholder="${tt('اكتب هنا…', 'Write here…')}">${esc(a || '')}</textarea></div>
        ${EX.imgs[q.id] ? `<div class="st-thumb"><span class="img">${ic('image')}</span><div class="grow"><b class="small">${tt('صورة الحل', 'Solution photo')} · IMG_${q.id.toUpperCase()}.jpg</b><div class="small muted">${tt('اترفعت (محاكاة)', 'Uploaded (simulated)')}</div></div><button class="btn btn-ghost btn-sm" data-action="st-ex-img" data-q="${q.id}" data-rm="1">${ic('trash')}</button></div>`
          : `<button class="upload w-100" style="font:inherit" data-action="st-ex-img" data-q="${q.id}">${ic('upload')}<b style="display:block">${tt('صوّر الحل وارفعه', 'Take a photo of your solution')}</b><span class="small">${tt('JPG أو PNG — لحد 10 ميجا (محاكاة)', 'JPG or PNG — up to 10 MB (simulated)')}</span></button>`}`;
      const left = Math.max(0, Math.round((EX.endsAt - Date.now()) / 1000));
      return { title: L(e.title), nav: 's-exams', html: page(`${pvBanner}
        <div class="st-exbar"><b class="grow" style="min-width:140px">${esc(L(e.title))}</b><span class="small muted" id="st-ans-count">${tt(`جاوبت ${answered} من ${qs.length}`, `${answered} of ${qs.length} answered`)}</span><span class="st-timer ${left < 300 ? 'low' : ''}" id="st-timer">${ic('clock')}<span>${mmss(left)}</span></span><button class="btn btn-brand btn-sm" data-action="st-ex-submit">${tt('تسليم', 'Submit')}</button></div>
        <div class="st-take"><div class="s-card card-pad">
          <div class="row between wrap"><span class="small muted">${tt(`سؤال ${i + 1} من ${qs.length}`, `Question ${i + 1} of ${qs.length}`)} · ${qTypeLabel(q.type)} · ${q.marks} ${tt('درجة', q.marks > 1 ? 'marks' : 'mark')}</span>
            <button class="btn btn-sm ${EX.flags[q.id] ? 'btn-soft' : 'btn-ghost'}" data-action="st-ex-flag" data-q="${q.id}" style="${EX.flags[q.id] ? 'color:#B45309;background:#FFF7E6' : ''}">${ic('flag')}${EX.flags[q.id] ? tt('متعلّم للمراجعة', 'Flagged') : tt('راجعه بعدين', 'Review later')}</button></div>
          <div class="st-qtext">${UI.math(q.text)}</div>${qImage(q.image)}
          ${input}
          <div class="row between mt-16"><button class="btn btn-outline" data-action="st-ex-go" data-i="${i - 1}" ${i === 0 ? 'disabled' : ''}><span class="st-flip">${ic('chevron-right')}</span>${tt('السابق', 'Previous')}</button>
            ${i < qs.length - 1 ? `<button class="btn btn-brand" data-action="st-ex-go" data-i="${i + 1}">${tt('التالي', 'Next')}<span class="st-flip">${ic('chevron-left')}</span></button>` : `<button class="btn btn-success" data-action="st-ex-submit">${ic('send')}${tt('سلّم الامتحان', 'Submit exam')}</button>`}</div>
        </div>
        <div class="s-card card-pad st-navcard"><b class="mb-8" style="display:block">${tt('الأسئلة', 'Questions')}</b><div class="st-qnav">${qs.map((x, k) => `<button class="${(EX.answers[x.id] != null && EX.answers[x.id] !== '') || EX.imgs[x.id] ? 'ans' : ''} ${k === i ? 'cur' : ''} ${EX.flags[x.id] ? 'flag' : ''}" data-action="st-ex-go" data-i="${k}" id="st-nav-${x.id}">${k + 1}</button>`).join('')}</div>
          <div class="col gap-4 small muted mt-12"><span class="row gap-6"><span style="width:12px;height:12px;border-radius:4px;background:color-mix(in srgb,var(--brand) 25%,transparent)"></span>${tt('متجاوب', 'Answered')}</span><span class="row gap-6"><span style="width:12px;height:12px;border-radius:50%;background:#F59E0B"></span>${tt('للمراجعة', 'Flagged')}</span></div>
          <hr><p class="small muted mb-0">${ic('info').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('إجاباتك بتتحفظ أول بأول. لو الوقت خلص الامتحان بيتسلّم لوحده.', 'Answers are saved as you go. When time runs out, the exam is submitted automatically.')}</p></div></div>`),
        after() {
          setTimer('exam', () => {
            const el = document.getElementById('st-timer'); if (!el || !EX) return clearTimer('exam');
            const l2 = Math.max(0, Math.round((EX.endsAt - Date.now()) / 1000));
            el.querySelector('span').textContent = mmss(l2); el.classList.toggle('low', l2 < 300);
            if (l2 <= 0) { clearTimer('exam'); UI.toast(tt('الوقت خلص — اتسلّم الامتحان تلقائيًا', 'Time’s up — the exam was submitted automatically'), 'warning'); finishExam(); }
          }, 1000);
        } };
    }

    // ---------- intro
    const st = examState(s, e); const exhausted = res.length >= e.attempts;
    let cta;
    if (preview) cta = `<button class="btn btn-brand st-btn-lg btn-block" data-action="st-ex-start" data-id="${e.id}" data-preview="1">${ic('play')}${tt('ابدأ المعاينة', 'Start preview')}</button>`;
    else if (e.mode === 'paper') cta = UI.alert('info', tt('امتحان ورقي في السنتر', 'Paper exam at the center'), `<span class="small">${tt('الامتحان ده بيتعمل ورقي في الحصة، والنتيجة بتتسجل هنا بعد التصحيح.', 'This exam is taken on paper in class; the result is recorded here after grading.')}</span>`) + (res.length ? `<a class="btn btn-brand btn-block mt-12" href="#/s/exam/${e.id}/result">${tt('شوف النتيجة', 'See result')}</a>` : '');
    else if (exhausted) cta = UI.alert('neutral', tt('استخدمت كل المحاولات', 'You’ve used all attempts'), `<span class="small">${tt(`المحاولات المسموحة ${e.attempts}.`, `${e.attempts} attempt(s) allowed.`)}</span>`) + `<a class="btn btn-brand btn-block st-btn-lg mt-12" href="#/s/exam/${e.id}/result">${ic('trophy')}${tt('شوف نتيجتك', 'See your result')}</a>`;
    else if (st === 'upcoming') cta = `<button class="btn btn-brand st-btn-lg btn-block" disabled>${ic('lock')}${tt('يفتح', 'Opens')} ${App.datetime(e.opens)}</button><button class="btn btn-ghost btn-block mt-8" data-action="toast" data-type="success" data-msg="${tt('هنفكرك أول ما الامتحان يفتح', 'We’ll remind you when the exam opens')}">${ic('bell')}${tt('فكّرني', 'Remind me')}</button>`;
    else if (st === 'finished') cta = UI.alert('neutral', tt('الامتحان اتقفل', 'This exam is closed'), `<span class="small">${tt(`اتقفل يوم ${App.datetime(e.closes)}.`, `It closed on ${App.datetime(e.closes)}.`)}</span>`) + (res.length ? `<a class="btn btn-brand btn-block mt-12" href="#/s/exam/${e.id}/result">${tt('شوف النتيجة', 'See result')}</a>` : `<button class="btn btn-wa btn-block mt-12" data-action="st-wa">${ic('whatsapp')}${tt('كلّم المدرس', 'Contact teacher')}</button>`);
    else cta = `<button class="btn btn-brand st-btn-lg btn-block" data-action="st-ex-start" data-id="${e.id}">${ic('play')}${res.length ? tt(`ابدأ المحاولة ${res.length + 1}`, `Start attempt ${res.length + 1}`) : tt('ابدأ الامتحان', 'Start exam')}</button>${res.length ? `<a class="btn btn-ghost btn-block mt-8" href="#/s/exam/${e.id}/result">${tt('نتيجة المحاولة السابقة', 'Previous attempt result')}</a>` : ''}`;
    const types = [...new Set(e.qIds.map(id => DB.q(id).type))].map(qTypeLabel).join(' · ');
    return { title: L(e.title), nav: 's-exams', html: page(`${pvBanner}${back('#/s/exams', tt('الامتحانات', 'Exams'))}
      <div class="grid-2" style="align-items:start"><div class="s-card card-pad">
        <span class="badge b-brand no-dot">${esc(L(c.title))}</span><h1 class="st-h1 mt-8">${esc(L(e.title))}</h1>
        <div class="grid-2 mt-16" style="grid-template-columns:repeat(2,minmax(0,1fr))">
          ${[['clock', tt('المدة', 'Duration'), `${e.duration} ${tt('دقيقة', 'min')}`], ['list', tt('الأسئلة', 'Questions'), e.qIds.length], ['target', tt('الدرجة / النجاح', 'Marks / pass'), `${total} · ${e.passPct}%`], ['refresh', tt('المحاولات', 'Attempts'), `${res.length}/${e.attempts}`]].map(x => `<div class="s-card st-tile" style="box-shadow:none"><span class="st-ic">${ic(x[0])}</span><div><small>${x[1]}</small><b class="num">${x[2]}</b></div></div>`).join('')}
        </div>
        <p class="small muted mt-12 mb-0">${types}${e.opens ? ' · ' + tt('من', 'From') + ' ' + App.datetime(e.opens) + ' ' + tt('لحد', 'to') + ' ' + App.datetime(e.closes) : ''}</p>
      </div>
      <div class="s-card card-pad"><b class="mb-8" style="display:block">${tt('قبل ما تبدأ', 'Before you start')}</b>
        <ul class="st-points mb-16">${[['clock', tt('العداد بيبدأ أول ما تضغط «ابدأ» ومبيقفش لو قفلت الصفحة.', 'The timer starts when you press Start and keeps running if you leave the page.')], ['flag', tt('تقدر تعلّم أي سؤال «راجعه بعدين» وترجعله من الخريطة.', 'Flag any question to review later from the question map.')], ['image', tt('في الأسئلة المقالية تقدر تصوّر حلك وترفعه.', 'For essay questions you can upload a photo of your solution.')], ['eye', e.showResult === 'instant' ? tt('النتيجة والإجابات الصح هتظهر فورًا بعد التسليم.', 'Your score and correct answers appear right after submitting.') : tt('الإجابات الصح هتظهر بعد ما المدرس يصحح.', 'Correct answers appear after the teacher grades.')]].map(r => `<li><span>${ic(r[0])}</span><div class="small">${r[1]}</div></li>`).join('')}</ul>
        ${cta}</div></div>`) };
  }, { layout: 'student', nav: 's-exams' });

  App.action('st-ex-start', (el) => {
    const e = DB.exam(el.dataset.id); const s = ME(); if (!e) return;
    let order = e.qIds.slice();
    if (e.shuffle) { const h = hashOf(s.id + e.id); const k = h % order.length; order = order.slice(k).concat(order.slice(0, k)); }
    EX = { examId: e.id, sid: s.id, preview: el.dataset.preview === '1', order, answers: {}, flags: {}, imgs: {}, cur: 0, startedAt: Date.now(), endsAt: Date.now() + e.duration * 60000 };
    UI.toast(tt('بالتوفيق! العداد بدأ', 'Good luck! The timer has started'), 'info'); App.rerender();
  });
  const refreshExamChrome = () => {
    if (!EX) return; const qs = EX.order;
    const answered = qs.filter(id => (EX.answers[id] != null && EX.answers[id] !== '') || EX.imgs[id]).length;
    const c = document.getElementById('st-ans-count'); if (c) c.textContent = tt(`جاوبت ${answered} من ${qs.length}`, `${answered} of ${qs.length} answered`);
    qs.forEach(id => { const b = document.getElementById('st-nav-' + id); if (b) b.classList.toggle('ans', (EX.answers[id] != null && EX.answers[id] !== '') || !!EX.imgs[id]); });
  };
  App.action('st-ex-pick', (el) => { if (!EX) return; EX.answers[el.dataset.q] = el.dataset.v; App.rerender(); });
  App.change('st-ex-text', (el) => { if (!EX) return; EX.answers[el.dataset.q] = el.value; refreshExamChrome(); });
  App.action('st-ex-go', (el) => { if (!EX) return; EX.cur = Math.max(0, Math.min(EX.order.length - 1, Number(el.dataset.i))); App.rerender(); });
  App.action('st-ex-flag', (el) => { if (!EX) return; EX.flags[el.dataset.q] = !EX.flags[el.dataset.q]; App.rerender(); });
  App.action('st-ex-img', (el) => { if (!EX) return; if (el.dataset.rm) { delete EX.imgs[el.dataset.q]; } else { EX.imgs[el.dataset.q] = true; UI.toast(tt('الصورة اترفعت (محاكاة — مفيش ملف حقيقي بيترفع)', 'Photo attached (simulated — no real file is uploaded)'), 'success'); } App.rerender(); });
  App.action('st-ex-submit', () => {
    if (!EX) return;
    const qs = EX.order; const un = qs.filter(id => !((EX.answers[id] != null && EX.answers[id] !== '') || EX.imgs[id])); const fl = qs.filter(id => EX.flags[id]);
    App.action('st-ex-confirm', () => { UI.closeModal(); finishExam(); });
    UI.modal({ title: tt('تسليم الامتحان؟', 'Submit the exam?'), size: 'sm', body: `${un.length ? UI.alert('warning', tt(`فيه ${un.length} سؤال من غير إجابة`, `${un.length} question(s) unanswered`), `<span class="small">${tt('أسئلة رقم', 'Questions')} ${un.map(id => qs.indexOf(id) + 1).join('، ')}</span>`) : UI.alert('success', tt('جاوبت على كل الأسئلة 👏', 'You answered every question 👏'))}
      ${fl.length ? `<p class="small muted mt-12 mb-0">${ic('flag').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;color:#F59E0B"')} ${tt(`${fl.length} سؤال متعلّم للمراجعة`, `${fl.length} flagged for review`)}</p>` : ''}<p class="small muted mt-12 mb-0">${tt('بعد التسليم مش هتقدر تعدّل إجاباتك.', 'You can’t change your answers after submitting.')}</p>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">${tt('أرجع أراجع', 'Keep reviewing')}</button><button class="btn btn-primary" data-action="st-ex-confirm">${tt('تسليم نهائي', 'Submit now')}</button>` });
  });
  const finishExam = () => {
    if (!EX) return;
    const s = ME(); const e = DB.exam(EX.examId); const run = EX; EX = null; clearTimer('exam');
    let score = 0, needs = false;
    run.order.forEach(id => { const q = DB.q(id); const a = run.answers[id]; if (q.type === 'essay') { if ((a && String(a).trim()) || run.imgs[id]) needs = true; } else if (isCorrect(q, a)) score += q.marks; });
    const total = DB.examTotal(e);
    if (run.preview) {
      UI.modal({ title: tt('نتيجة المعاينة', 'Preview result'), size: 'sm', body: `<div class="text-center"><div class="st-big-num">${score}/${total}</div><p class="muted">${needs ? tt('+ أسئلة مقالية محتاجة تصحيح يدوي', '+ essay questions need manual grading') : ''}</p><p class="small muted mb-0">${tt('وضع المعاينة — متحفظش حاجة.', 'Preview mode — nothing was saved.')}</p></div>`, foot: `<button class="btn btn-primary" data-action="close-modal">${t('common.close')}</button>` });
      App.rerender(); return;
    }
    const attempt = myResults(s, e.id).length + 1;
    App.state.results.push({ id: 'res-' + e.id + '-' + s.id + '-' + attempt, examId: e.id, studentId: s.id, score, total, status: needs ? 'needsGrading' : 'graded', submitted: stamp(), durationUsed: Math.max(1, Math.round((Date.now() - run.startedAt) / 60000)), attempt, answers: Object.assign({}, run.answers), imgs: Object.assign({}, run.imgs), order: run.order });
    const cl = DB.lessons(e.courseId).find(l => l.examId === e.id); if (cl && enr(s, e.courseId)) markDone(s, e.courseId, cl.id);
    App.save();
    UI.toast(tt('اتسلّم الامتحان ✅', 'Exam submitted ✅'), 'success');
    App.go('#/s/exam/' + e.id + '/result');
  };

  // ---- result
  App.route('/s/exam/:id/result', (ctx) => {
    ensure();
    const s = ME(); const e = DB.exam(ctx.params.id);
    if (!e) return { nav: 's-exams', html: page(`<div class="s-card">${UI.empty({ icon: 'clipboard', title: tt('الامتحان مش موجود', 'Exam not found'), action: `<a class="btn btn-brand" href="#/s/exams">${tt('الامتحانات', 'Exams')}</a>` })}</div>`) };
    const all = myResults(s, e.id); const res = all[0];
    if (!res) return { title: L(e.title), nav: 's-exams', html: page(`${back('#/s/exams', tt('الامتحانات', 'Exams'))}<div class="s-card">${UI.empty({ icon: 'clipboard', title: tt('لسه مفيش نتيجة', 'No result yet'), text: tt('امتحن الأول وبعدين النتيجة هتظهر هنا.', 'Take the exam first and your result will show up here.'), action: `<a class="btn btn-brand" href="#/s/exam/${e.id}">${tt('افتح الامتحان', 'Open exam')}</a>` })}</div>`) };
    const pct = res.total ? Math.round(res.score / res.total * 100) : 0; const pending = res.status === 'needsGrading'; const pass = pct >= e.passPct;
    const ranked = DB.examResults(e.id).filter(r => r.status === 'graded'); const seen = new Set(); const board = ranked.filter(r => !seen.has(r.studentId) && seen.add(r.studentId));
    const myRank = pending ? null : board.findIndex(r => r.studentId === s.id) + 1 || null;
    const canReview = e.showResult === 'instant' || res.status === 'graded';
    const qids = res.order || e.qIds;
    // derive answers for older (seeded) results that have no stored answers
    let budget = res.score;
    const rows = qids.map((id, k) => {
      const q = DB.q(id); let a, ok, earned;
      if (res.answers) { a = res.answers[id]; ok = isCorrect(q, a); earned = q.type === 'essay' ? null : ok ? q.marks : 0; if (q.type === 'essay' && res.status === 'graded') earned = Math.max(0, res.score - qids.filter(x => DB.q(x).type !== 'essay' && isCorrect(DB.q(x), res.answers[x])).reduce((t, x) => t + DB.q(x).marks, 0)); }
      else { if (q.type === 'essay') { earned = Math.min(q.marks, Math.max(0, budget)); budget -= earned; a = null; ok = earned >= q.marks; } else { ok = budget >= q.marks; earned = ok ? q.marks : 0; budget -= earned; a = q.type === 'mcq' ? String(ok ? q.correct : (q.correct + 1) % q.options.length) : q.type === 'tf' ? String(ok ? q.correct : !q.correct) : ok ? q.answer : '—'; } }
      let body;
      if (q.type === 'mcq') body = q.options.map((o, i) => { const mine = String(a) === String(i); const right = canReview && i === q.correct; return `<div class="st-opt ${right ? 'right' : mine && canReview ? 'wrong' : mine ? 'on' : ''}" style="cursor:default;min-height:46px;padding:10px"><span class="st-key">${tt('أبجد'[i], 'ABCD'[i])}</span><span class="grow">${UI.math(o)}</span>${mine ? `<small class="muted">${tt('إجابتك', 'Your answer')}</small>` : ''}${right ? ic('check-circle').replace('<svg', '<svg style="width:18px;height:18px;color:var(--success)"') : ''}</div>`; }).join('');
      else if (q.type === 'tf') body = `<p class="mb-0">${tt('إجابتك', 'Your answer')}: <b>${a == null || a === '' ? '—' : a === 'true' ? tt('صح', 'True') : tt('غلط', 'False')}</b>${canReview ? ` · ${tt('الصح', 'Correct')}: <b style="color:var(--success)">${q.correct ? tt('صح', 'True') : tt('غلط', 'False')}</b>` : ''}</p>`;
      else if (q.type === 'short') body = `<p class="mb-0">${tt('إجابتك', 'Your answer')}: <b class="ltr">${esc(a == null || a === '' ? '—' : a)}</b>${canReview ? ` · ${tt('الصح', 'Correct')}: <b class="ltr" style="color:var(--success)">${esc(q.answer)}</b>` : ''}</p>`;
      else body = `${a ? `<div class="st-pay-detail mt-0" style="white-space:pre-wrap">${esc(a)}</div>` : ''}${res.imgs && res.imgs[id] ? `<div class="st-thumb mt-8"><span class="img">${ic('image')}</span><span class="small">${tt('صورة الحل مرفقة', 'Solution photo attached')}</span></div>` : ''}${res.status === 'needsGrading' ? `<p class="small mt-8 mb-0" style="color:var(--warning)">${ic('clock').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('في انتظار تصحيح المدرس', 'Awaiting the teacher’s grading')}</p>` : `<p class="small muted mt-8 mb-0">${tt('اتصحح يدويًا', 'Graded manually')}</p>`}`;
      const mark = q.type === 'essay' && res.status === 'needsGrading' ? UI.badge('needsGrading', tt('قيد التصحيح', 'Pending')) : canReview || q.type === 'essay' ? `<span class="badge ${earned >= q.marks ? 'b-success' : earned > 0 ? 'b-warning' : 'b-danger'} no-dot">${earned}/${q.marks}</span>` : `<span class="badge b-neutral no-dot">${q.marks} ${tt('درجة', 'marks')}</span>`;
      return `<div class="st-rev"><div class="row between top mb-8"><span class="small muted">${k + 1}. ${qTypeLabel(q.type)}</span>${mark}</div><div class="mb-8">${UI.math(q.text)}</div>${body}</div>`;
    });
    const attemptsLeft = examOpenNow(e) && all.length < e.attempts && e.mode !== 'paper';
    const ring = pending ? 'var(--warning)' : pass ? 'var(--success)' : 'var(--danger)';
    return { title: tt('النتيجة', 'Result') + ' · ' + L(e.title), nav: 's-exams', html: page(`${back('#/s/exams?tab=finished', tt('الامتحانات', 'Exams'))}
      <div class="grid-2" style="align-items:start">
        <div class="s-card card-pad text-center">
          <span class="badge b-brand no-dot">${esc(L(e.title))}</span>
          <div class="st-score mt-16" style="--p:${pct};--c:${ring}"><div><div><b class="num">${pct}%</b><div class="small muted num">${res.score}/${res.total}</div></div></div></div>
          ${pending ? UI.badge('needsGrading', tt('السؤال المقالي في انتظار التصحيح', 'Essay awaiting grading')) : UI.badge(pass ? 'pass' : 'fail', pass ? tt('ناجح 🎉', 'Passed 🎉') : tt('محتاج تذاكر تاني', 'Not passed yet'))}
          <div class="row wrap mt-16" style="justify-content:center;gap:18px">
            <div><small class="muted">${tt('الترتيب', 'Rank')}</small><div class="st-big-num" style="font-size:22px">${myRank ? '#' + myRank : '—'}<small class="muted" style="font-size:13px"> ${myRank ? tt('من', 'of') + ' ' + board.length : ''}</small></div></div>
            <div><small class="muted">${tt('النجاح من', 'Pass mark')}</small><div class="st-big-num" style="font-size:22px">${e.passPct}%</div></div>
            <div><small class="muted">${tt('الوقت', 'Time')}</small><div class="st-big-num" style="font-size:22px">${res.durationUsed || '—'}<small class="muted" style="font-size:13px"> ${tt('د', 'min')}</small></div></div>
          </div>
          ${pending ? `<div class="mt-16" style="text-align:start">${UI.alert('warning', tt('النتيجة لسه مش نهائية', 'Result isn’t final yet'), `<span class="small">${tt('درجة الأسئلة الموضوعية ظهرت. المقالي هيتصحح من المدرس وهيوصلك إشعار بالنتيجة النهائية والترتيب.', 'Objective questions are scored. The essay will be graded by the teacher; you’ll be notified of the final score and rank.')}</span>`)}</div>` : ''}
          <div class="row wrap mt-16" style="justify-content:center">${attemptsLeft ? `<a class="btn btn-brand" href="#/s/exam/${e.id}">${ic('refresh')}${tt('محاولة تانية', 'Try again')}</a>` : ''}<button class="btn btn-outline" data-action="toast" data-type="success" data-msg="${tt('النتيجة اتبعتت لولي الأمر على واتساب (محاكاة)', 'Result sent to your parent on WhatsApp (simulated)')}">${ic('whatsapp')}${tt('ابعت لولي الأمر', 'Send to parent')}</button><a class="btn btn-ghost" href="#/s/exams">${tt('كل الامتحانات', 'All exams')}</a></div>
          <p class="small muted mt-12 mb-0">${tt('اتسلّم', 'Submitted')} ${App.datetime(res.submitted)} · ${tt('محاولة', 'Attempt')} ${res.attempt || 1}/${e.attempts}</p>
        </div>
        <div class="s-card p-0" style="overflow:hidden"><div class="card-head"><h3 class="row gap-6">${ic('trophy').replace('<svg', '<svg style="width:18px;height:18px;color:#F59E0B"')}${tt('الأوائل', 'Top students')}</h3><span class="small muted">${board.length} ${tt('طالب', 'students')}</span></div>
          ${board.length ? board.slice(0, 5).map((r, i) => { const st = DB.student(r.studentId); const me = r.studentId === s.id; return `<div class="st-rank-row ${me ? 'me' : ''}"><span class="n" style="${i < 3 ? 'background:#FEF3C7;color:#B45309' : ''}">${i + 1}</span>${UI.stuAvatar(st, 'sm')}<span class="grow">${me ? tt('انت', 'You') : esc(String(L(st.name)).split(' ')[0] + ' ' + (String(L(st.name)).split(' ')[1] || '').charAt(0) + '.')}</span><b class="num">${r.score}/${r.total}</b></div>`; }).join('') + (myRank > 5 ? `<div class="st-rank-row me"><span class="n">${myRank}</span>${UI.stuAvatar(s, 'sm')}<span class="grow">${tt('انت', 'You')}</span><b class="num">${res.score}/${res.total}</b></div>` : '') : miniEmpty('trophy', tt('الترتيب هيظهر بعد التصحيح', 'Ranking appears after grading'))}
        </div>
      </div>
      ${sec('eye', tt('مراجعة الإجابات', 'Answer review'))}
      ${!canReview ? UI.alert('info', tt('الإجابات الصح هتظهر بعد التصحيح', 'Correct answers appear after grading'), `<span class="small">${tt('المدرس مختار إن الإجابات النموذجية تظهر بعد ما يخلص تصحيح كل الطلاب.', 'Your teacher chose to reveal model answers after grading is complete.')}</span>`) : ''}
      <div class="s-card mt-12">${rows.join('')}</div>`) };
  }, { layout: 'student', nav: 's-exams' });

  // =================================================================
  // ASSIGNMENT
  // =================================================================
  let ASG = null;
  App.route('/s/assignment/:id', (ctx) => {
    ensure();
    const s = ME(); const a = DB.assignment(ctx.params.id);
    if (!a) return { nav: 's-courses', html: page(`<div class="s-card">${UI.empty({ icon: 'edit', title: tt('الواجب مش موجود', 'Assignment not found'), action: `<a class="btn btn-brand" href="#/s/dashboard">${tt('الرئيسية', 'Home')}</a>` })}</div>`) };
    const c = DB.course(a.courseId);
    if (!ASG || ASG.key !== s.id + a.id) ASG = { key: s.id + a.id, photos: 0, text: '', just: false };
    const lessonRef = DB.lessons(c.id).find(l => l.assignmentId === a.id);
    const backLink = back(lessonRef && hasAccess(s, c.id) ? `#/s/learn/${c.id}/${lessonRef.id}` : '#/s/dashboard', lessonRef ? esc(L(c.title)) : tt('الرئيسية', 'Home'));
    if (!hasAccess(s, a.courseId)) return { title: L(a.title), nav: 's-courses', html: page(`${backLink}<div class="s-card card-pad text-center" style="display:grid;place-items:center;min-height:300px">${lockBlock(s, c, lessonRef || DB.lessons(c.id)[0], false)}</div>`) };
    const sub = subOf(s, a.id); const left = daysBetween(TODAY(), a.due); const overdue = a.due.slice(0, 10) < TODAY();
    const info = `<div class="s-card card-pad"><span class="badge b-brand no-dot">${esc(L(c.title))}</span><h1 class="st-h1 mt-8">${esc(L(a.title))}</h1><p class="muted">${esc(L(a.desc))}</p>
      <div class="row wrap gap-6"><span class="tag">${ic('calendar').replace('<svg', '<svg style="width:13px;height:13px;vertical-align:-2px"')} ${tt('التسليم', 'Due')} ${App.datetime(a.due)}</span><span class="tag">${a.marks} ${tt('درجات', 'marks')}</span>${!sub ? (overdue ? UI.badge('late', tt('فات الميعاد', 'Past due')) : UI.badge(left <= 3 ? 'late' : 'upcoming', left === 0 ? tt('آخر يوم النهارده', 'Due today') : tt(`باقي ${left} يوم`, `${left} days left`))) : ''}</div></div>`;
    let body;
    if (sub) {
      body = `<div class="s-card card-pad">${ASG.just ? UI.alert('success', tt('الواجب اتسلّم ✅', 'Assignment submitted ✅'), `<span class="small">${tt('هيوصلك إشعار أول ما المدرس يصحح.', 'You’ll be notified once it’s graded.')}</span>`) + '<div class="mt-16"></div>' : ''}
        <div class="row between wrap"><b>${tt('تسليمك', 'Your submission')}</b>${UI.badge(sub.status)}</div>
        <dl class="kv mt-12"><dt>${tt('اتسلّم', 'Submitted')}</dt><dd>${App.datetime(sub.at)}</dd>${sub.files ? `<dt>${tt('الصور', 'Photos')}</dt><dd>${sub.files}</dd>` : ''}${sub.status === 'graded' ? `<dt>${tt('الدرجة', 'Grade')}</dt><dd><b class="num" style="font-size:18px">${sub.grade}/${a.marks}</b></dd><dt>${tt('ملاحظة المدرس', 'Teacher feedback')}</dt><dd>${esc(L(sub.feedback) || '—')}</dd>` : `<dt>${tt('الدرجة', 'Grade')}</dt><dd class="muted">${tt('في انتظار التصحيح', 'Awaiting grading')}</dd>`}</dl>
        ${sub.text ? `<div class="st-pay-detail" style="white-space:pre-wrap">${esc(sub.text)}</div>` : ''}
        ${sub.files ? `<div class="row wrap mt-12">${Array.from({ length: sub.files }, (_, i) => `<div class="st-thumb" style="padding:6px"><span class="img">${ic('image')}</span><span class="small">IMG_${i + 1}.jpg</span></div>`).join('')}</div>` : ''}
        <div class="row wrap mt-16">${lessonRef ? `<a class="btn btn-brand" href="#/s/learn/${c.id}/${lessonRef.id}">${tt('رجوع للدرس', 'Back to lesson')}</a>` : ''}<a class="btn btn-ghost" href="#/s/dashboard">${tt('الرئيسية', 'Home')}</a></div></div>`;
    } else if (overdue) {
      body = `<div class="s-card card-pad">${UI.empty({ icon: 'clock', title: tt('ميعاد التسليم فات', 'The deadline has passed'), text: tt('التسليم المتأخر مقفول. لو عندك عذر كلّم المدرس أو المساعد.', 'Late submissions are closed. If you have an excuse, contact the teacher or assistant.'), action: `<button class="btn btn-wa" data-action="st-wa">${ic('whatsapp')}${tt('كلّم المساعد', 'Contact assistant')}</button>` })}</div>`;
    } else {
      const can = ASG.photos > 0 || ASG.text.trim().length >= 5;
      body = `<div class="s-card card-pad"><b class="mb-8" style="display:block">${tt('سلّم الحل', 'Hand in your work')}</b>
        <div class="row wrap mb-12" id="st-as-thumbs">${Array.from({ length: ASG.photos }, (_, i) => `<div class="st-thumb" style="padding:6px"><span class="img">${ic('image')}</span><span class="small">IMG_${i + 1}.jpg</span></div>`).join('')}</div>
        <button class="upload w-100" style="font:inherit" data-action="st-as-photo">${ic('upload')}<b style="display:block">${ASG.photos ? tt('ضيف صورة كمان', 'Add another photo') : tt('صوّر الحل وارفعه', 'Take a photo of your work')}</b><span class="small">${tt('JPG / PNG — لحد 5 صور (محاكاة، مفيش ملف حقيقي بيترفع)', 'JPG / PNG — up to 5 photos (simulated, no real upload)')}</span></button>
        <div class="field mt-16"><label>${tt('أو اكتب إجابتك', 'Or type your answer')}</label><textarea class="textarea" rows="5" data-change="st-as-text" placeholder="${tt('اكتب هنا…', 'Write here…')}">${esc(ASG.text)}</textarea></div>
        <button class="btn btn-brand btn-block st-btn-lg" id="st-as-btn" data-action="st-as-submit" ${can ? '' : 'disabled'}>${ic('send')}${tt('تسليم الواجب', 'Submit assignment')}</button>
        <p class="small muted text-center mt-8 mb-0">${tt('ارفع صورة أو اكتب إجابة عشان تقدر تسلّم.', 'Add a photo or an answer to submit.')}</p></div>`;
    }
    return { title: L(a.title), nav: 's-courses', html: page(`${backLink}<div class="grid-2" style="align-items:start">${info}${body}</div>`) };
  }, { layout: 'student', nav: 's-courses' });
  App.action('st-as-photo', () => { if (!ASG) return; if (ASG.photos >= 5) return UI.toast(tt('الحد الأقصى 5 صور', 'Maximum 5 photos'), 'warning'); ASG.photos++; UI.toast(tt('الصورة اترفعت (محاكاة)', 'Photo added (simulated)'), 'success'); App.rerender(); });
  App.change('st-as-text', (el) => { if (!ASG) return; ASG.text = el.value; const b = document.getElementById('st-as-btn'); if (b) b.disabled = !(ASG.photos > 0 || ASG.text.trim().length >= 5); });
  App.action('st-as-submit', (el) => {
    const s = ME(); const id = App.parse().path.split('/').pop(); const a = DB.assignment(id); if (!a || !ASG) return;
    btnBusy(el, tt('جاري التسليم…', 'Submitting…'));
    setTimeout(() => {
      App.state.submissions.push({ assignmentId: a.id, studentId: s.id, at: stamp(), status: 'submitted', grade: null, feedback: null, text: ASG.text.trim() || null, files: ASG.photos });
      const l = DB.lessons(a.courseId).find(x => x.assignmentId === a.id); if (l && enr(s, a.courseId)) markDone(s, a.courseId, l.id);
      ASG.just = true; App.save(); UI.toast(tt('الواجب اتسلّم ✅', 'Assignment submitted ✅'), 'success'); App.rerender();
    }, 700);
  });

  // =================================================================
  // SCHEDULE
  // =================================================================
  App.route('/s/schedule', () => {
    ensure();
    const s = ME(); const gids = studentGroupIds(s);
    const up = upcomingSessions(s, 10); const next = up.find(x => x.status !== 'cancelled');
    const hist = App.state.sessions.filter(x => x.status === 'completed' && x.attendance[s.id]).sort((a, b) => b.date.localeCompare(a.date));
    const rate = DB.attendanceRate(s.id);
    const cnt = (v) => hist.filter(x => x.attendance[s.id] === v).length;
    const nextCard = next ? (() => { const g = DB.group(next.groupId); const online = next.place === 'online'; const c = DB.center(next.place);
      return `<div class="st-hello" style="padding:20px"><small style="opacity:.85">${tt('الحصة الجاية', 'Next class')}</small><h1 style="font-size:22px;margin-top:4px">${whenLabel(next.date)} · ${App.time(next.time)}</h1><p>${esc(L(g.name))} · ${next.topic ? esc(L(next.topic)) : ''}</p>
        <div class="st-cont" style="cursor:default"><span class="st-play">${ic(online ? 'video' : 'map')}</span><div class="grow"><b style="display:block">${online ? tt('حصة لايف أونلاين', 'Online live class') : esc(L(c.name)) + ' · ' + esc(roomName(next.place, next.roomId))}</b><small style="opacity:.85">${online ? tt('رابط الدخول بيظهر قبل الحصة بـ 15 دقيقة', 'The join link appears 15 minutes before') : esc(L(c.address))}</small></div></div>
        <div class="row wrap mt-12" style="position:relative;z-index:1">${online ? `<button class="btn" style="background:#fff;color:var(--brand)" disabled>${ic('video')}${tt('ادخل الحصة', 'Join')}</button>` : `<a class="btn" style="background:#fff;color:var(--brand)" href="#/s/profile">${ic('qr')}${tt('كارنيه الحضور', 'Attendance card')}</a><button class="btn" style="background:rgba(255,255,255,.16);color:#fff" data-action="toast" data-msg="${tt('هيفتح الموقع على الخريطة (محاكاة)', 'Opens the location in Maps (simulated)')}">${ic('map')}${tt('الاتجاهات', 'Directions')}</button>`}<button class="btn" style="background:rgba(255,255,255,.16);color:#fff" data-action="toast" data-type="success" data-msg="${tt('اتضافت للتقويم (محاكاة)', 'Added to calendar (simulated)')}">${ic('calendar')}${tt('ضيف للتقويم', 'Add to calendar')}</button></div></div>`; })()
      : `<div class="s-card">${UI.empty({ icon: 'calendar', title: tt('مفيش حصص في جدولك', 'No classes on your schedule'), text: gids.length ? tt('مفيش حصص جاية الفترة دي.', 'No upcoming classes in this period.') : tt('انت مش مسجل في مجموعة سنتر أو لايف. الكورسات الأونلاين تقدر تذاكرها في أي وقت.', 'You’re not in a center or live group. Online courses can be studied anytime.'), action: `<a class="btn btn-brand" href="#/site/ahmed">${tt('شوف مجموعات المدرس', 'See the teacher’s groups')}</a>` })}</div>`;
    const upList = up.length ? `<ul class="st-list">${up.map(x => { const g = DB.group(x.groupId); const cancel = x.status === 'cancelled';
      return `<li><span class="st-date ${cancel ? 'cancel' : ''}"><small>${App.weekday(x.date)}</small><b>${x.date.slice(8)}</b></span><div class="grow"><b style="${cancel ? 'text-decoration:line-through;color:var(--s-muted)' : ''}">${App.time(x.time)} · ${esc(L(g.name))}</b><div class="row wrap gap-6 mt-4">${UI.placeChip(x.place)}${x.roomId ? `<span class="tag">${esc(roomName(x.place, x.roomId))}</span>` : ''}<span class="small muted">${Math.round(x.dur / 60 * 10) / 10} ${tt('ساعة', 'h')}</span></div></div>${cancel ? UI.badge('cancelled', tt('اتلغت', 'Cancelled')) : x.date === TODAY() ? UI.badge('upcoming', tt('النهارده', 'Today')) : UI.badge('scheduled')}</li>`; }).join('')}</ul>` : miniEmpty('calendar', tt('مفيش حصص جاية', 'No upcoming classes'));
    const table = UI.table({ cols: [
      { label: tt('التاريخ', 'Date'), main: true, render: x => `<b>${App.weekday(x.date)} ${App.dateShort(x.date)}</b>` },
      { label: tt('المجموعة', 'Group'), render: x => esc(L(DB.group(x.groupId).name)) },
      { label: tt('المكان', 'Place'), render: x => UI.placeChip(x.place) },
      { label: tt('الموضوع', 'Topic'), render: x => x.topic ? esc(L(x.topic)) : '—' },
      { label: tt('الحالة', 'Status'), render: x => UI.badge(x.attendance[s.id]) },
    ], rows: hist, empty: miniEmpty('check-square', tt('لسه مفيش سجل حضور — الحضور بيتسجل في حصص السنتر واللايف.', 'No attendance records yet — attendance is taken in center and live classes.')) });
    return { title: tt('الجدول', 'Schedule'), html: page(`${head(tt('الجدول والحضور', 'Schedule & attendance'), tt('مواعيد حصصك وسجل حضورك.', 'Your class times and attendance record.'))}
      <div class="grid-2" style="align-items:start"><div>${nextCard}</div>
        <div class="s-card card-pad"><div class="row between"><b>${tt('نسبة حضورك', 'Your attendance rate')}</b><span class="st-big-num" style="color:${rate == null ? 'var(--s-muted)' : rate >= 80 ? 'var(--success)' : rate >= 60 ? 'var(--warning)' : 'var(--danger)'}">${rate == null ? '—' : rate + '%'}</span></div>
          <div class="mt-8">${UI.progress(rate || 0, rate >= 80 ? 'success' : rate >= 60 ? 'warning' : 'danger')}</div>
          <div class="st-kpis mt-16" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[['present', cnt('present')], ['late', cnt('late')], ['absent', cnt('absent')], ['excused', cnt('excused')]].map(([k, n]) => `<div class="text-center"><b class="num" style="font-size:20px;display:block">${n}</b>${UI.badge(k)}</div>`).join('')}</div>
          <div class="st-demo-note mt-16">${ic('info')}<span>${tt('مشاهدة الفيديوهات أونلاين مش بتتحسب حضور. الحضور بيتسجل بس في حصص السنتر (بالكارنيه) والحصص اللايف.', 'Watching videos online doesn’t count as attendance. Attendance is only recorded in center classes (with your card) and live sessions.')}</span></div></div></div>
      ${sec('calendar', tt('الحصص الجاية', 'Upcoming classes'))}<div class="s-card">${upList}</div>
      ${sec('check-square', tt('سجل الحضور', 'Attendance history'))}<div class="s-card">${table}</div>`) };
  }, { layout: 'student', nav: 's-schedule' });

  // =================================================================
  // CODES
  // =================================================================
  const CODE_RE = /^FSL-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
  const findCode = (code) => { for (const b of App.state.codeBatches) { const c = b.codes.find(x => x.code === code); if (c) return { b, c }; } return null; };
  /** redeem(code, {courseId}) → {ok, msg, kind, courseId, tx} — mutates state on success */
  const redeem = (raw, opts = {}) => {
    const s = ME(); const code = digits(String(raw || '')).toUpperCase().replace(/\s+/g, '').replace(/[–—]/g, '-');
    const fail = (msg, kind = 'error') => ({ ok: false, msg, kind });
    if (!code) return fail(tt('اكتب الكود الأول.', 'Enter a code first.'), 'empty');
    if (!CODE_RE.test(code)) return fail(tt('شكل الكود مش صح. الكود بيكون كده: FSL-XXXX-XXXX', 'Invalid format. Codes look like FSL-XXXX-XXXX'), 'format');
    const f = findCode(code);
    if (!f) return fail(tt('الكود ده مش موجود. اتأكد من الحروف والأرقام (مثلاً O و 0).', 'This code doesn’t exist. Check letters vs numbers (e.g. O vs 0).'), 'unknown');
    const { b, c } = f;
    if (c.status === 'used') return c.usedBy === s.id ? fail(tt(`انت فعّلت الكود ده قبل كده يوم ${App.dateShort(c.usedAt)}.`, `You already redeemed this code on ${App.dateShort(c.usedAt)}.`), 'used-self') : fail(tt('الكود ده اتستخدم قبل كده من حساب تاني. لو لسه شاريه، كلّم المكان اللي اشتريته منه أو المدرس.', 'This code was already used by another account. If you just bought it, contact the seller or your teacher.'), 'used');
    if (c.status === 'disabled' || b.status === 'disabled') return fail(tt('الكود ده متوقف من المدرس (غالبًا اتسرّب). كلّم المكان اللي اشتريته منه.', 'This code was disabled by the teacher (likely leaked). Contact where you bought it.'), 'disabled');
    if (c.status === 'expired' || b.status === 'expired' || (b.expires && b.expires < TODAY())) return fail(tt(`صلاحية الكود انتهت يوم ${App.dateShort(b.expires)}.`, `This code expired on ${App.dateShort(b.expires)}.`), 'expired');
    const tg = b.target; let tx = null; let msg;
    if (tg.type === 'wallet') {
      s.wallet = (s.wallet || 0) + b.value;
      s.walletMoves = s.walletMoves || []; s.walletMoves.push({ date: stamp(), type: 'topup', amount: b.value, method: 'code', ref: code, note: B('شحن بكود — ' + b.name.ar, 'Top-up by code — ' + b.name.en) });
      msg = tt(`اتشحنت محفظتك بـ ${App.money(b.value)} — رصيدك دلوقتي ${App.money(s.wallet)}.`, `Your wallet was topped up with ${App.money(b.value)} — balance is now ${App.money(s.wallet)}.`);
    } else {
      const course = DB.course(tg.courseId);
      if (opts.courseId && opts.courseId !== tg.courseId) return fail(tt(`الكود ده خاص بـ «${esc(L(course.title))}» مش الكورس ده. فعّله من صفحة المدفوعات.`, `This code is for “${esc(L(course.title))}”, not this course. Redeem it from Payments.`), 'mismatch');
      if (tg.type === 'lecture') {
        const l = DB.lesson(tg.courseId, tg.lessonId);
        if (lessonOpen(s, course, l) && !l.free) return fail(tt('المحاضرة دي مفتوحة عندك بالفعل — الكود متستخدمش ولسه صالح.', 'You already have this lecture — the code wasn’t used and is still valid.'), 'owned');
        tx = addTx({ courseId: tg.courseId, lessonId: tg.lessonId, amount: b.value, method: 'code', status: 'paid', code, note: B('كود محاضرة — ' + l.title.ar, 'Lecture code — ' + l.title.en) });
        msg = tt(`تم فتح «${esc(L(l.title))}» 🎉`, `“${esc(L(l.title))}” is unlocked 🎉`);
      } else {
        const d = dueOf(s, tg.courseId);
        if (tg.type === 'course' && d && d.status === 'paid') return fail(tt('انت مشترك بالفعل في الكورس ده ومدفوع بالكامل — الكود متستخدمش ولسه صالح.', 'You’re already fully enrolled in this course — the code wasn’t used and is still valid.'), 'owned');
        ensureEnrollment(s, tg.courseId);
        tx = addTx({ courseId: tg.courseId, amount: b.value, method: 'code', status: 'paid', code, period: tg.type === 'month' ? TODAY().slice(0, 7) : undefined });
        msg = tt(`تم تفعيل «${esc(L(course.title))}» 🎉`, `“${esc(L(course.title))}” is activated 🎉`);
      }
    }
    c.status = 'used'; c.usedBy = s.id; c.usedAt = stamp();
    teacherNotif(B(`${s.name.ar} فعّل الكود ${code} (${b.name.ar})`, `${s.name.en} redeemed code ${code} (${b.name.en})`), '#/t/payments?tab=codes');
    App.save();
    return { ok: true, msg, kind: tg.type, courseId: tg.courseId, lessonId: tg.lessonId, tx };
  };
  // expose for the smoke test / other views
  App.stRedeem = redeem;

  let REDEEM_MSG = null;
  App.action('st-redeem', () => {
    const inp = document.getElementById('st-code'); const val = inp ? inp.value : '';
    const btn = document.querySelector('[data-action="st-redeem"]'); btnBusy(btn, '');
    setTimeout(() => {
      const r = redeem(val); REDEEM_MSG = { ok: r.ok, msg: r.msg, val: r.ok ? '' : val, courseId: r.courseId, lessonId: r.lessonId, kind: r.kind };
      UI.toast(r.ok ? tt('الكود اتفعّل ✅', 'Code redeemed ✅') : tt('الكود مش شغال', 'Code not accepted'), r.ok ? 'success' : 'error'); App.rerender();
      setTimeout(() => { const i = document.getElementById('st-code'); if (i && !r.ok) i.focus(); }, 30);
    }, 600);
  });
  const redeemBox = () => {
    const m = REDEEM_MSG; const go = m && m.ok && m.courseId ? `<a class="btn btn-sm btn-brand" href="#/s/learn/${m.courseId}/${m.lessonId || (DB.lessons(m.courseId)[0] || {}).id}">${tt('افتح الكورس', 'Open course')}</a>` : '';
    return `<div class="s-card card-pad" id="redeem"><div class="row mb-12"><span class="st-tile p-0"><span class="st-ic">${ic('ticket')}</span></span><div><b>${tt('فعّل كود', 'Redeem a code')}</b><div class="small muted">${tt('كود من السنتر أو المكتبة — بيفتح كورس أو محاضرة أو بيشحن المحفظة.', 'A code from the center or a bookshop — unlocks a course or lecture, or tops up your wallet.')}</div></div></div>
      <div class="st-redeem"><input class="input" id="st-code" placeholder="FSL-XXXX-XXXX" value="${esc(m && m.val || '')}" data-enter="st-redeem" autocomplete="off" spellcheck="false"><button class="btn btn-brand" data-action="st-redeem">${tt('فعّل', 'Redeem')}</button></div>
      ${m ? `<div class="st-msg">${m.ok ? UI.alert('success', tt('تم بنجاح', 'Success'), `<span class="small">${m.msg}</span>`, go) : UI.alert('danger', tt('الكود مش شغال', 'Code not accepted'), `<span class="small">${m.msg}</span>`)}</div>` : ''}
      <p class="small muted mt-8 mb-0">${tt('للتجربة:', 'Demo:')} <button class="link-btn small mono" data-action="st-code-fill" data-v="FSL-DEMO-2026">FSL-DEMO-2026</button> ${tt('بيفتح مراجعة التفاضل', 'unlocks Calculus Revision')}</p></div>`;
  };
  App.action('st-code-fill', (el) => { const i = document.getElementById('st-code'); if (i) { i.value = el.dataset.v; i.focus(); } });

  // =================================================================
  // PAYMENTS
  // =================================================================
  const txStatusBadge = (t) => t.status === 'pending' ? pendingBadge() : UI.badge(t.status);
  App.route('/s/payments', (ctx) => {
    ensure();
    const s = ME(); const dues = DB.dues(s.id);
    const sum = (k) => dues.reduce((a, d) => a + d[k], 0);
    const txs = DB.tx({ studentId: s.id }).slice().sort((a, b) => b.date.localeCompare(a.date));
    const rcpts = App.state.receipts.filter(r => r.studentId === s.id).sort((a, b) => b.date.localeCompare(a.date));
    const moves = (s.walletMoves || []).slice().sort((a, b) => b.date.localeCompare(a.date));
    const dueRows = dues.length ? dues.map(d => {
      const pct = d.required ? Math.min(100, d.paid / d.required * 100) : 0;
      const act = d.status === 'paid' ? UI.badge('paid') : d.status === 'pending' ? `<a class="btn btn-outline btn-sm" href="#/s/receipt/${(txs.find(t => t.courseId === d.courseId && t.status === 'pending') || {}).id}">${ic('clock')}${tt('قيد المراجعة', 'Under review')}</a>` : d.status === 'refunded' ? `<a class="btn btn-outline btn-sm" href="#/s/checkout/${d.courseId}">${tt('اشترك تاني', 'Re-enroll')}</a>` : `<a class="btn btn-brand btn-sm" href="#/s/checkout/${d.courseId}">${ic('card')}${tt('ادفع', 'Pay')} ${App.money(d.remaining)}</a>`;
      return `<li style="flex-wrap:wrap"><span class="st-tile p-0"><span class="st-ic">${ic(d.course.icon || 'book')}</span></span><div class="grow" style="min-width:180px"><div class="row between wrap"><b>${esc(L(d.course.title))}</b>${d.status === 'pending' ? pendingBadge() : UI.badge(d.status)}</div>
        <div class="small muted">${UI.saleTypeLabel(d.course.saleType)} · ${tt('المطلوب', 'Required')} ${App.money(d.required)} · ${tt('المدفوع', 'Paid')} ${App.money(d.paid)}${d.pending ? ' · ' + tt('قيد المراجعة', 'Under review') + ' ' + App.money(d.pending) : ''}${d.refunded ? ' · ' + tt('مسترد', 'Refunded') + ' ' + App.money(d.refunded) : ''}</div>
        <div class="mt-4">${UI.progress(pct, d.status === 'paid' ? 'success' : '')}</div></div><div>${act}</div></li>`;
    }).join('') : '';
    const txTable = UI.table({ cols: [
      { label: tt('العملية', 'Transaction'), main: true, render: t => { const c = DB.course(t.courseId); const l = t.lessonId ? DB.lesson(t.courseId, t.lessonId) : null; return `<div><b>${esc(L(c.title))}</b><small class="muted" style="display:block">${l ? esc(L(l.title)) + ' · ' : ''}<span class="mono">${t.id}</span>${t.period ? ' · ' + UI.monthLabel(t.period) : ''}</small></div>`; } },
      { label: tt('التاريخ', 'Date'), render: t => App.datetime(t.date) },
      { label: tt('الطريقة', 'Method'), render: t => UI.method(t.method) },
      { label: tt('المبلغ', 'Amount'), render: t => `<b class="num" style="${t.status === 'refunded' ? 'color:#6D28D9' : t.status === 'failed' ? 'color:var(--s-muted);text-decoration:line-through' : ''}">${t.status === 'refunded' ? '−' : ''}${App.money(t.amount)}</b>` },
      { label: tt('الحالة', 'Status'), render: t => txStatusBadge(t) },
      { label: '', render: t => `<a class="btn btn-ghost btn-sm" href="#/s/receipt/${t.id}">${ic('receipt')}${tt('إيصال', 'Receipt')}</a>` },
    ], rows: txs, empty: miniEmpty('receipt', tt('لسه مفيش عمليات دفع', 'No transactions yet')) });
    return { title: tt('المدفوعات', 'Payments'), html: page(`${head(tt('المدفوعات', 'Payments'), tt('مستحقاتك، محفظتك، وكل عمليات الدفع.', 'Your dues, wallet and every payment.'))}
      <div class="st-kpis">
        <div class="s-card st-kpi"><small>${tt('المطلوب', 'Required')}</small><b>${App.money(sum('required'))}</b></div>
        <div class="s-card st-kpi"><small>${tt('المدفوع', 'Paid')}</small><b style="color:var(--success)">${App.money(sum('paid'))}</b></div>
        <div class="s-card st-kpi"><small>${tt('قيد المراجعة', 'Under review')}</small><b style="color:var(--warning)">${App.money(sum('pending'))}</b></div>
        <div class="s-card st-kpi"><small>${tt('المتبقي', 'Remaining')}</small><b style="color:${sum('remaining') ? 'var(--danger)' : 'inherit'}">${App.money(sum('remaining'))}</b></div>
      </div>
      <p class="small muted mt-8">${ic('info').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('المبالغ اللي قيد المراجعة مش بتتحسب مدفوعة غير لما المدرس أو المساعد يأكدها.', 'Amounts under review don’t count as paid until the teacher or assistant confirms them.')}</p>
      <div class="grid-2 mt-16" style="align-items:start">
        <div class="col gap-16"><div class="st-wallet"><small>${tt('رصيد المحفظة', 'Wallet balance')}</small><div class="st-big-num mt-4">${App.money(s.wallet || 0)}</div><small style="display:block;margin-top:6px">${tt('اشحن بكود من السنتر أو المكتبة، وادفع بيها أي محاضرة أو كورس.', 'Top up with a center/bookshop code and pay for any lecture or course.')}</small>
          <div class="row wrap mt-12"><button class="btn btn-sm" style="background:#fff;color:#0F172A" data-action="st-code-focus">${ic('ticket')}${tt('اشحن بكود', 'Top up with code')}</button><button class="btn btn-sm" style="background:rgba(255,255,255,.14);color:#fff" data-action="toast" data-msg="${tt('الشحن النقدي متاح في سنتر النور والأوائل مع المساعد', 'Cash top-up is available at Al-Nour and Al-Awael with the assistant')}">${ic('cash')}${tt('شحن نقدي', 'Cash top-up')}</button></div></div>
          ${redeemBox()}</div>
        <div class="s-card p-0" style="overflow:hidden"><div class="card-head"><h3>${tt('حركة المحفظة', 'Wallet activity')}</h3></div>${moves.length ? `<ul class="st-list">${moves.map(m => `<li><span class="st-tile p-0"><span class="st-ic ${m.amount > 0 ? 'ok' : ''}">${ic(m.amount > 0 ? 'plus' : 'card')}</span></span><div class="grow"><b class="small" style="display:block">${esc(L(m.note) || (m.amount > 0 ? tt('شحن', 'Top-up') : tt('شراء', 'Purchase')))}</b><small class="muted">${App.datetime(m.date)}${m.ref ? ` · <span class="mono">${esc(m.ref)}</span>` : ''}</small></div><b class="num" style="color:${m.amount > 0 ? 'var(--success)' : 'var(--s-text)'}">${m.amount > 0 ? '+' : '−'}${App.money(Math.abs(m.amount))}</b></li>`).join('')}</ul>` : miniEmpty('wallet', tt('مفيش حركات على المحفظة لسه', 'No wallet activity yet'))}</div>
      </div>
      ${sec('book', tt('مستحقات الكورسات', 'Course dues'))}<div class="s-card">${dueRows ? `<ul class="st-list">${dueRows}</ul>` : miniEmpty('book', tt('مش مشترك في كورسات لسه', 'Not enrolled in any course yet'), `<a class="btn btn-sm btn-brand" href="#/site/ahmed">${tt('تصفح الكورسات', 'Browse courses')}</a>`)}</div>
      ${rcpts.length ? `${sec('image', tt('إيصالات التحويل', 'Transfer receipts'))}<div class="s-card"><ul class="st-list">${rcpts.map(r => `<li><span class="st-tile p-0"><span class="st-ic ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'danger' : 'warn'}">${ic('image')}</span></span><div class="grow"><b>${UI.methodLabel(r.method)} · ${App.money(r.amount)}</b><small class="muted" style="display:block"><span class="mono">${r.id}</span> · ${App.datetime(r.date)} · ${esc(L(DB.course(r.courseId).title))}</small>${r.status === 'rejected' && r.reason ? `<small style="color:var(--danger);display:block">${tt('السبب', 'Reason')}: ${esc(L(r.reason))}</small>` : ''}${r.status === 'pending' ? `<small class="muted" style="display:block">${tt('المساعد بيراجع الإيصال — عادةً خلال ساعات.', 'The assistant is reviewing it — usually within hours.')}</small>` : ''}</div>${r.status === 'pending' ? pendingBadge() : UI.badge(r.status)}${r.txId ? `<a class="btn btn-ghost btn-sm" href="#/s/receipt/${r.txId}">${ic('eye')}</a>` : ''}</li>`).join('')}</ul></div>` : ''}
      ${sec('receipt', tt('سجل العمليات', 'Transaction history'))}<div class="s-card">${txTable}</div>`),
      after(root, c) { if (c.query.focus === 'redeem') { const el = document.getElementById('redeem'); if (el) { el.scrollIntoView({ block: 'center' }); const i = document.getElementById('st-code'); i && i.focus(); } } } };
  }, { layout: 'student', nav: 's-payments' });
  App.action('st-code-focus', () => { const el = document.getElementById('redeem'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); const i = document.getElementById('st-code'); i && setTimeout(() => i.focus(), 300); });

  // =================================================================
  // CHECKOUT
  // =================================================================
  let CO = null;
  const coupons = () => App.state.coupons || [];
  const checkoutInfo = (s, c, l) => {
    const d = dueOf(s, c.id); const a = access(s, c.id);
    let base, label, kind;
    if (l) { base = lessonPrice(c, l); label = L(l.title); kind = 'lecture'; }
    else if (c.saleType === 'monthly') { base = (d && ['partial', 'unpaid'].includes(d.status) && d.remaining) ? d.remaining : c.price; label = tt(`اشتراك شهر ${UI.monthLabel(TODAY().slice(0, 7))}`, `${UI.monthLabel(TODAY().slice(0, 7))} subscription`); kind = 'month'; }
    else if (d && ['partial', 'unpaid'].includes(d.status) && d.remaining > 0) { base = d.remaining; label = d.status === 'partial' ? tt('باقي المبلغ', 'Remaining balance') : tt('الكورس كامل', 'Full course'); kind = 'rest'; }
    else { base = c.price; label = c.saleType === 'perLecture' ? tt('المراجعة كاملة', 'Full pack') : tt('الكورس كامل', 'Full course'); kind = 'course'; }
    const cpOk = kind === 'course' || kind === 'month'; const cp = cpOk && CO && CO.coupon ? coupons().find(x => x.code === CO.coupon) : null;
    const disc = cp ? Math.min(base, cp.pct ? Math.round(base * cp.pct / 100) : cp.amount || 0) : 0;
    return { base, label, kind, disc, total: base - disc, cp, a, d, cpOk };
  };
  App.route('/s/checkout/:courseId', (ctx) => {
    ensure();
    const s = ME(); const c = DB.course(ctx.params.courseId);
    if (!c || c.status !== 'published') return { nav: 's-payments', html: page(`<div class="s-card">${UI.empty({ icon: 'card', title: tt('الكورس ده مش متاح للشراء', 'This course isn’t available for purchase'), action: `<a class="btn btn-brand" href="#/s/courses">${tt('كورساتي', 'My courses')}</a>` })}</div>`) };
    const l = ctx.query.lesson ? DB.lesson(c.id, ctx.query.lesson) : null;
    const key = s.id + c.id + (l ? l.id : '');
    if (!CO || CO.key !== key) CO = { key, method: ctx.query.method || 'card', coupon: null, couponErr: null, uploaded: false, codeMsg: null, fawryRef: null };
    if (ctx.query.method && CO._qm !== ctx.query.method) { CO.method = ctx.query.method; CO._qm = ctx.query.method; }
    const info = checkoutInfo(s, c, l);
    // already owned states
    const owned = l ? lessonOpen(s, c, l) && !l.free : info.a === 'active';
    if (owned) return { title: tt('الدفع', 'Checkout'), nav: 's-payments', html: page(`<div class="state-page" style="min-height:55vh"><div class="state-box"><div class="state-ic" style="background:var(--success-bg);color:var(--success)">${ic('check-circle')}</div><h1>${tt('انت مشترك بالفعل', 'You already have access')}</h1><p>${tt('مفيش حاجة تدفعها هنا — المحتوى مفتوح عندك.', 'Nothing to pay here — the content is already unlocked.')}</p><a class="btn btn-brand st-btn-lg" href="#/s/learn/${c.id}/${l ? l.id : (enr(s, c.id) || {}).lastLesson || DB.lessons(c.id)[0].id}">${ic('play')}${tt('افتح', 'Open')}</a></div></div>`) };
    const walletOk = (s.wallet || 0) >= info.total;
    const methods = [
      ['card', 'card', tt('بطاقة بنكية', 'Bank card'), tt('فيزا / ماستركارد / ميزة', 'Visa / Mastercard / Meeza')],
      ['fawry', 'receipt', tt('فوري', 'Fawry'), tt('ادفع في أي منفذ فوري', 'Pay at any Fawry outlet')],
      ['instapay', 'zap', 'InstaPay', tt('حوّل وارفع الإيصال', 'Transfer & upload receipt')],
      ['vodafone', 'phone', tt('فودافون كاش', 'Vodafone Cash'), tt('حوّل وارفع الإيصال', 'Transfer & upload receipt')],
      ['code', 'ticket', tt('كود شحن', 'Top-up code'), tt('كود من السنتر أو المكتبة', 'From the center or a bookshop')],
      ['wallet', 'wallet', tt('المحفظة', 'Wallet'), walletOk ? tt(`رصيدك ${App.money(s.wallet || 0)}`, `Balance ${App.money(s.wallet || 0)}`) : tt(`رصيدك ${App.money(s.wallet || 0)} — مش كفاية`, `Balance ${App.money(s.wallet || 0)} — not enough`)],
    ];
    const mcard = ([k, icn, name, sub]) => { const dis = k === 'wallet' && !walletOk; return `<div class="radio-card ${CO.method === k ? 'active' : ''} ${dis ? 'st-disabled-card' : ''}" ${dis ? `data-action="toast" data-type="warning" data-msg="${tt(`رصيد المحفظة ${App.money(s.wallet || 0)} أقل من المطلوب ${App.money(info.total)}. اشحن بكود الأول.`, `Wallet balance ${App.money(s.wallet || 0)} is less than ${App.money(info.total)}. Top up with a code first.`)}"` : `data-action="st-co-method" data-m="${k}"`} role="radio" aria-checked="${CO.method === k}"><span class="rc-ic">${ic(icn)}</span><div><b style="display:block;font-size:14px">${name}</b><small class="muted">${sub}</small></div></div>`; };
    const handle = CO.method === 'vodafone' ? '01000000101' : 'mr.ahmed@instapay';
    let detail = '';
    if (CO.method === 'card') detail = `<form data-submit="st-co-card" novalidate>
        <div class="st-demo-note mb-12">${ic('alert')}<span>${tt('نموذج تجريبي فقط — متكتبش بيانات بطاقة حقيقية. أي رقم ينفع، والرقم اللي آخره 0000 بيحاكي رفض البنك.', 'Test form only — do not enter a real card. Any number works; a number ending in 0000 simulates a bank decline.')}</span></div>
        <div class="field" data-f="name"><label>${tt('الاسم على البطاقة', 'Name on card')}</label><input class="input" name="name" autocomplete="off"><span class="err">${tt('اكتب الاسم', 'Enter the name')}</span></div>
        <div class="field" data-f="num"><label>${tt('رقم البطاقة (تجريبي)', 'Card number (test)')}</label><input class="input" name="num" inputmode="numeric" autocomplete="off" style="direction:ltr;text-align:start" placeholder="•••• •••• •••• ••••"><span class="err">${tt('رقم البطاقة لازم يكون 16 رقم', 'Card number must be 16 digits')}</span></div>
        <div class="form-grid" style="gap:0 12px"><div class="field" data-f="exp"><label>${tt('تاريخ الانتهاء', 'Expiry')}</label><input class="input" name="exp" autocomplete="off" style="direction:ltr;text-align:start" placeholder="MM/YY"><span class="err">${tt('بالشكل MM/YY', 'Use MM/YY')}</span></div><div class="field" data-f="cvv"><label>CVV</label><input class="input" name="cvv" inputmode="numeric" autocomplete="off" maxlength="4" style="direction:ltr;text-align:start" placeholder="•••"><span class="err">${tt('3 أو 4 أرقام', '3 or 4 digits')}</span></div></div>
        <button class="btn btn-brand btn-block st-btn-lg" type="submit">${ic('lock')}${tt('ادفع', 'Pay')} ${App.money(info.total)}</button></form>`;
    else if (CO.method === 'fawry') detail = `<p class="small muted">${tt('هنطلعلك رقم مرجعي، روح أي منفذ فوري (سوبر ماركت، صيدلية، كشك) وقول «مدفوعات فَصْل» وادّيله الرقم. الكورس بيتفتح تلقائي بعد الدفع.', 'We’ll generate a reference number. Go to any Fawry outlet (supermarket, pharmacy, kiosk), ask for “Fasl payments” and give them the number. The course unlocks automatically after payment.')}</p>
        <button class="btn btn-brand btn-block st-btn-lg" data-action="st-co-fawry">${ic('hash')}${tt('اطلع رقم فوري', 'Get Fawry reference')} · ${App.money(info.total)}</button>`;
    else if (CO.method === 'instapay' || CO.method === 'vodafone') detail = `<ol class="small" style="padding-inline-start:18px;margin:0 0 12px">
          <li>${tt(`حوّل <b>${App.money(info.total)}</b> بالظبط على:`, `Transfer exactly <b>${App.money(info.total)}</b> to:`)}</li></ol>
        <div class="st-handle mb-12"><div><small class="muted" style="display:block">${CO.method === 'vodafone' ? tt('محفظة فودافون كاش', 'Vodafone Cash wallet') : tt('عنوان InstaPay', 'InstaPay address')} · ${esc(L(T1().name))}</small><b>${handle}</b></div><button class="btn btn-outline btn-sm" data-action="copy" data-text="${handle}">${ic('copy')}${tt('نسخ', 'Copy')}</button></div>
        <ol class="small" start="2" style="padding-inline-start:18px;margin:0 0 8px"><li>${tt('صوّر إيصال التحويل وارفعه هنا واكتب اسم المحوِّل.', 'Screenshot the transfer receipt, upload it here and enter the sender name.')}</li></ol>
        <form data-submit="st-co-receipt" novalidate>
          ${CO.uploaded ? `<div class="st-thumb mb-12"><span class="img">${ic('image')}</span><div class="grow"><b class="small">Screenshot_${TODAY().replace(/-/g, '')}.jpg</b><div class="small muted">${tt('اترفع (محاكاة) · 248 KB', 'Uploaded (simulated) · 248 KB')}</div></div><button type="button" class="btn btn-ghost btn-sm" data-action="st-co-upload" data-rm="1">${ic('trash')}</button></div>`
            : `<button type="button" class="upload w-100 mb-12" style="font:inherit" data-action="st-co-upload">${ic('upload')}<b style="display:block">${tt('ارفع صورة الإيصال', 'Upload receipt screenshot')}</b><span class="small">${tt('JPG أو PNG (محاكاة)', 'JPG or PNG (simulated)')}</span></button>`}
          <div class="field" data-f="sender"><label>${tt('اسم المحوِّل أو رقمه', 'Sender name or number')}</label><input class="input" name="sender" value="${esc(CO.sender || '')}" placeholder="${CO.method === 'vodafone' ? '01xxxxxxxxx' : tt('زي ما ظاهر في الإيصال', 'As shown on the receipt')}"><span class="err">${tt('اكتب اسم المحوِّل', 'Enter the sender name')}</span></div>
          <div class="field" data-f="up"><span class="err">${tt('ارفع صورة الإيصال الأول', 'Upload the receipt screenshot first')}</span></div>
          <button class="btn btn-brand btn-block st-btn-lg" type="submit">${ic('send')}${tt('ابعت للمراجعة', 'Send for review')}</button></form>`;
    else if (CO.method === 'code') detail = `<div class="st-redeem"><input class="input" id="st-co-code" placeholder="FSL-XXXX-XXXX" data-enter="st-co-code" autocomplete="off" spellcheck="false" value="${esc(CO.codeVal || '')}"><button class="btn btn-brand" data-action="st-co-code">${tt('فعّل', 'Redeem')}</button></div>
        ${CO.codeMsg ? `<div class="st-msg">${UI.alert(CO.codeMsg.ok ? 'success' : 'danger', CO.codeMsg.ok ? tt('تم', 'Done') : tt('الكود مش شغال', 'Code not accepted'), `<span class="small">${CO.codeMsg.msg}</span>`)}</div>` : ''}
        <p class="small muted mt-8 mb-0">${tt('كود الكورس بيفتحه على طول. كود شحن المحفظة بيضيف الرصيد وتقدر تدفع بيه بعدها.', 'A course code unlocks it directly. A wallet code adds balance you can then pay with.')} ${c.id === 'co2' && !l ? `· ${tt('للتجربة:', 'Demo:')} <button class="link-btn small mono" data-action="st-co-codefill">FSL-DEMO-2026</button>` : ''}</p>`;
    else if (CO.method === 'wallet') detail = walletOk ? `<div class="st-sum"><span>${tt('رصيدك الحالي', 'Current balance')}</span><b>${App.money(s.wallet)}</b></div><div class="st-sum"><span>${tt('بعد الدفع', 'After payment')}</span><b>${App.money(s.wallet - info.total)}</b></div><button class="btn btn-brand btn-block st-btn-lg mt-12" data-action="st-co-wallet">${ic('wallet')}${tt('ادفع من المحفظة', 'Pay from wallet')} · ${App.money(info.total)}</button>`
      : UI.alert('warning', tt('الرصيد مش كفاية', 'Insufficient balance'), `<span class="small">${tt('اشحن المحفظة بكود الأول.', 'Top up with a code first.')}</span>`);
    const cpBox = CO.method === 'code' ? '' : !info.cpOk ? `<p class="small muted mt-12 mb-0">${ic('percent').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('الكوبونات بتتطبق على الاشتراك الكامل بس — مش على المحاضرات الفردية أو باقي المبلغ.', 'Coupons apply to full enrollments only — not single lectures or remaining balances.')}</p>` : `<div class="mt-12">${info.cp ? `<div class="row between st-pay-detail" style="margin-top:0;padding:10px 12px"><span class="row gap-6">${ic('percent')}<b class="mono">${info.cp.code}</b><small class="muted">${info.cp.pct ? info.cp.pct + '%' : App.money(info.cp.amount)}</small></span><button class="link-btn small" data-action="st-co-coupon-rm">${tt('إزالة', 'Remove')}</button></div>`
      : `<div class="row gap-6"><input class="input" id="st-coupon" placeholder="${tt('كوبون خصم', 'Coupon code')}" data-enter="st-co-coupon" style="text-transform:uppercase" value="${esc(CO.couponVal || '')}"><button class="btn btn-outline" data-action="st-co-coupon">${tt('تطبيق', 'Apply')}</button></div>${CO.couponErr ? `<small style="color:var(--danger);display:block;margin-top:6px">${CO.couponErr}</small>` : `<small class="muted" style="display:block;margin-top:6px">${tt('جرّب', 'Try')} <span class="mono">SAVE10</span></small>`}`}</div>`;
    const pendingWarn = info.a === 'pending' ? UI.alert('warning', tt('عندك دفعة قيد المراجعة للكورس ده', 'You have a payment under review for this course'), `<span class="small">${tt('لو دفعت تاني ممكن تتحاسب مرتين. استنى التأكيد أو كلّم المساعد.', 'Paying again may charge you twice. Wait for confirmation or contact the assistant.')}</span>`, `<a class="btn btn-sm btn-outline" href="#/s/payments">${tt('المدفوعات', 'Payments')}</a>`) : '';
    return { title: tt('الدفع', 'Checkout'), nav: 's-payments', html: page(`${back(l ? `#/s/learn/${c.id}/${l.id}` : '#/s/payments', tt('رجوع', 'Back'))}${head(tt('إتمام الدفع', 'Checkout'), tt('اختار طريقة الدفع اللي تناسبك.', 'Choose how you’d like to pay.'))}
      ${pendingWarn ? `<div class="mb-16">${pendingWarn}</div>` : ''}
      <div class="split" style="align-items:start">
        <div class="s-card card-pad"><b class="mb-12" style="display:block">${tt('طريقة الدفع', 'Payment method')}</b><div class="radio-cards" role="radiogroup">${methods.map(mcard).join('')}</div>
          <div class="st-pay-detail">${detail}</div></div>
        <div class="s-card card-pad" style="position:sticky;top:80px"><b class="mb-12" style="display:block">${tt('ملخص الطلب', 'Order summary')}</b>
          <div class="row mb-12"><div style="width:96px;flex:none">${UI.courseCover(c).replace('font-size:15px', 'font-size:0')}</div><div class="grow"><b style="display:block">${esc(L(c.title))}</b><small class="muted">${esc(info.label)}</small></div></div>
          <div class="st-sum"><span>${l ? tt('سعر المحاضرة', 'Lecture price') : info.kind === 'rest' ? tt('المتبقي عليك', 'Your remaining balance') : tt('السعر', 'Price')}</span><span class="num">${App.money(info.base)}</span></div>
          ${info.disc ? `<div class="st-sum" style="color:var(--success)"><span>${tt('خصم', 'Discount')} (${info.cp.code})</span><span class="num">−${App.money(info.disc)}</span></div>` : ''}
          <div class="st-sum total"><span>${tt('الإجمالي', 'Total')}</span><span class="num">${App.money(info.total)}</span></div>
          ${cpBox}
          <div class="col gap-6 small muted mt-16">${[['shield-check', tt('مدفوعات آمنة — المنصة مش بتحتفظ ببيانات بطاقتك', 'Secure payments — the platform never stores your card')], ['refresh', tt('استرداد خلال 7 أيام لو مفتحتش أكتر من درسين', 'Refund within 7 days if you opened ≤ 2 lessons')], ['receipt', tt('إيصال إلكتروني بعد الدفع', 'E-receipt after payment')]].map(x => `<span class="row gap-6">${ic(x[0]).replace('<svg', '<svg style="width:15px;height:15px;flex:none"')}${x[1]}</span>`).join('')}</div>
        </div></div>`) };
  }, { layout: 'student', nav: 's-payments' });

  const coCtx = () => { const { path, query } = App.parse(); const cid = path.split('/').pop(); const c = DB.course(cid); const l = query.lesson ? DB.lesson(cid, query.lesson) : null; return { s: ME(), c, l }; };
  const grant = (s, c, l) => { if (!l) ensureEnrollment(s, c.id); };
  const purchaseNote = (c, l) => l ? B('شراء ' + l.title.ar + ' — ' + c.title.ar, 'Bought ' + l.title.en + ' — ' + c.title.en) : B('اشتراك ' + c.title.ar, 'Enrollment — ' + c.title.en);
  const useCoupon = (info, s, c) => { if (!info.cp || !info.disc) return; info.cp.uses = (info.cp.uses || 0) + 1; addTx({ courseId: c.id, amount: info.disc, method: 'coupon', status: 'paid', by: 'system', coupon: info.cp.code, note: B('خصم كوبون ' + info.cp.code, 'Coupon discount ' + info.cp.code) }, s); };
  App.action('st-co-method', (el) => { CO.method = el.dataset.m; App.rerender(); });
  App.action('st-co-coupon', () => {
    const v = (document.getElementById('st-coupon') || {}).value || ''; const code = v.trim().toUpperCase(); CO.couponVal = v;
    const cp = coupons().find(x => x.code === code);
    if (!code) CO.couponErr = tt('اكتب الكوبون', 'Enter a coupon');
    else if (!cp) CO.couponErr = tt('الكوبون ده مش موجود', 'Coupon not found');
    else if (cp.expires && cp.expires < TODAY()) CO.couponErr = tt('الكوبون انتهت صلاحيته', 'Coupon expired');
    else if (cp.limit && cp.uses >= cp.limit) CO.couponErr = tt('الكوبون خلص عدد استخداماته', 'Coupon usage limit reached');
    else { CO.coupon = cp.code; CO.couponErr = null; UI.toast(tt('تم تطبيق الخصم', 'Discount applied'), 'success'); }
    App.rerender();
  });
  App.action('st-co-coupon-rm', () => { CO.coupon = null; CO.couponVal = ''; App.rerender(); });
  App.action('st-co-upload', (el) => { const inp = document.querySelector('[name=sender]'); if (inp) CO.sender = inp.value; CO.uploaded = !el.dataset.rm; if (CO.uploaded) UI.toast(tt('الإيصال اترفع (محاكاة)', 'Receipt uploaded (simulated)'), 'success'); App.rerender(); });
  App.submit('st-co-card', (d, form) => {
    const num = digits(d.num).replace(/\D/g, ''); const exp = String(d.exp || '').trim(); const cvv = digits(d.cvv).replace(/\D/g, '');
    const okN = String(d.name || '').trim().length >= 2, okNum = num.length === 16, okE = /^(0[1-9]|1[0-2])\/\d{2}$/.test(exp), okC = /^\d{3,4}$/.test(cvv);
    setErr(form, 'name', okN ? '' : 'x'); setErr(form, 'num', okNum ? '' : 'x'); setErr(form, 'exp', okE ? '' : 'x'); setErr(form, 'cvv', okC ? '' : 'x');
    if (!(okN && okNum && okE && okC)) return;
    const { s, c, l } = coCtx(); const info = checkoutInfo(s, c, l);
    btnBusy(form.querySelector('button[type=submit]'), tt('جاري الدفع…', 'Processing…'));
    setTimeout(() => {
      if (num.endsWith('0000')) { const tx = addTx({ courseId: c.id, lessonId: l ? l.id : undefined, amount: info.total, method: 'card', status: 'failed', by: 'system', note: B('رفض البطاقة من البنك', 'Card declined by bank') }, s); App.save(); return App.go(`#/s/checkout-result?status=failed&tx=${tx.id}`); }
      grant(s, c, l); useCoupon(info, s, c);
      const tx = addTx({ courseId: c.id, lessonId: l ? l.id : undefined, amount: info.total, method: 'card', status: 'paid', by: 'system', coupon: info.cp ? info.cp.code : undefined }, s);
      teacherNotif(B(`دفعة ناجحة: ${s.name.ar} — ${info.total} ج.م (بطاقة)`, `Payment received: ${s.name.en} — EGP ${info.total} (card)`), '#/t/payments?tab=transactions');
      App.save(); CO = null; App.go(`#/s/checkout-result?status=success&tx=${tx.id}`);
    }, 1200);
  });
  App.action('st-co-fawry', (el) => {
    const { s, c, l } = coCtx(); const info = checkoutInfo(s, c, l); btnBusy(el, tt('جاري التجهيز…', 'Generating…'));
    setTimeout(() => {
      grant(s, c, l); useCoupon(info, s, c);
      const ref = String(7000000000 + Math.floor(Math.random() * 999999999));
      const tx = addTx({ courseId: c.id, lessonId: l ? l.id : undefined, amount: info.total, method: 'fawry', status: 'pending', by: 'system', ref, note: B('في انتظار الدفع في منفذ فوري', 'Awaiting payment at a Fawry outlet') }, s);
      App.save(); CO = null; App.go(`#/s/checkout-result?status=pending&tx=${tx.id}`);
    }, 700);
  });
  App.submit('st-co-receipt', (d, form) => {
    const okS = String(d.sender || '').trim().length >= 3; setErr(form, 'sender', okS ? '' : 'x'); setErr(form, 'up', CO.uploaded ? '' : 'x');
    if (!okS || !CO.uploaded) return;
    const { s, c, l } = coCtx(); const info = checkoutInfo(s, c, l); const method = CO.method;
    btnBusy(form.querySelector('button[type=submit]'), tt('جاري الإرسال…', 'Sending…'));
    setTimeout(() => {
      grant(s, c, l); useCoupon(info, s, c);
      const tx = addTx({ courseId: c.id, lessonId: l ? l.id : undefined, amount: info.total, method, status: 'pending', by: 'student' }, s);
      const rid = 'RC-' + nextNum(App.state.receipts, 'RC-');
      tx.receiptId = rid;
      App.state.receipts.push({ id: rid, txId: tx.id, studentId: s.id, courseId: c.id, amount: info.total, expected: info.total, method, sender: String(d.sender).trim(), ref: (method === 'vodafone' ? 'VC-' : 'IPN-') + Math.floor(10000000 + Math.random() * 89999999), date: tx.date, status: 'pending', duplicateOf: null });
      teacherNotif(B(`${s.name.ar} رفع إيصال ${method === 'vodafone' ? 'فودافون كاش' : 'InstaPay'} بـ ${info.total} ج.م — يحتاج مراجعة`, `${s.name.en} uploaded a ${method === 'vodafone' ? 'Vodafone Cash' : 'InstaPay'} receipt (EGP ${info.total}) — needs review`), '#/t/payments?tab=receipts');
      App.save(); CO = null; App.go(`#/s/checkout-result?status=pending&tx=${tx.id}`);
    }, 800);
  });
  App.action('st-co-codefill', () => { const i = document.getElementById('st-co-code'); if (i) { i.value = 'FSL-DEMO-2026'; i.focus(); } });
  App.action('st-co-code', () => {
    const { c } = coCtx(); const v = (document.getElementById('st-co-code') || {}).value || '';
    const r = redeem(v, { courseId: c.id }); CO.codeVal = r.ok ? '' : v;
    if (r.ok && r.kind === 'wallet') { CO.codeMsg = { ok: true, msg: r.msg }; CO.method = 'wallet'; UI.toast(tt('اتشحنت المحفظة — كمّل الدفع من المحفظة', 'Wallet topped up — finish paying with the wallet'), 'success'); return App.rerender(); }
    if (r.ok) { CO = null; return App.go(`#/s/checkout-result?status=success${r.tx ? '&tx=' + r.tx.id : ''}`); }
    CO.codeMsg = { ok: false, msg: r.msg }; App.rerender();
  });
  App.action('st-co-wallet', (el) => {
    const { s, c, l } = coCtx(); const info = checkoutInfo(s, c, l);
    if ((s.wallet || 0) < info.total) return UI.toast(tt('الرصيد مش كفاية', 'Insufficient balance'), 'error');
    btnBusy(el, tt('جاري الدفع…', 'Processing…'));
    setTimeout(() => {
      grant(s, c, l); useCoupon(info, s, c);
      s.wallet -= info.total; s.walletMoves = s.walletMoves || [];
      const tx = addTx({ courseId: c.id, lessonId: l ? l.id : undefined, amount: info.total, method: 'wallet', status: 'paid', by: 'system' }, s);
      s.walletMoves.push({ date: tx.date, type: 'purchase', amount: -info.total, ref: l ? l.id : c.id, note: purchaseNote(c, l) });
      App.save(); CO = null; App.go(`#/s/checkout-result?status=success&tx=${tx.id}`);
    }, 700);
  });

  // ---- checkout result
  App.route('/s/checkout-result', (ctx) => {
    ensure();
    const s = ME(); const st = ['success', 'pending', 'failed'].includes(ctx.query.status) ? ctx.query.status : 'success';
    const tx = ctx.query.tx ? App.state.transactions.find(t => t.id === ctx.query.tx && t.studentId === s.id) : null;
    const c = tx ? DB.course(tx.courseId) : null; const l = tx && tx.lessonId ? DB.lesson(tx.courseId, tx.lessonId) : null;
    const openHref = c ? `#/s/learn/${c.id}/${l ? l.id : ((enr(s, c.id) || {}).lastLesson || DB.lessons(c.id)[0].id)}` : '#/s/courses';
    const kv = tx ? `<div class="s-card card-pad mb-16" style="text-align:start"><dl class="kv"><dt>${tt('الكورس', 'Course')}</dt><dd>${esc(L(c.title))}${l ? ' · ' + esc(L(l.title)) : ''}</dd><dt>${tt('المبلغ', 'Amount')}</dt><dd class="num">${App.money(tx.amount)}</dd><dt>${tt('الطريقة', 'Method')}</dt><dd>${UI.method(tx.method)}</dd><dt>${tt('رقم العملية', 'Transaction')}</dt><dd class="mono">${tx.id}</dd></dl></div>` : '';
    let html;
    if (st === 'success') html = `<div class="state-ic" style="background:var(--success-bg);color:var(--success)">${ic('check-circle')}</div><h1>${tt('تم الدفع بنجاح 🎉', 'Payment successful 🎉')}</h1><p>${l ? tt('المحاضرة اتفتحت وتقدر تتفرج عليها دلوقتي.', 'The lecture is unlocked — watch it now.') : tt('الكورس اتفعّل وتقدر تبدأ دلوقتي. وصلك إيصال على واتساب.', 'The course is active — start now. A receipt was sent on WhatsApp.')}</p>${kv}
      <div class="col" style="align-items:stretch"><a class="btn btn-brand st-btn-lg" href="${openHref}">${ic('play')}${tt('ابدأ المذاكرة', 'Start learning')}</a>${tx ? `<a class="btn btn-outline" href="#/s/receipt/${tx.id}">${ic('receipt')}${tt('الإيصال', 'Receipt')}</a>` : ''}</div>`;
    else if (st === 'pending') {
      const fawry = tx && tx.method === 'fawry';
      html = `<div class="state-ic" style="background:var(--warning-bg);color:var(--warning)">${ic('clock')}</div><h1>${fawry ? tt('ادفع في أي منفذ فوري', 'Pay at any Fawry outlet') : tt('الإيصال قيد المراجعة', 'Receipt under review')}</h1>
        <p>${fawry ? tt('اديله رقم المرجع ده. الكورس هيتفتح تلقائي أول ما الدفع يتم. الرقم صالح 48 ساعة.', 'Give them this reference number. The course unlocks automatically once paid. Valid for 48 hours.') : tt('المدرس أو المساعد هيراجع التحويل ويأكده — عادةً خلال ساعات. هيوصلك إشعار ورسالة واتساب. الدفعة مش هتتحسب مدفوعة غير بعد التأكيد.', 'The teacher or assistant will verify and confirm the transfer — usually within hours. You’ll get a notification and WhatsApp message. It won’t count as paid until confirmed.')}</p>
        ${fawry ? `<div class="st-ref mb-16">${esc(tx.ref)}</div>` : ''}${kv}
        <div class="col" style="align-items:stretch">${fawry ? `<button class="btn btn-brand st-btn-lg" data-action="st-fawry-paid" data-id="${tx.id}">${ic('check')}${tt('محاكاة: تم الدفع في فوري', 'Simulate: paid at Fawry')}</button>` : ''}<a class="btn ${fawry ? 'btn-outline' : 'btn-brand st-btn-lg'}" href="#/s/payments">${ic('wallet')}${tt('تابع من صفحة المدفوعات', 'Track on Payments')}</a>${tx ? `<a class="btn btn-ghost" href="#/s/receipt/${tx.id}">${ic('receipt')}${tt('تفاصيل العملية', 'Transaction details')}</a>` : ''}</div>`;
    } else html = `<div class="state-ic" style="background:var(--danger-bg);color:var(--danger)">${ic('x-circle')}</div><h1>${tt('الدفع مكملش', 'Payment failed')}</h1><p>${tt('البنك رفض العملية ومفيش أي مبلغ اتخصم. جرّب تاني أو اختار طريقة دفع تانية.', 'Your bank declined the payment and nothing was charged. Try again or choose another method.')}</p>${kv}
      <div class="col" style="align-items:stretch"><a class="btn btn-brand st-btn-lg" href="#/s/checkout/${c ? c.id : 'co1'}${l ? '?lesson=' + l.id : ''}">${ic('refresh')}${tt('حاول تاني', 'Try again')}</a><a class="btn btn-outline" href="#/s/checkout/${c ? c.id : 'co1'}?method=fawry${l ? '&lesson=' + l.id : ''}">${tt('ادفع بطريقة تانية (فوري)', 'Use another method (Fawry)')}</a><button class="btn btn-ghost" data-action="st-wa">${ic('whatsapp')}${tt('محتاج مساعدة', 'Need help')}</button></div>`;
    return { title: tt('نتيجة الدفع', 'Payment result'), nav: 's-payments', html: page(`<div class="state-page" style="min-height:60vh"><div class="state-box" style="width:100%">${html}</div></div>`) };
  }, { layout: 'student', nav: 's-payments' });
  App.action('st-fawry-paid', (el) => {
    const tx = App.state.transactions.find(t => t.id === el.dataset.id); if (!tx) return;
    tx.status = 'paid'; tx.note = B('تم الدفع في منفذ فوري', 'Paid at a Fawry outlet'); App.save();
    UI.toast(tt('فوري أكدت الدفع ✅', 'Fawry confirmed the payment ✅'), 'success'); App.go(`#/s/checkout-result?status=success&tx=${tx.id}`);
  });

  // ---- receipt
  App.route('/s/receipt/:id', (ctx) => {
    ensure();
    const s = ME(); const tx = App.state.transactions.find(t => t.id === ctx.params.id && t.studentId === s.id);
    if (!tx) return { nav: 's-payments', html: page(`<div class="s-card">${UI.empty({ icon: 'receipt', title: tt('الإيصال مش موجود', 'Receipt not found'), text: tt('يمكن العملية دي مش على حسابك.', 'This transaction may not belong to your account.'), action: `<a class="btn btn-brand" href="#/s/payments">${tt('المدفوعات', 'Payments')}</a>` })}</div>`) };
    const c = DB.course(tx.courseId); const l = tx.lessonId ? DB.lesson(tx.courseId, tx.lessonId) : null; const tch = T1();
    const rc = App.state.receipts.find(r => r.txId === tx.id);
    const stampColor = { paid: 'var(--success)', pending: 'var(--warning)', failed: 'var(--danger)', refunded: '#6D28D9' }[tx.status] || 'var(--s-muted)';
    return { title: tt('إيصال', 'Receipt') + ' ' + tx.id, nav: 's-payments', html: page(`<div class="row between wrap mb-12 st-noprint">${back('#/s/payments', tt('المدفوعات', 'Payments'))}<div class="row"><button class="btn btn-outline btn-sm" data-action="st-print">${ic('print')}${tt('طباعة', 'Print')}</button><button class="btn btn-outline btn-sm" data-action="export">${ic('download')}PDF</button></div></div>
      <div class="st-paper"><div class="st-paper-top"><span class="s-mark" style="width:44px;height:44px;border-radius:12px;background:#fff;color:var(--brand);display:grid;place-items:center;font-weight:800;font-size:20px">${esc(tch.initials)}</span><div class="grow"><b style="display:block;font-size:17px">${esc(L(tch.platform))}</b><small style="opacity:.85">${esc(L(tch.name))} · ${esc(tch.phone)}</small></div><div style="text-align:end"><small style="opacity:.85;display:block">${tx.status === 'paid' || tx.status === 'refunded' ? tt('إيصال دفع', 'Payment receipt') : tt('تفاصيل عملية', 'Transaction details')}</small><b class="mono">${tx.id}</b></div></div>
        <div class="st-paper-body">
          ${tx.status === 'pending' ? `<div class="mb-16">${UI.alert('warning', tt('ده مش تأكيد دفع', 'This is not a payment confirmation'), `<span class="small">${tx.method === 'fawry' ? tt('في انتظار الدفع في منفذ فوري.', 'Awaiting payment at a Fawry outlet.') : tt('العملية قيد المراجعة ومش هتتحسب مدفوعة غير بعد تأكيد المدرس أو المساعد.', 'Under review — it won’t count as paid until the teacher or assistant confirms it.')}</span>`)}</div>` : ''}
          ${tx.status === 'failed' ? `<div class="mb-16">${UI.alert('danger', tt('عملية فاشلة — مفيش مبلغ اتخصم', 'Failed transaction — nothing was charged'))}</div>` : ''}
          <div class="row between wrap mb-16"><div><small class="muted">${tt('الطالب', 'Student')}</small><b style="display:block">${esc(L(s.name))}</b><small class="muted ltr">${esc(App.phoneMask(s.phone))} · ${s.card}</small></div><span class="st-stamp" style="color:${stampColor}">${tx.status === 'pending' ? tt('قيد المراجعة', 'Under review') : UI.statusLabel(tx.status)}</span></div>
          <dl class="kv"><dt>${tt('البند', 'Item')}</dt><dd>${esc(L(c.title))}${l ? ' — ' + esc(L(l.title)) : ''}${tx.period ? ' — ' + UI.monthLabel(tx.period) : ''}</dd>
            <dt>${tt('التاريخ', 'Date')}</dt><dd>${App.date(tx.date.slice(0, 10))} · ${App.time(tx.date)}</dd>
            <dt>${tt('طريقة الدفع', 'Method')}</dt><dd>${UI.method(tx.method)}${tx.code ? ` · <span class="mono">${esc(tx.code)}</span>` : ''}${tx.ref ? ` · <span class="mono">${esc(tx.ref)}</span>` : ''}</dd>
            ${rc ? `<dt>${tt('رقم الإيصال المرفوع', 'Uploaded receipt')}</dt><dd class="mono">${rc.id} · ${esc(rc.sender)}</dd>` : ''}
            <dt>${tt('المكان', 'Place')}</dt><dd>${DB.placeName(tx.place)}</dd>
            <dt>${tt('سجّلها', 'Recorded by')}</dt><dd>${DB.actorName(tx.by)}</dd>
            ${tx.note ? `<dt>${tt('ملاحظة', 'Note')}</dt><dd>${esc(L(tx.note))}</dd>` : ''}</dl>
          <div class="st-sum total mt-16"><span>${tt('المبلغ', 'Amount')}</span><span class="num">${tx.status === 'refunded' ? '−' : ''}${App.money(tx.amount)}</span></div>
          <div class="row between mt-16" style="align-items:flex-end"><small class="muted" style="max-width:300px">${tt('إيصال إلكتروني صادر من منصة فَصْل نيابةً عن المدرس. للاستفسار تواصل مع المساعد.', 'Electronic receipt issued by Fasl on behalf of the teacher. For questions, contact the assistant.')}</small>${UI.qr(tx.id, 72)}</div>
        </div></div>`) };
  }, { layout: 'student', nav: 's-payments' });
  App.action('st-print', () => { try { window.print(); } catch (e) { UI.toast(tt('الطباعة مش متاحة هنا', 'Printing isn’t available here'), 'info'); } });

  // =================================================================
  // PROFILE + DEVICES
  // =================================================================
  App.route('/s/profile', () => {
    ensure();
    const s = ME(); const tch = T1();
    const gname = s.groups[0] ? L(DB.group(s.groups[0]).name) : tt('أونلاين', 'Online');
    return { title: tt('حسابي', 'My account'), html: page(`${head(tt('حسابي', 'My account'), esc(L(s.grade)) + ' · ' + esc(gname))}
      <div class="grid-2" style="align-items:start">
        <div class="col gap-16">
          <form class="s-card card-pad" data-submit="st-profile" novalidate><div class="row mb-16">${UI.stuAvatar(s, 'lg')}<div><b style="font-size:17px">${esc(L(s.name))}</b><div class="small muted">${tt('عضو من', 'Member since')} ${App.date(s.joined)}</div></div></div>
            <div class="field" data-f="name"><label>${tt('الاسم', 'Name')}</label><input class="input" name="name" value="${esc(L(s.name))}"><span class="err">${tt('اكتب اسمك الثنائي', 'Enter your full name')}</span></div>
            <div class="field"><label>${tt('رقم الموبايل', 'Mobile')}</label><input class="input" style="direction:ltr;text-align:start" value="${esc(s.phone)}" disabled><span class="hint">${tt('تغيير الرقم محتاج تأكيد من المساعد', 'Changing your number requires the assistant')}</span></div>
            <div class="field" data-f="email"><label>${tt('الإيميل', 'Email')}</label><input class="input" style="direction:ltr;text-align:start" name="email" value="${esc(s.email || '')}"><span class="err">${tt('إيميل مش صحيح', 'Invalid email')}</span></div>
            <div class="form-grid" style="gap:0 12px"><div class="field" data-f="parent"><label>${tt('موبايل ولي الأمر', 'Parent’s mobile')}</label><input class="input" style="direction:ltr;text-align:start" name="parent" value="${esc(s.parent.phone)}"><span class="err">${tt('رقم مصري صحيح', 'Valid Egyptian number')}</span></div><div class="field"><label>${tt('صلة القرابة', 'Relation')}</label><input class="input" value="${esc(L(s.parent.relation))}" disabled></div></div>
            <button class="btn btn-brand" type="submit">${ic('check')}${t('common.save')}</button></form>
          <form class="s-card card-pad" data-submit="st-password" novalidate><b class="mb-12" style="display:block">${tt('تغيير كلمة السر', 'Change password')}</b>
            ${passField('cur', tt('كلمة السر الحالية', 'Current password'), { err: tt('اكتب كلمة السر الحالية', 'Enter your current password') })}
            ${passField('p1', tt('كلمة السر الجديدة', 'New password'), { auto: 'new-password', hint: tt('8 حروف على الأقل وفيها رقم', 'At least 8 characters including a number'), err: tt('8 حروف على الأقل وفيها رقم، ومختلفة عن الحالية', 'At least 8 characters with a number, different from current') })}
            ${passField('p2', tt('تأكيد كلمة السر', 'Confirm new password'), { auto: 'new-password', err: tt('كلمتين السر مش متطابقين', 'Passwords don’t match') })}
            <button class="btn btn-outline" type="submit">${ic('key')}${tt('غيّر كلمة السر', 'Change password')}</button></form>
        </div>
        <div class="col gap-16">
          <div class="s-card card-pad" style="display:flex;flex-direction:column;align-items:center;gap:12px"><b>${tt('كارنيه الطالب', 'Student ID card')}</b>${UI.idCard(s, tch)}<p class="small muted text-center mb-0">${tt('اعرض الـ QR ده للمساعد على باب السنتر عشان يسجل حضورك في ثانية.', 'Show this QR to the assistant at the center door to check in within a second.')}</p>
            <div class="row wrap" style="justify-content:center"><button class="btn btn-brand-soft btn-sm" data-action="toast" data-type="success" data-msg="${tt('الكارنيه اتحفظ في الصور (محاكاة)', 'Card saved to photos (simulated)')}">${ic('download')}${tt('حفظ كصورة', 'Save as image')}</button><button class="btn btn-ghost btn-sm" data-action="toast" data-msg="${tt('السطوع اتعلى عشان الماسح يقرأ أسرع (محاكاة)', 'Brightness boosted for faster scanning (simulated)')}">${ic('maximize')}${tt('تكبير', 'Full screen')}</button></div></div>
          <a class="s-card st-tile" href="#/s/devices"><span class="st-ic ${flagged(s) ? 'warn' : ''}">${ic('laptop')}</span><div class="grow"><b>${tt('أجهزتي', 'My devices')}</b><small>${tt(`${s.devices.length} من ${App.state.devicePolicy.maxDevices} أجهزة`, `${s.devices.length} of ${App.state.devicePolicy.maxDevices} devices`)}${flagged(s) ? ' · ' + tt('فيه جهاز محتاج مراجعة', 'a device needs review') : ''}</small></div><span class="st-flip">${ic('chevron-left')}</span></a>
          <a class="s-card st-tile" href="#/s/notifications"><span class="st-ic">${ic('bell')}</span><div class="grow"><b>${tt('الإشعارات', 'Notifications')}</b><small>${tt('الحصص والامتحانات والمدفوعات', 'Classes, exams and payments')}</small></div><span class="st-flip">${ic('chevron-left')}</span></a>
          <a class="s-card st-tile" href="#/site/ahmed"><span class="st-ic">${ic('globe')}</span><div class="grow"><b>${tt('موقع المدرس', 'Teacher’s website')}</b><small class="ltr">${DB.siteUrl(tch)}</small></div><span class="st-flip">${ic('chevron-left')}</span></a>
          <button class="btn btn-danger-soft btn-block st-btn-lg" data-action="st-logout">${ic('logout')}${tt('تسجيل الخروج', 'Log out')}</button>
        </div></div>`) };
  }, { layout: 'student' });
  App.submit('st-profile', (d, form) => {
    const s = ME(); const okN = String(d.name || '').trim().split(/\s+/).length >= 2; const okE = !d.email || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email); const okP = phoneOk(d.parent);
    setErr(form, 'name', okN ? '' : 'x'); setErr(form, 'email', okE ? '' : 'x'); setErr(form, 'parent', okP ? '' : 'x');
    if (!(okN && okE && okP)) return;
    s.name = Object.assign({}, s.name, { [App.lang]: String(d.name).trim() }); s.email = d.email; s.parent.phone = digits(d.parent); App.save();
    UI.toast(tt('البيانات اتحفظت', 'Profile saved'), 'success'); App.rerender();
  });
  App.submit('st-password', (d, form) => {
    const okC = String(d.cur || '').length >= 6; const ok1 = String(d.p1 || '').length >= 8 && /\d/.test(d.p1) && d.p1 !== d.cur; const ok2 = d.p1 === d.p2;
    setErr(form, 'cur', okC ? '' : 'x'); setErr(form, 'p1', ok1 ? '' : 'x'); setErr(form, 'p2', ok1 && !ok2 ? 'x' : '');
    if (!(okC && ok1 && ok2)) return;
    form.reset(); UI.toast(tt('كلمة السر اتغيرت — هنخرجك من الأجهزة التانية للأمان', 'Password changed — other devices will be signed out for safety'), 'success');
  });
  App.action('st-logout', () => UI.confirm({ title: tt('تسجيل الخروج؟', 'Log out?'), body: tt('هتحتاج رقمك وكلمة السر عشان تدخل تاني.', 'You’ll need your number and password to log in again.'), ok: tt('خروج', 'Log out'), onOk: () => { UI.toast(tt('خرجت من حسابك', 'You’ve been logged out'), 'success'); App.go('#/s/login'); } }));

  App.route('/s/devices', () => {
    ensure();
    const s = ME(); const max = App.state.devicePolicy.maxDevices; const fl = flagged(s); const others = s.devices.filter(d => !d.current);
    const dev = (d) => `<div class="st-device ${d.current ? 'current' : ''} ${d.flagged ? 'flagged' : ''}"><span class="st-dev-ic">${ic(deviceIcon(d.type))}</span><div class="grow"><div class="row wrap gap-6"><b>${esc(d.name)}</b>${d.current ? UI.badge('active', tt('الجهاز ده', 'This device')) : ''}${d.flagged ? UI.badge('late', tt('دخول غير معتاد', 'Unusual sign-in')) : ''}</div>
      <div class="small muted">${esc([d.os, d.browser].filter(Boolean).join(' · '))} · ${esc(L(d.city))}</div><div class="small muted">${d.current ? tt('نشط دلوقتي', 'Active now') : tt('آخر نشاط', 'Last active') + ' ' + App.ago(d.last)} · ${tt('متسجل من', 'Added')} ${App.dateShort(d.since)}</div></div>
      ${d.current ? '' : `<button class="btn ${d.flagged ? 'btn-danger' : 'btn-outline'} btn-sm" data-action="st-dev-remove" data-id="${d.id}">${ic('logout')}${tt('خروج', 'Sign out')}</button>`}</div>`;
    return { title: tt('أجهزتي', 'My devices'), html: page(`${back('#/s/profile', tt('حسابي', 'My account'))}${head(tt('أجهزتي', 'My devices'), tt(`حسابك يشتغل على ${max} أجهزة بحد أقصى — مستخدم ${s.devices.length} من ${max}.`, `Your account works on up to ${max} devices — ${s.devices.length} of ${max} in use.`))}
      ${fl ? `<div class="mb-16">${UI.alert('warning', tt('جهاز جديد محتاج مراجعتك', 'A new device needs your review'), `<span class="small">${tt(`حسابك اتفتح من ${esc(fl.name)} في ${esc(L(fl.city))} ${App.ago(fl.last)}. لو مش انت، اخرج منه وغيّر كلمة السر فورًا. المدرس اتبلغ بالتنبيه ده.`, `Your account was opened on ${esc(fl.name)} in ${esc(L(fl.city))} ${App.ago(fl.last)}. If it wasn’t you, sign it out and change your password now. Your teacher was alerted too.`)}</span>`, `<button class="btn btn-sm btn-danger" data-action="st-dev-remove" data-id="${fl.id}">${tt('مش أنا — اخرج منه', 'Not me — sign it out')}</button><button class="btn btn-sm btn-ghost" data-action="st-dev-trust" data-id="${fl.id}">${tt('ده جهازي', 'It’s mine')}</button>`)}</div>` : ''}
      <div class="grid-2" style="align-items:start"><div><div class="s-card card-pad"><div class="row between mb-12"><b>${tt('الأجهزة المسجلة', 'Registered devices')}</b><span class="badge ${s.devices.length >= max ? 'b-warning' : 'b-success'} no-dot">${s.devices.length}/${max}</span></div>${s.devices.map(dev).join('') || miniEmpty('laptop', tt('مفيش أجهزة', 'No devices'))}
          <button class="btn btn-outline btn-block mt-16" data-action="st-dev-signout-all" ${others.length ? '' : 'disabled'}>${ic('logout')}${tt('الخروج من كل الأجهزة التانية', 'Sign out of all other devices')}</button></div></div>
        <div class="s-card card-pad"><b class="mb-12" style="display:block">${tt('سياسة الأجهزة', 'Device policy')}</b><ul class="st-points">
          <li><span>${ic('shield-check')}</span><div class="small">${tt(`حد أقصى ${max} أجهزة. أي جهاز جديد بعد كده محتاج تخرج من جهاز قديم بكود تأكيد على موبايلك.`, `Up to ${max} devices. Any new device after that requires signing out an old one with a code sent to your phone.`)}</div></li>
          <li><span>${ic('play-circle')}</span><div class="small">${tt('مينفعش تشغيل الفيديو على جهازين في نفس الوقت.', 'Videos can’t play on two devices at the same time.')}</div></li>
          <li><span>${ic('user')}</span><div class="small">${tt('الفيديوهات عليها علامة مائية باسمك وجزء من رقمك. الحماية دي بتقلل المشاركة والتسريب، بس محدش يقدر يمنع تصوير الشاشة 100%.', 'Videos carry a watermark with your name and part of your number. This reduces sharing and leaks — though nothing can 100% prevent filming a screen.')}</div></li>
          <li><span>${ic('send')}</span><div class="small">${tt('موبايلك اتسرق أو ضاع؟ اطلب من المدرس يشيل الجهاز.', 'Lost or stolen phone? Ask your teacher to remove the device.')} <a href="#/s/device-limit">${tt('طلب تغيير جهاز', 'Request a device change')}</a></div></li></ul></div></div>`) };
  }, { layout: 'student' });
  App.action('st-dev-remove', (el) => {
    const s = ME(); const d = s.devices.find(x => x.id === el.dataset.id); if (!d) return;
    UI.confirm({ title: tt('الخروج من الجهاز ده؟', 'Sign out this device?'), body: tt(`«${esc(d.name)}» هيتشال من حسابك ومش هيقدر يفتح الكورسات غير بعد تسجيل دخول جديد.`, `“${esc(d.name)}” will be removed and can’t open courses until it logs in again.`), ok: tt('خروج', 'Sign out'), danger: true,
      onOk: () => { s.devices = s.devices.filter(x => x.id !== d.id); if (PL) PL.unusual = !!flagged(s); App.save(); UI.toast(tt(`تم الخروج من ${esc(d.name)}`, `Signed out of ${esc(d.name)}`), 'success'); App.rerender(); } });
  });
  App.action('st-dev-trust', (el) => { const s = ME(); const d = s.devices.find(x => x.id === el.dataset.id); if (!d) return; d.flagged = false; if (PL) PL.unusual = false; App.save(); UI.toast(tt('تمام — علّمنا الجهاز إنه بتاعك', 'OK — marked as your device'), 'success'); App.rerender(); });
  App.action('st-dev-signout-all', () => {
    const s = ME(); const n = s.devices.filter(d => !d.current).length;
    UI.confirm({ title: tt('الخروج من كل الأجهزة التانية؟', 'Sign out of all other devices?'), body: tt(`هنخرج حسابك من ${n} جهاز. الجهاز ده بس هيفضل متسجل.`, `We’ll sign your account out of ${n} device(s). Only this device stays signed in.`), ok: tt('خروج من الكل', 'Sign out all'), danger: true,
      onOk: () => { s.devices = s.devices.filter(d => d.current); if (PL) PL.unusual = false; App.save(); UI.toast(tt('تم الخروج من كل الأجهزة التانية', 'Signed out of all other devices'), 'success'); App.rerender(); } });
  });
})();
