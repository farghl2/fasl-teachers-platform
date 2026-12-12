/* =========================================================
   Fasl prototype — marketing site, auth, onboarding, demo hub
   prefix: mk-
   ========================================================= */
(function () {
  const esc = (s) => App.esc(s);
  const ic = (n, cls) => UI.icon(n, cls);

  UI.css('marketing-css', `
  /* ---- mini themed site preview ---- */
  .mkm{min-height:0!important;overflow:hidden;font-size:12px;line-height:1.4;background:var(--s-bg);text-align:start}
  .mkm-head{display:flex;align-items:center;gap:8px;padding:9px 12px;background:var(--s-header-bg);border-bottom:1px solid var(--s-border);color:var(--s-header-text)}
  .mkm[data-theme=formal] .mkm-head{background:var(--brand);color:#fff;border:0}
  .mkm-mark{width:24px;height:24px;border-radius:calc(var(--s-radius)/2.4);background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:800;font-size:12px;flex:none;overflow:hidden}
  .mkm[data-theme=formal] .mkm-mark{background:#fff;color:var(--brand)}
  .mkm-name{font-weight:800;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;font-family:var(--s-head-font)}
  .mkm-nav{display:flex;gap:6px;margin-inline-start:auto}
  .mkm-nav i{width:24px;height:6px;border-radius:9px;background:currentColor;opacity:.18}
  .mkm-cta{background:var(--brand);color:#fff;border-radius:var(--s-btn-radius);padding:3px 9px;font-weight:700;font-size:11px;white-space:nowrap}
  .mkm[data-theme=formal] .mkm-cta{background:#fff;color:var(--brand)}
  .mkm-hero{margin:10px;padding:18px 16px;background:var(--s-hero);color:var(--s-hero-text);border-radius:var(--s-radius)}
  .mkm[data-theme=formal] .mkm-hero{margin:0;border-radius:0;border-bottom:3px solid var(--brand-2)}
  .mkm[data-theme=vivid] .mkm-hero{text-align:center}
  .mkm[data-theme=dark] .mkm-hero{color:var(--s-text);border:1px solid var(--s-border)}
  .mkm-eye{display:inline-block;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.18);margin-bottom:6px}
  .mkm-title{font-family:var(--s-head-font);font-weight:800;font-size:17px;line-height:1.3;overflow-wrap:anywhere}
  .mkm-sub{opacity:.85;margin-top:4px;font-size:11.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .mkm-btn{display:inline-block;margin-top:10px;background:#fff;color:var(--brand);font-weight:700;padding:5px 12px;border-radius:var(--s-btn-radius);font-size:11.5px}
  .mkm[data-theme=dark] .mkm-btn{background:var(--brand);color:#fff}
  .mkm-chips{display:flex;flex-wrap:wrap;gap:5px;padding:0 12px;margin-top:8px}
  .mkm-chips span{font-size:10.5px;font-weight:600;padding:2px 8px;border-radius:99px;background:color-mix(in srgb,var(--brand) 12%,transparent);color:var(--brand)}
  .mkm[data-theme=dark] .mkm-chips span{color:color-mix(in srgb,var(--brand) 55%,#fff)}
  .mkm-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:10px 12px 12px}
  .mkm-card{background:var(--s-surface);border:1px solid var(--s-border);border-radius:calc(var(--s-radius)*.7);box-shadow:var(--s-shadow);padding:6px;display:flex;flex-direction:column;gap:5px;min-width:0;color:var(--s-text)}
  .mkm-cover{height:34px;border-radius:calc(var(--s-radius)*.5);background:linear-gradient(135deg,var(--brand),var(--brand-2))}
  .mkm-card b{font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .mkm-card i{height:5px;border-radius:9px;background:var(--s-text);opacity:.12}
  .mkm-card i.s{width:60%}
  .mkm.lg{font-size:13px}.mkm.lg .mkm-title{font-size:22px}.mkm.lg .mkm-hero{padding:26px 22px}.mkm.lg .mkm-cover{height:54px}.mkm.lg .mkm-mark{width:30px;height:30px;font-size:14px}.mkm.lg .mkm-card b{font-size:12px}
  .mkm.xs .mkm-hero{margin:6px;padding:9px 10px}.mkm.xs .mkm-title{font-size:12px}.mkm.xs .mkm-sub,.mkm.xs .mkm-btn,.mkm.xs .mkm-nav,.mkm.xs .mkm-cta,.mkm.xs .mkm-chips,.mkm.xs .mkm-eye{display:none}
  .mkm.xs .mkm-cards{padding:0 6px 6px;gap:5px}.mkm.xs .mkm-cover{height:18px}.mkm.xs .mkm-head{padding:5px 8px}.mkm.xs .mkm-mark{width:16px;height:16px;font-size:9px}.mkm.xs .mkm-name{font-size:10px}.mkm.xs .mkm-card{padding:4px}.mkm.xs .mkm-card i,.mkm.xs .mkm-card b{display:none}
  .mk-tiles .tt-prev{height:auto}
  /* ---- landing ---- */
  .mk-hero{position:relative;overflow:hidden;padding:72px 0 64px;background:radial-gradient(900px 420px at 85% -10%,var(--primary-50),transparent 60%),radial-gradient(700px 380px at 0% 110%,var(--teal-50),transparent 60%)}
  .mk-hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:48px;align-items:center}
  .mk-h1{font-size:46px;line-height:1.15;letter-spacing:-.01em;margin:16px 0 14px}
  .mk-h1 em{font-style:normal;background:linear-gradient(120deg,var(--primary),var(--teal));-webkit-background-clip:text;background-clip:text;color:transparent}
  .mk-hero-meta{display:flex;gap:16px;flex-wrap:wrap;margin-top:22px;color:var(--muted);font-size:13.5px}
  .mk-hero-meta span{display:inline-flex;align-items:center;gap:6px}
  .mk-hero-meta svg{width:16px;height:16px;color:var(--success)}
  .mk-hero-visual{position:relative}
  .mk-hero-visual .browser{transform:perspective(1400px) rotateY(-4deg);transform-origin:center}
  [dir=ltr] .mk-hero-visual .browser{transform:perspective(1400px) rotateY(4deg)}
  .mk-float{position:absolute;background:#fff;border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow-lg);padding:10px 14px;display:flex;align-items:center;gap:10px;font-size:13px;z-index:2}
  .mk-float .fi{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none}
  .mk-float .fi svg{width:18px;height:18px}
  .mk-float b{display:block;font-size:13.5px}
  .mk-float small{color:var(--muted)}
  .mk-f1{bottom:-18px;inset-inline-start:-18px}
  .mk-f2{top:58px;inset-inline-end:-22px}
  .mk-proof{border-block:1px solid var(--border);background:var(--surface);padding:22px 0}
  .mk-proof .inner{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
  .mk-proof-stats{display:flex;gap:36px;flex-wrap:wrap}
  .mk-proof-stats b{display:block;font-size:22px;font-weight:800}
  .mk-proof-stats span{color:var(--muted);font-size:13px}
  .mk-logos{display:flex;gap:10px;flex-wrap:wrap}
  .mk-logos span{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;border:1px solid var(--border);font-weight:600;font-size:13px;color:var(--text-2);background:var(--surface-2)}
  .mk-logos i{width:20px;height:20px;border-radius:6px;display:inline-grid;place-items:center;color:#fff;font-style:normal;font-size:11px;font-weight:800}
  .mk-head-c{text-align:center;margin:0 auto 40px;max-width:720px}
  .mk-head-c .mk-lead{margin:0 auto}
  .mk-feat{padding:22px;border-radius:18px;border:1px solid var(--border);background:var(--surface);transition:.2s;display:flex;flex-direction:column;gap:10px}
  .mk-feat:hover{box-shadow:var(--shadow);transform:translateY(-2px)}
  .mk-feat .fic{width:44px;height:44px;border-radius:13px;display:grid;place-items:center}
  .mk-feat .fic svg{width:22px;height:22px}
  .mk-feat p{color:var(--muted);margin:0;font-size:14px}
  .mk-feat .extra{margin-top:auto;padding-top:6px}
  .mk-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;counter-reset:st}
  .mk-step{position:relative;padding:22px;border-radius:18px;background:var(--surface);border:1px solid var(--border)}
  .mk-step .n{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--primary);color:#fff;font-weight:800;margin-bottom:12px;box-shadow:0 0 0 6px var(--primary-50)}
  .mk-step p{color:var(--muted);margin:6px 0 0;font-size:14px}
  .mk-centers{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:44px;align-items:center}
  .mk-checks{list-style:none;padding:0;margin:18px 0 24px;display:flex;flex-direction:column;gap:12px}
  .mk-checks li{display:flex;gap:10px;align-items:flex-start}
  .mk-checks li>svg{width:20px;height:20px;color:var(--teal);flex:none;margin-top:2px}
  .mk-center-board{background:linear-gradient(160deg,#FFF7ED,#fff);border:1px solid #FED7AA;border-radius:22px;padding:18px}
  .mk-center-top{display:flex;align-items:center;gap:10px;margin-bottom:14px}
  .mk-center-top .lg{width:36px;height:36px;border-radius:10px;background:#D9480F;color:#fff;display:grid;place-items:center}
  .mk-center-top .lg svg{width:18px;height:18px}
  .mk-tcards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
  .mk-tcard{border-radius:14px;overflow:hidden;border:1px solid var(--border);background:#fff;box-shadow:var(--shadow-sm)}
  .mk-tcard .cap{padding:8px 10px;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px}
  .mk-tcard .cap b{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .mk-ex{display:flex;gap:16px;align-items:center;padding:18px;border-radius:18px;background:var(--surface);border:1px solid var(--border);text-decoration:none!important;color:inherit;transition:.2s}
  .mk-ex:hover{box-shadow:var(--shadow);transform:translateY(-2px)}
  .mk-ex .mkm{width:200px;flex:none;border-radius:10px;border:1px solid var(--border)}
  .mk-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;align-items:stretch}
  .mk-plan{border:1px solid var(--border);border-radius:20px;padding:26px;background:var(--surface);display:flex;flex-direction:column;gap:14px;position:relative}
  .mk-plan.pop{border:2px solid var(--primary);box-shadow:0 18px 50px rgba(59,63,216,.16)}
  .mk-plan .pop-badge{position:absolute;top:-13px;inset-inline-start:24px;background:var(--primary);color:#fff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:999px}
  .mk-price{font-size:34px;font-weight:800;line-height:1}
  .mk-price small{font-size:14px;color:var(--muted);font-weight:500}
  .mk-plan ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:9px;font-size:14px}
  .mk-plan li{display:flex;gap:8px;align-items:flex-start}
  .mk-plan li svg{width:17px;height:17px;color:var(--success);flex:none;margin-top:3px}
  .mk-faq{max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:10px}
  .mk-faq details{border:1px solid var(--border);border-radius:14px;background:var(--surface);padding:0 18px;transition:.2s}
  .mk-faq details[open]{box-shadow:var(--shadow)}
  .mk-faq summary{list-style:none;cursor:pointer;padding:16px 0;font-weight:700;display:flex;justify-content:space-between;align-items:center;gap:12px}
  .mk-faq summary::-webkit-details-marker{display:none}
  .mk-faq summary svg{width:18px;height:18px;transition:.2s;color:var(--muted);flex:none}
  .mk-faq details[open] summary svg{transform:rotate(180deg)}
  .mk-faq details p{color:var(--muted);padding-bottom:16px;margin:0}
  .mk-demo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0;border-radius:24px;overflow:hidden;border:1px solid var(--border);background:var(--surface);box-shadow:var(--shadow)}
  .mk-demo-side{background:linear-gradient(150deg,var(--primary-700),var(--primary) 60%,var(--teal));color:#fff;padding:40px}
  .mk-demo-side h2{color:#fff;font-size:28px;margin-bottom:12px}
  .mk-demo-side li{margin-bottom:10px}
  .mk-demo-form{padding:36px}
  .mk-cta-band{background:linear-gradient(120deg,#0B1022,#1E2A5A);color:#fff;border-radius:26px;padding:44px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
  .mk-cta-band h2{color:#fff;font-size:28px}
  .mk-cta-band p{color:#CBD5E1;margin:6px 0 0}
  @media (max-width:1000px){.mk-hero-grid,.mk-centers,.mk-demo{grid-template-columns:1fr}.mk-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.mk-plans{grid-template-columns:1fr;max-width:480px;margin:0 auto}.mk-h1{font-size:36px}.mk-f2{inset-inline-end:0}}
  @media (max-width:640px){.mk-hero{padding:40px 0}.mk-h1{font-size:30px}.mk-steps,.mk-tcards{grid-template-columns:1fr}.mk-tcards .mk-tcard:nth-child(n+2) .mkm{display:none}.mk-float{display:none}.mk-ex{flex-direction:column;align-items:stretch}.mk-ex .mkm{width:100%}.mk-demo-side,.mk-demo-form,.mk-cta-band{padding:24px}.mk-proof-stats{gap:20px}.mk-hero .btn-lg{width:100%}}
  /* ---- auth ---- */
  .mk-auth-side h2{color:#fff;font-size:30px;line-height:1.3;margin:0 0 12px}
  .mk-auth-side p{color:rgba(255,255,255,.85)}
  .mk-auth-quote{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);border-radius:18px;padding:18px;backdrop-filter:blur(6px)}
  .mk-auth-logo{display:flex;align-items:center;gap:10px;color:#fff;font-weight:800;font-size:20px;text-decoration:none!important}
  .mk-auth-logo .mark{width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,.18);display:grid;place-items:center}
  .mk-auth-box h1{font-size:26px;margin-bottom:6px}
  .mk-demo-logins{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .mk-demo-logins a{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:12px;color:var(--text);font-weight:600;font-size:13.5px;text-decoration:none!important;background:var(--surface-2)}
  .mk-demo-logins a:hover{border-color:var(--primary);background:var(--primary-50)}
  .mk-demo-logins a svg{width:18px;height:18px;color:var(--primary);flex:none}
  .mk-pw{position:relative}
  .mk-pw .input{padding-inline-end:42px}
  .mk-pw button{position:absolute;inset-inline-end:6px;top:50%;transform:translateY(-50%);border:0;background:none;color:var(--muted);cursor:pointer;width:30px;height:30px;display:grid;place-items:center}
  .mk-pw button svg{width:17px;height:17px}
  .mk-strength{display:flex;gap:4px;margin-top:2px}
  .mk-strength i{flex:1;height:4px;border-radius:9px;background:var(--border)}
  .mk-strength.s1 i:nth-child(1){background:var(--danger)}
  .mk-strength.s2 i:nth-child(-n+2){background:#F59E0B}
  .mk-strength.s3 i{background:var(--success)}
  /* ---- wizard ---- */
  .mk-wiz-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px;padding-inline-end:70px}
  .mk-wiz-body{flex:1;max-width:560px;width:100%}
  .mk-wiz-foot{display:flex;gap:8px;align-items:center;margin-top:28px;padding-top:18px;border-top:1px solid var(--border);max-width:560px}
  .mk-wiz-foot .grow{flex:1}
  .mk-wiz-h{font-size:24px;margin-bottom:4px}
  .mk-prev-wrap{width:100%;max-width:560px}
  .mk-prev-label{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:13px;font-weight:600;margin-bottom:10px}
  .mk-prev-label .live{width:8px;height:8px;border-radius:50%;background:var(--success);box-shadow:0 0 0 4px var(--success-bg)}
  .mk-only-mobile{display:none}
  @media (max-width:1000px){.mk-only-mobile{display:inline-flex}.mk-wiz-top{padding-inline-end:60px}}
  .mk-colors{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  .mk-colors input[type=color]{width:34px;height:34px;border:1px solid var(--border-2);border-radius:9px;padding:2px;background:#fff;cursor:pointer}
  .mk-row-edit{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) 38px;gap:8px;margin-bottom:8px;align-items:center}
  .mk-success-ic{width:84px;height:84px;border-radius:26px;background:var(--success-bg);color:var(--success);display:grid;place-items:center;margin-bottom:16px}
  .mk-success-ic svg{width:42px;height:42px}
  .mk-urlbox{display:flex;align-items:center;gap:8px;border:1px dashed var(--primary);background:var(--primary-50);border-radius:12px;padding:10px 12px;font-weight:700;color:var(--primary)}
  .mk-urlbox .ltr{flex:1}
  .mk-center-opt{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--border);border-radius:12px;margin-bottom:8px;background:var(--surface)}
  .mk-center-opt.on{border-color:var(--primary);background:var(--primary-50)}
  .mk-center-opt .cl{width:36px;height:36px;border-radius:10px;color:#fff;display:grid;place-items:center;flex:none}
  .mk-center-opt .cl svg{width:18px;height:18px}
  /* ---- demo hub ---- */
  .dh{min-height:100vh;background:var(--bg)}
  .dh-hero{background:radial-gradient(800px 400px at 90% -20%,rgba(14,159,154,.35),transparent 60%),linear-gradient(140deg,#0B1022,#1B2559 60%,#26307A);color:#fff;padding:36px 0 88px}
  .dh-wrap{max-width:1240px;margin:0 auto;padding:0 20px}
  .dh-hero h1{color:#fff;font-size:34px;margin:14px 0 8px}
  .dh-hero p{color:#CBD5E1;max-width:640px}
  .dh-hero .mk-logo{color:#fff}
  .dh-pill{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);font-size:13px;font-weight:600}
  .dh-pill svg{width:15px;height:15px}
  .dh-hero .btn-outline{background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.25)}
  .dh-hero .btn-outline:hover{background:rgba(255,255,255,.16)}
  .dh-hero .seg{background:rgba(255,255,255,.12)}
  .dh-hero .seg button{color:#CBD5E1}
  .dh-hero .seg .active{color:var(--text)}
  .dh-main{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:20px;margin-top:-60px;align-items:start}
  .dh-flow{list-style:none;margin:0;padding:0}
  .dh-step{display:flex;gap:14px;padding:16px 20px;border-bottom:1px solid var(--border);align-items:flex-start}
  .dh-step:last-child{border-bottom:0}
  .dh-step.done{background:var(--surface-2)}
  .dh-step.done .dh-t{color:var(--muted);text-decoration:line-through}
  .dh-num{width:34px;height:34px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:800;font-size:14px;background:var(--primary-50);color:var(--primary);border:0;cursor:pointer;font-family:inherit}
  .dh-step.done .dh-num{background:var(--success);color:#fff}
  .dh-num svg{width:16px;height:16px}
  .dh-t{font-weight:700;font-size:15px}
  .dh-d{color:var(--muted);font-size:13.5px;margin:2px 0 8px}
  .dh-links{display:flex;gap:6px;flex-wrap:wrap}
  .dh-side{display:flex;flex-direction:column;gap:16px;position:sticky;top:16px}
  .dh-stu{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:12px;margin-bottom:8px;background:var(--surface);cursor:pointer;width:100%;font:inherit;text-align:start;color:inherit}
  .dh-stu:hover{border-color:var(--muted-2)}
  .dh-stu.active{border-color:var(--primary);background:var(--primary-50);box-shadow:0 0 0 3px var(--primary-50)}
  .dh-stu b{display:block;font-size:14px}
  .dh-stu small{color:var(--muted)}
  .dh-exp{display:flex;flex-direction:column;border-radius:18px;border:1px solid var(--border);background:var(--surface);overflow:hidden}
  .dh-exp-h{display:flex;align-items:center;gap:12px;padding:16px 18px;border-bottom:1px solid var(--border)}
  .dh-exp-h .ei{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none;color:#fff}
  .dh-exp-h .ei svg{width:20px;height:20px}
  .dh-exp-h small{display:block;color:var(--muted);font-size:12.5px}
  .dh-exp ul{list-style:none;margin:0;padding:6px}
  .dh-exp li a{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:9px;color:var(--text-2);font-size:13.5px;text-decoration:none!important}
  .dh-exp li a:hover{background:var(--neutral-bg);color:var(--text)}
  .dh-exp li a code{font-size:11.5px;color:var(--muted-2);direction:ltr}
  .dh-code{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px;border-radius:12px;border:1.5px dashed var(--border-2);background:var(--surface-2)}
  @media (max-width:1000px){.dh-main{grid-template-columns:1fr}.dh-side{position:static}}
  @media (max-width:640px){.dh-hero h1{font-size:26px}.dh-step{padding:14px}.dh-exp li a code{display:none}}
  `);

  // ---------------------------------------------------------------- helpers
  const PRESETS = {
    formal: { preset: 'formal', primary: '#1E3A5F', secondary: '#C08A2E', font: 'tajawal' },
    modern: { preset: 'modern', primary: '#3B3FD8', secondary: '#0E9F9A', font: 'plex' },
    vivid: { preset: 'vivid', primary: '#059669', secondary: '#7C3AED', font: 'cairo' },
    dark: { preset: 'dark', primary: '#E11D48', secondary: '#F59E0B', font: 'plex' },
  };
  const presetName = (p) => ({ formal: tt('رسمي', 'Formal'), modern: tt('عصري', 'Modern'), vivid: tt('حيوي', 'Vivid'), dark: tt('داكن', 'Dark') }[p] || p);
  const presetDesc = (p) => ({ formal: tt('هيدر بلون البراند، زوايا حادة، طابع أكاديمي', 'Brand-color header, sharp corners, academic feel'), modern: tt('بطاقات ناعمة ومساحات واسعة', 'Soft cards and generous spacing'), vivid: tt('ألوان جريئة وأزرار دائرية', 'Bold colors and pill buttons'), dark: tt('خلفية داكنة ولمسات نيون', 'Dark background with neon accents') }[p] || '');
  const SWATCHES = ['#3B3FD8', '#0E9F9A', '#059669', '#1E3A5F', '#B45309', '#D9480F', '#E11D48', '#7C3AED', '#0369A1', '#BE185D'];
  const FONTS = [['plex', 'IBM Plex Arabic'], ['cairo', 'Cairo'], ['tajawal', 'Tajawal']];
  const SUBJECTS = [['math', 'رياضيات', 'Mathematics'], ['physics', 'فيزياء', 'Physics'], ['chemistry', 'كيمياء', 'Chemistry'], ['biology', 'أحياء', 'Biology'], ['arabic', 'لغة عربية', 'Arabic'], ['english', 'لغة إنجليزية', 'English'], ['french', 'لغة فرنسية', 'French'], ['history', 'تاريخ', 'History'], ['geography', 'جغرافيا', 'Geography']];
  const GRADES = [['p1', 'أولى إعدادي', 'Grade 7'], ['p2', 'تانية إعدادي', 'Grade 8'], ['p3', 'تالتة إعدادي', 'Grade 9'], ['s1', 'أولى ثانوي', 'Grade 10'], ['s2', 'تانية ثانوي', 'Grade 11'], ['s3', 'تالتة ثانوي', 'Grade 12']];
  const lbl = (arr, k) => { const x = arr.find(a => a[0] === k); return x ? tt(x[1], x[2]) : k; };
  const PHONE_RE = /^01[0125]\d{8}$/;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const normPhone = (v) => String(v || '').replace(/[\s-]/g, '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  const firstChar = (s) => (String(s || '').trim()[0] || 'ف');
  const domain = () => App.state.platform.domain;
  const spinner = '<span class="spinner" style="width:16px;height:16px;border-width:2px;border-color:rgba(255,255,255,.4);border-top-color:#fff"></span>';
  const busy = (btn, label) => { if (!btn) return; btn.disabled = true; btn.innerHTML = spinner + `<span>${label || tt('لحظة…', 'One moment…')}</span>`; };

  /** mini themed website preview */
  const mini = (th, o, size = '') => `<div class="mkm themed ${size}" ${UI.themeAttrs(th)}>
    <div class="mkm-head"><span class="mkm-mark">${esc(o.initials || firstChar(o.name))}</span><span class="mkm-name">${esc(o.name)}</span><span class="mkm-nav"><i></i><i></i><i></i></span><span class="mkm-cta">${o.cta || tt('دخول', 'Log in')}</span></div>
    <div class="mkm-hero">${o.eyebrow ? `<span class="mkm-eye">${esc(o.eyebrow)}</span>` : ''}<div class="mkm-title">${esc(o.title || o.name)}</div>${o.sub ? `<div class="mkm-sub">${esc(o.sub)}</div>` : ''}<span class="mkm-btn">${o.btn || tt('اشترك دلوقتي', 'Enroll now')}</span></div>
    ${o.chips && o.chips.length ? `<div class="mkm-chips">${o.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div>` : ''}
    <div class="mkm-cards">${(o.cards || [0, 1, 2]).map((c, i) => `<div class="mkm-card"><span class="mkm-cover" style="${i % 2 ? 'background:linear-gradient(135deg,var(--brand-2),var(--brand))' : ''}"></span>${typeof c === 'string' ? `<b>${esc(c)}</b>` : '<i></i>'}<i class="s"></i></div>`).join('')}</div>
  </div>`;
  const teacherMini = (tch, size) => mini(tch.theme, { name: L(tch.platform), initials: tch.initials, eyebrow: L(tch.subject), title: L(tch.tagline), sub: L(tch.name), cards: DB.courses(tch.id).filter(c => c.status === 'published').slice(0, 3).map(c => L(c.title)).concat([0, 1, 2]).slice(0, 3) }, size);
  const browser = (url, inner) => `<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span class="url">${esc(url)}</span></div>${inner}</div>`;
  const field = (id, label, input, err = '', hint = '') => `<div class="field" id="${id}"><label>${label}</label>${input}${hint ? `<span class="hint">${hint}</span>` : ''}<span class="err">${err}</span></div>`;
  const setErr = (form, id, msg) => { const f = form.querySelector('#' + id); if (!f) return; f.classList.toggle('invalid', !!msg); if (msg) f.querySelector('.err').textContent = msg; };
  const pwInput = (name, ph, attrs = '') => `<div class="mk-pw"><input class="input" type="password" name="${name}" placeholder="${ph}" autocomplete="new-password" ${attrs}><button type="button" data-action="mk-eye" aria-label="show">${ic('eye')}</button></div>`;
  App.action('mk-eye', (el) => { const inp = el.parentElement.querySelector('input'); const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; el.innerHTML = ic(show ? 'eye-off' : 'eye'); });
  const strength = (p) => { p = p || ''; if (!p) return 0; let s = 0; if (p.length >= 8) s++; if (/[A-Za-z]/.test(p) && /\d/.test(p)) s++; if (p.length >= 10 && /[^A-Za-z0-9]/.test(p)) s++; return Math.max(1, s); };
  const strengthLabel = (s) => [tt('اكتب 8 حروف على الأقل', 'Use at least 8 characters'), tt('ضعيفة — زوّد الطول أو الأرقام', 'Weak — add length or numbers'), tt('متوسطة — ممكن تضيف رمز', 'Fair — add a symbol'), tt('قوية 👍', 'Strong 👍')][s];

  // ================================================================ LANDING
  let billing = 'monthly';
  let demoState = 'form'; // form | sending | sent
  let demoInfo = {};

  const landing = () => {
    const t1 = DB.teacher('t1'), t2 = DB.teacher('t2'), t3 = DB.teacher('t3');
    const feats = [
      ['book', '#3B3FD8', '#EEF0FF', tt('كورسات منظمة', 'Structured courses'), tt('وحدات ودروس فيديو وPDF ولايف وواجبات. بيع الكورس كامل أو اشتراك شهري أو بالمحاضرة.', 'Units with video, PDF, live lessons and homework. Sell full courses, monthly, or per lecture.'), ''],
      ['users', '#0E9F9A', '#E6F7F6', tt('إدارة الطلاب', 'Student management'), tt('ملف لكل طالب فيه الحضور والدرجات والمدفوعات ورقم ولي الأمر — أونلاين وفي السنتر.', 'One profile per student with attendance, grades, payments and parent contact — online and in-center.'), ''],
      ['sigma', '#7C3AED', '#F4EFFF', tt('امتحانات بمعادلات حقيقية', 'Exams with real math'), tt('بنك أسئلة وتصحيح تلقائي وترتيب للطلاب، والمعادلات مكتوبة صح.', 'Question bank, auto-grading and rankings — with properly written equations.'), `<span class="tag">${UI.math('$\\int 2x\\,dx = x^2 + c$')}</span>`],
      ['qr', '#D9480F', '#FFF1E6', tt('حضور بالـ QR', 'QR attendance'), tt('المساعد يمسح كارنيه الطالب من موبايله، ويظهر له فورًا لو عليه فلوس.', 'Your assistant scans the student card from their phone and instantly sees any dues.'), ''],
      ['wallet', '#15803D', '#ECFDF3', tt('مدفوعات وأكواد وإيصالات', 'Payments, codes & receipts'), tt('بطاقات وفوري ومحافظ، أكواد شحن للسناتر والمكتبات، ومراجعة إيصالات InstaPay.', 'Cards, Fawry and wallets, top-up codes for centers and bookshops, and InstaPay receipt review.'), `<span class="row gap-6 wrap">${UI.badge('paid')}${UI.badge('pending')}</span>`],
      ['whatsapp', '#128C7E', '#E7F8EF', tt('واتساب لولي الأمر', 'WhatsApp for parents'), tt('تقرير أسبوعي، تنبيه غياب، وتذكير بالمستحقات — أوتوماتيك.', 'Weekly reports, absence alerts and payment reminders — automatically.'), ''],
      ['shield-check', '#0369A1', '#E0F2FE', tt('حماية المحتوى والأجهزة', 'Content & device protection'), tt('حد أقصى للأجهزة، علامة مائية باسم الطالب، وتنبيه عند جهاز غريب.', 'Device limits, a watermark with the student’s name, and alerts for unusual devices.'), ''],
      ['palette', '#BE185D', '#FDF2F8', tt('ثيمات بهويتك', 'Themes with your identity'), tt('4 ثيمات مختلفة في التصميم مش اللون بس، بألوانك وخطك ولوجو منصتك.', '4 themes that differ in layout, not just color — with your colors, font and logo.'), ''],
    ];
    const steps = [
      [tt('سجّل', 'Sign up'), tt('برقم موبايلك أو الإيميل في أقل من دقيقة.', 'With your phone or email in under a minute.')],
      [tt('اعمل منصتك', 'Create your platform'), tt('اختار الاسم والثيم والرابط وشوف موقعك قدامك.', 'Pick the name, theme and link — see your site live.')],
      [tt('ضيف كورساتك', 'Add your courses'), tt('ارفع الدروس والملازم والامتحانات وحدد السعر.', 'Upload lessons, booklets and exams and set prices.')],
      [tt('استقبل طلابك', 'Welcome students'), tt('شارك الرابط، والطلاب يسجلوا ويدفعوا ويذاكروا.', 'Share your link; students sign up, pay and learn.')],
    ];
    const plans = App.state.plans;
    const planFeats = {
      basic: [tt('حتى 150 طالب', 'Up to 150 students'), tt('كورسات وامتحانات بلا حدود', 'Unlimited courses & exams'), tt('مدفوعات وأكواد شحن', 'Payments & top-up codes'), tt('مساعد واحد', '1 assistant'), tt('ثيمين', '2 themes')],
      pro: [tt('حتى 500 طالب', 'Up to 500 students'), tt('كل الثيمات وتخصيص كامل', 'All themes, full customization'), tt('حضور QR و5 مساعدين', 'QR attendance & 5 assistants'), tt('رسائل واتساب أوتوماتيك', 'Automated WhatsApp messages'), tt('حماية الأجهزة والعلامة المائية', 'Device protection & watermark'), tt('الربط مع السناتر', 'Link with centers')],
      center: [tt('حتى 2,000 طالب', 'Up to 2,000 students'), tt('مدرسين بلا حدود — كل واحد بثيمه', 'Unlimited teachers — each with their theme'), tt('جدول القاعات وكشف التعارض', 'Room schedule & conflict detection'), tt('التحصيل والتسوية مع المدرسين', 'Collections & teacher settlement'), tt('موظفين وورديات', 'Staff & shifts')],
    };
    const faqs = [
      [tt('هل محتاج خبرة تقنية؟', 'Do I need technical skills?'), tt('خالص. الإعداد كله خطوات بسيطة، وفريقنا يساعدك تنقل طلابك وكورساتك.', 'Not at all. Setup is a few simple steps and our team helps you move students and courses.')],
      [tt('هل الموقع هيكون باسمي أنا؟', 'Will the site carry my name?'), tt('أيوه، رابط خاص بيك (مثلًا ahmed.fasl.demo) بالشعار والألوان والثيم اللي تختاره. ودومين خاص في الخطة الاحترافية.', 'Yes — your own link (e.g. ahmed.fasl.demo) with your logo, colors and theme. Custom domains on Pro.')],
      [tt('الطلاب بيدفعوا إزاي؟', 'How do students pay?'), tt('بطاقة، فوري، محافظ، كود من السنتر أو المكتبة، أو إيصال InstaPay تراجعه أنت أو مساعدك.', 'Card, Fawry, wallets, a code from a center or bookshop, or an InstaPay receipt you or your assistant review.')],
      [tt('أقدر أشتغل أونلاين وفي سنتر مع بعض؟', 'Can I teach online and in centers?'), tt('طبعًا. كل طالب ومدفوعاته متعلّمة بمكانها، وتقدر تفلتر بالأونلاين أو أي سنتر.', 'Of course. Every student and payment is tagged with its place, and you can filter by online or any center.')],
      [tt('السنتر هيشوف بيانات طلابي الأونلاين؟', 'Will a center see my online students?'), tt('لا. السنتر يشوف بس المجموعات والطلاب والتحصيل اللي بيحصل جوّاه.', 'No. A center only sees the groups, students and payments that happen inside it.')],
      [tt('إزاي بتحموا الفيديوهات؟', 'How are videos protected?'), tt('حد أقصى للأجهزة لكل طالب، علامة مائية متحركة باسمه ورقمه، وتنبيه لو دخل من جهاز جديد.', 'A device limit per student, a moving watermark with their name and phone, and alerts on new devices.')],
    ];
    const yearly = billing === 'yearly';
    const t1Url = DB.siteUrl(t1);

    return `
    <section class="mk-hero"><div class="mk-container mk-hero-grid">
      <div>
        <span class="mk-eyebrow">${ic('sparkles')} ${tt('للمدرسين والسناتر في مصر', 'For teachers & centers in Egypt')}</span>
        <h1 class="mk-h1">${tt('اعمل منصتك التعليمية <em>باسمك</em>', 'Build your teaching platform <em>under your own name</em>')}</h1>
        <p class="mk-lead">${tt('موقع بهويتك، كورسات وامتحانات، حضور بالـ QR، مدفوعات وأكواد وإيصالات InstaPay، وتقارير لولي الأمر على واتساب — كله في مكان واحد.', 'A site with your identity, courses and exams, QR attendance, payments, codes and InstaPay receipts, and parent reports on WhatsApp — all in one place.')}</p>
        <div class="row wrap mt-24"><a class="btn btn-primary btn-lg" href="#/signup">${tt('ابدأ مجانًا', 'Start free')}<span class="flip-ltr" style="display:inline-flex">${ic('arrow-left')}</span></a><button class="btn btn-outline btn-lg" data-action="scroll" data-to="demo">${ic('calendar')}${tt('احجز Demo', 'Book a demo')}</button></div>
        <div class="mk-hero-meta"><span>${ic('check-circle')}${tt('14 يوم تجربة مجانية', '14-day free trial')}</span><span>${ic('check-circle')}${tt('من غير بطاقة', 'No card needed')}</span><span>${ic('check-circle')}${tt('رابط خاص بيك من أول يوم', 'Your own link from day one')}</span></div>
      </div>
      <div class="mk-hero-visual">
        <a href="#/site/${t1.slug}" style="text-decoration:none;display:block" aria-label="${tt('افتح موقع أستاذ أحمد', 'Open Mr. Ahmed’s site')}">${browser(t1Url, teacherMini(t1, 'lg'))}</a>
        <div class="mk-float mk-f1"><span class="fi" style="background:var(--success-bg);color:var(--success)">${ic('wallet')}</span><div><b>+ ${App.money(450)}</b><small>${tt('دفعة جديدة — فوري', 'New payment — Fawry')}</small></div></div>
        <div class="mk-float mk-f2"><span class="fi" style="background:#FFF1E6;color:#D9480F">${ic('qr')}</span><div><b>${tt('حضور 42 / 48', 'Attendance 42 / 48')}</b><small>${tt('سنتر النور — قاعة 1', 'Al-Nour — Hall 1')}</small></div></div>
      </div>
    </div></section>

    <div class="mk-proof"><div class="mk-container inner">
      <div class="mk-proof-stats"><div><b class="num">1,200+</b><span>${tt('مدرس', 'teachers')}</span></div><div><b class="num">85</b><span>${tt('سنتر', 'centers')}</span></div><div><b class="num">140K</b><span>${tt('طالب', 'students')}</span></div><div><b class="num">4.8★</b><span>${tt('تقييم المدرسين', 'teacher rating')}</span></div></div>
      <div class="mk-logos"><span><i style="background:#D9480F">ن</i>${tt('سنتر النور', 'Al-Nour Center')}</span><span><i style="background:#7C3AED">أ</i>${tt('سنتر الأوائل', 'Al-Awael Center')}</span><span><i style="background:#64748B">ف</i>${tt('مكتبة الفجر', 'Al-Fajr Bookshop')}</span></div>
    </div></div>

    <section class="mk-section" id="features"><div class="mk-container">
      <div class="mk-head-c"><span class="mk-eyebrow">${ic('zap')} ${tt('المميزات', 'Features')}</span><h2 class="mk-title">${tt('كل اللي بتعمله على الورق والواتساب… في منصة واحدة', 'Everything you do on paper and WhatsApp — in one platform')}</h2><p class="mk-lead">${tt('مصممة لطريقة شغل المدرس المصري: أونلاين وسناتر ومساعدين وأولياء أمور.', 'Built around how Egyptian teachers work: online, centers, assistants and parents.')}</p></div>
      <div class="grid-4">${feats.map(f => `<div class="mk-feat"><span class="fic" style="background:${f[2]};color:${f[1]}">${ic(f[0])}</span><h3>${f[3]}</h3><p>${f[4]}</p>${f[5] ? `<div class="extra">${f[5]}</div>` : ''}</div>`).join('')}</div>
    </div></section>

    <section class="mk-section alt" id="how"><div class="mk-container">
      <div class="mk-head-c"><span class="mk-eyebrow">${ic('rocket')} ${tt('إزاي بتشتغل', 'How it works')}</span><h2 class="mk-title">${tt('منصتك جاهزة في 4 خطوات', 'Your platform is ready in 4 steps')}</h2></div>
      <div class="mk-steps">${steps.map((s, i) => `<div class="mk-step"><div class="n">${i + 1}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
      <div class="text-center mt-32"><a class="btn btn-primary btn-lg" href="#/signup">${tt('جرّب الخطوات دلوقتي', 'Try the steps now')}</a></div>
    </div></section>

    <section class="mk-section" id="centers"><div class="mk-container mk-centers">
      <div>
        <span class="mk-eyebrow" style="background:#FFF1E6;color:#C2410C">${ic('building')} ${tt('للسناتر', 'For centers')}</span>
        <h2 class="mk-title">${tt('سنتر واحد… وكل مدرس بهويته', 'One center — every teacher keeps their identity')}</h2>
        <p class="mk-lead">${tt('أدِر القاعات والمواعيد والتحصيل والتسوية مع كل المدرسين، وكل مدرس محتفظ بثيمه وبياناته.', 'Manage rooms, schedules, collections and settlement with every teacher — while each teacher keeps their own theme and data.')}</p>
        <ul class="mk-checks">
          <li>${ic('check-circle')}<span><b>${tt('مدرسين كتير في مكان واحد', 'Many teachers, one place')}</b> — ${tt('ادعي المدرس برقم موبايله واتفق على النسبة أو الإيجار.', 'invite by phone and agree on a percentage or rent.')}</span></li>
          <li>${ic('check-circle')}<span><b>${tt('جدول القاعات', 'Room schedule')}</b> — ${tt('شوف القاعات الفاضية واكتشف التعارض قبل ما يحصل.', 'see free rooms and catch conflicts before they happen.')}</span></li>
          <li>${ic('check-circle')}<span><b>${tt('تحصيل وتسوية', 'Collections & settlement')}</b> — ${tt('نصيب السنتر ومستحقات كل مدرس محسوبة أوتوماتيك.', 'the center’s share and each teacher’s dues are calculated automatically.')}</span></li>
          <li>${ic('check-circle')}<span><b>${tt('خصوصية واضحة', 'Clear privacy')}</b> — ${tt('السنتر يشوف بس اللي بيحصل جوّاه.', 'the center only sees what happens inside it.')}</span></li>
        </ul>
        <div class="row wrap"><a class="btn btn-primary" href="#/signup?type=center">${tt('سجّل سنترك', 'Register your center')}</a><a class="btn btn-outline" href="#/c/dashboard">${ic('eye')}${tt('شوف لوحة السنتر', 'See the center dashboard')}</a></div>
      </div>
      <div class="mk-center-board">
        <div class="mk-center-top"><span class="lg">${ic('building')}</span><div class="grow"><b>${esc(L(DB.center('c1').name))}</b><div class="small muted">${tt('3 مدرسين — 3 ثيمات مختلفة', '3 teachers — 3 different themes')}</div></div><span class="badge b-success">${tt('نشط', 'Active')}</span></div>
        <div class="mk-tcards">${[t1, t2, t3].map(tc => `<a class="mk-tcard" href="#/center/alnour/${tc.slug}" style="text-decoration:none;color:inherit">${teacherMini(tc, 'xs')}<div class="cap"><b>${esc(L(tc.short))}</b><span class="tag" style="background:${tc.theme.primary}1A;color:${tc.theme.primary}">${presetName(tc.theme.preset)}</span></div></a>`).join('')}</div>
      </div>
    </div></section>

    <section class="mk-section alt" id="examples"><div class="mk-container">
      <div class="mk-head-c"><span class="mk-eyebrow">${ic('globe')} ${tt('أمثلة حيّة', 'Live examples')}</span><h2 class="mk-title">${tt('شوف منصات شغالة على فَصْل', 'See platforms running on Fasl')}</h2></div>
      <div class="grid-2">
        <a class="mk-ex" href="#/site/ahmed">${teacherMini(t1, 'xs')}<div class="grow"><b>${esc(L(t1.platform))}</b><p class="muted small mb-8">${tt('موقع مدرس رياضيات مستقل — ثيم عصري', 'An independent math teacher site — Modern theme')}</p><span class="ltr small muted">${esc(t1Url)}</span><div class="mt-8 btn btn-soft btn-sm">${tt('افتح الموقع', 'Open site')}${ic('external')}</div></div></a>
        <a class="mk-ex" href="#/center/alnour">${mini(DB.center('c1').theme, { name: L(DB.center('c1').name), title: tt('سنتر النور — مدينة نصر', 'Al-Nour Center — Nasr City'), cards: [L(t1.short), L(t2.short), L(t3.short)] }, 'xs')}<div class="grow"><b>${esc(L(DB.center('c1').name))}</b><p class="muted small mb-8">${tt('موقع سنتر فيه صفحة لكل مدرس بثيمه', 'A center site with a page per teacher in their own theme')}</p><span class="ltr small muted">alnour.${esc(domain())}</span><div class="mt-8 btn btn-soft btn-sm">${tt('افتح الموقع', 'Open site')}${ic('external')}</div></div></a>
      </div>
    </div></section>

    <section class="mk-section" id="pricing"><div class="mk-container">
      <div class="mk-head-c"><span class="mk-eyebrow">${ic('card')} ${tt('الأسعار', 'Pricing')}</span><h2 class="mk-title">${tt('خطط بسيطة تكبر معاك', 'Simple plans that grow with you')}</h2>
        <div class="row" style="justify-content:center;gap:12px;flex-wrap:wrap">${UI.seg([{ key: 'monthly', label: tt('شهري', 'Monthly') }, { key: 'yearly', label: tt('سنوي — شهرين هدية', 'Yearly — 2 months free') }], billing, 'mk-billing')}<span class="badge b-warning">${ic('info')}${tt('أسعار تجريبية', 'Sample prices')}</span></div></div>
      <div class="mk-plans">${plans.map(p => { const pop = p.id === 'pro'; const price = yearly ? p.price * 10 : p.price; return `<div class="mk-plan ${pop ? 'pop' : ''}">${pop ? `<span class="pop-badge">${tt('الأكثر طلبًا', 'Most popular')}</span>` : ''}
        <div><h3>${esc(L(p.name))}</h3><p class="muted small mb-0">${p.id === 'center' ? tt('للسناتر ومجموعات المدرسين', 'For centers and teacher groups') : p.id === 'pro' ? tt('للمدرس اللي شغال أونلاين وسناتر', 'For teachers working online and in centers') : tt('للبداية', 'To get started')}</p></div>
        <div class="mk-price num">${App.money(price)} <small>/ ${yearly ? tt('سنة', 'year') : tt('شهر', 'month')}</small></div>
        <div class="small muted" style="margin-top:-6px">${yearly ? tt(`يعني ${App.money(Math.round(price / 12))} في الشهر`, `That’s ${App.money(Math.round(price / 12))} a month`) : tt(`حتى ${App.num(p.students)} طالب`, `Up to ${App.num(p.students)} students`)}</div>
        <ul>${(planFeats[p.id] || []).map(f => `<li>${ic('check')}<span>${f}</span></li>`).join('')}</ul>
        <a class="btn ${pop ? 'btn-primary' : 'btn-outline'} btn-block mt-8" style="margin-top:auto" href="#/signup${p.id === 'center' ? '?type=center' : ''}">${tt('ابدأ التجربة المجانية', 'Start free trial')}</a></div>`; }).join('')}</div>
      <p class="text-center muted small mt-16">${tt('* الأسعار للعرض فقط وقابلة للتغيير. كل الخطط فيها 14 يوم تجربة.', '* Prices are for demo purposes only and may change. All plans include a 14-day trial.')}</p>
    </div></section>

    <section class="mk-section alt" id="faq"><div class="mk-container">
      <div class="mk-head-c"><span class="mk-eyebrow">${ic('help')} ${tt('أسئلة شائعة', 'FAQ')}</span><h2 class="mk-title">${tt('عندك سؤال؟', 'Got a question?')}</h2></div>
      <div class="mk-faq">${faqs.map((f, i) => `<details ${i === 0 ? 'open' : ''}><summary>${f[0]}${ic('chevron-down')}</summary><p>${f[1]}</p></details>`).join('')}</div>
    </div></section>

    <section class="mk-section" id="demo"><div class="mk-container">
      <div class="mk-demo">
        <div class="mk-demo-side"><span class="dh-pill">${ic('video')} ${tt('عرض مباشر 20 دقيقة', '20-min live demo')}</span><h2 class="mt-16">${tt('احجز Demo مع فريقنا', 'Book a demo with our team')}</h2><p style="color:rgba(255,255,255,.85)">${tt('هنوريك المنصة على حالتك أنت: أونلاين، سنتر، أو الاتنين.', 'We’ll show you the platform for your case: online, center, or both.')}</p>
          <ul style="padding-inline-start:18px;margin-top:18px"><li>${tt('إعداد منصتك قدامك', 'Your platform set up live')}</li><li>${tt('نقل الطلاب من Excel', 'Moving students from Excel')}</li><li>${tt('خطة مناسبة لعدد طلابك', 'A plan that fits your student count')}</li></ul></div>
        <div class="mk-demo-form">${demoFormHtml()}</div>
      </div>
      <div class="mk-cta-band mt-32"><div><h2>${tt('جاهز تعمل منصتك؟', 'Ready to build your platform?')}</h2><p>${tt('ابدأ مجانًا النهارده، ومن غير بطاقة.', 'Start free today — no card needed.')}</p></div><div class="row wrap"><a class="btn btn-primary btn-lg" href="#/signup">${tt('ابدأ مجانًا', 'Start free')}</a><a class="btn btn-lg" style="background:rgba(255,255,255,.1);color:#fff" href="#/demo">${ic('rocket')}${tt('مركز العرض', 'Demo hub')}</a></div></div>
    </div></section>`;
  };

  const demoFormHtml = () => {
    if (demoState === 'sent') return `<div class="text-center" style="padding:24px 0"><div class="mk-success-ic" style="margin:0 auto 16px">${ic('check-circle')}</div><h3>${tt('تم استلام طلبك!', 'Request received!')}</h3><p class="muted">${tt(`شكرًا ${esc(demoInfo.name)}، هنكلمك على ${esc(demoInfo.phone)} خلال 24 ساعة لتحديد ميعاد.`, `Thanks ${esc(demoInfo.name)} — we’ll call ${esc(demoInfo.phone)} within 24 hours to schedule.`)}</p><p class="small muted">${tt('(محاكاة — لم يتم إرسال أي بيانات)', '(Simulated — no data was sent)')}</p><button class="btn btn-outline mt-8" data-action="mk-demo-again">${tt('طلب جديد', 'New request')}</button></div>`;
    return `<form data-submit="mk-demo" novalidate>
      <h3 class="mb-16">${tt('بياناتك', 'Your details')}</h3>
      ${field('mkd-name', tt('الاسم', 'Name'), `<input class="input" name="name" data-change="mk-demo-v" placeholder="${tt('مثال: أحمد حسن', 'e.g. Ahmed Hassan')}" value="${esc(demoInfo.name || '')}">`, tt('اكتب اسمك (3 حروف على الأقل)', 'Enter your name (3+ characters)'))}
      ${field('mkd-phone', tt('رقم الموبايل', 'Mobile number'), `<input class="input ltr" style="display:block" name="phone" inputmode="tel" data-change="mk-demo-v" placeholder="01xxxxxxxxx" value="${esc(demoInfo.phone || '')}">`, tt('رقم موبايل مصري من 11 رقم يبدأ بـ 01', 'An 11-digit Egyptian mobile starting with 01'))}
      ${field('mkd-type', tt('نوع الحساب', 'Account type'), `<select class="select" name="type" data-change="mk-demo-v"><option value="">${tt('اختار…', 'Choose…')}</option><option value="teacher">${tt('مدرس', 'Teacher')}</option><option value="center">${tt('سنتر', 'Center')}</option><option value="both">${tt('مدرس وعندي سنتر', 'Teacher with a center')}</option></select>`, tt('اختار نوع الحساب', 'Choose an account type'))}
      <button class="btn btn-primary btn-lg btn-block" type="submit" id="mkd-submit" ${demoState === 'sending' ? '' : 'disabled'}>${demoState === 'sending' ? spinner + tt('جاري الإرسال…', 'Sending…') : tt('احجز الميعاد', 'Book my slot')}</button>
      <p class="small muted text-center mt-8 mb-0">${tt('الزرار هيتفعل لما تكمّل البيانات.', 'The button activates once the details are complete.')}</p>
    </form>`;
  };
  const demoValid = (form) => {
    const name = form.name.value.trim(), phone = normPhone(form.phone.value), type = form.type.value;
    return { ok: name.length >= 3 && PHONE_RE.test(phone) && !!type, name, phone, type };
  };
  App.change('mk-demo-v', (el) => {
    const form = el.closest('form'); const v = demoValid(form);
    form.querySelector('#mkd-submit').disabled = !v.ok;
    if (el.name === 'phone') setErr(form, 'mkd-phone', v.phone.length >= 11 && !PHONE_RE.test(v.phone) ? form.querySelector('#mkd-phone .err').textContent : '');
    if (el.name === 'name') setErr(form, 'mkd-name', '');
  });
  App.submit('mk-demo', (d, form) => {
    const v = demoValid(form);
    const keep = (id) => form.querySelector('#' + id + ' .err').textContent;
    setErr(form, 'mkd-name', v.name.length >= 3 ? '' : keep('mkd-name')); setErr(form, 'mkd-phone', PHONE_RE.test(v.phone) ? '' : keep('mkd-phone')); setErr(form, 'mkd-type', v.type ? '' : keep('mkd-type'));
    if (!v.ok) { UI.toast(tt('راجع البيانات المطلوبة', 'Please check the required fields'), 'error'); return; }
    demoInfo = { name: v.name, phone: v.phone, type: v.type };
    busy(form.querySelector('#mkd-submit'), tt('جاري الإرسال…', 'Sending…'));
    setTimeout(() => { demoState = 'sent'; App.rerender(); UI.toast(tt('تم حجز طلب الـ Demo', 'Demo request booked'), 'success'); }, 900);
  });
  App.action('mk-demo-again', () => { demoState = 'form'; demoInfo = {}; App.rerender(); });
  App.action('mk-billing', (el) => { billing = el.dataset.key; App.rerender(); });

  App.route('/', () => ({ html: landing(), title: tt('منصتك التعليمية باسمك', 'Your teaching platform') }), { layout: 'marketing' });

  // ================================================================ AUTH shell
  const authSide = (title, text) => {
    const t1 = DB.teacher('t1');
    return `<aside class="auth-side mk-auth-side">
      <a class="mk-auth-logo" href="#/"><span class="mark">ف</span>${esc(L(App.state.platform.name))}</a>
      <div><h2>${title}</h2><p>${text}</p>
        <div class="mt-24" style="max-width:420px;border-radius:14px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.25)">${browser(DB.siteUrl(t1), teacherMini(t1, ''))}</div></div>
      <div class="mk-auth-quote"><p class="mb-8">${tt('«من ساعة ما بدأت على فَصْل بطّلت أدوّر على الإيصالات في الواتساب، والمساعد بيسجل الحضور في دقيقتين.»', '“Since moving to Fasl I stopped digging for receipts in WhatsApp, and my assistant takes attendance in two minutes.”')}</p><div class="row"><span class="avatar sm" style="background:rgba(255,255,255,.25)">${esc(t1.initials)}</span><div><b style="display:block">${esc(L(t1.name))}</b><small style="opacity:.8">${esc(L(t1.subject))}</small></div></div></div>
    </aside>`;
  };
  const authPage = (side, box) => `<div class="auth">${side}<main class="auth-main"><div class="auth-box mk-auth-box">${box}</div></main></div>`;

  // ---------------------------------------------------------------- login
  App.route('/login', () => ({
    title: tt('تسجيل الدخول', 'Log in'),
    html: authPage(authSide(tt('أهلًا بيك تاني 👋', 'Welcome back 👋'), tt('ادخل على لوحة التحكم وتابع طلابك ومدفوعاتك وحضورك النهارده.', 'Jump into your dashboard and follow today’s students, payments and attendance.')), `
      <a href="#/" class="mk-logo mb-24" style="display:inline-flex"><span class="mark">ف</span>${esc(L(App.state.platform.name))}</a>
      <h1>${tt('تسجيل الدخول', 'Log in')}</h1><p class="muted mb-24">${tt('ادخل برقم موبايلك أو الإيميل.', 'Use your mobile number or email.')}</p>
      <div id="mkl-alert"></div>
      <form data-submit="mk-login" novalidate>
        ${field('mkl-id', tt('رقم الموبايل أو الإيميل', 'Mobile or email'), `<input class="input" name="id" autocomplete="username" placeholder="01000000101" style="direction:ltr;text-align:start">`, '')}
        ${field('mkl-pass', `<span class="row between"><span>${tt('كلمة المرور', 'Password')}</span><a href="#/forgot" class="small" style="font-weight:600">${tt('نسيت كلمة المرور؟', 'Forgot password?')}</a></span>`, pwInput('pass', '••••••••'), '', tt('في العرض: أي كلمة مرور 6 حروف أو أكتر تنفع (000000 = خطأ).', 'Demo: any password of 6+ characters works (000000 = wrong).'))}
        <label class="check mb-16"><input type="checkbox" name="remember" checked>${tt('افتكرني على الجهاز ده', 'Remember me on this device')}</label>
        <button class="btn btn-primary btn-lg btn-block" type="submit" id="mkl-submit">${tt('دخول', 'Log in')}</button>
      </form>
      <div class="divider-text">${tt('أو ادخل كحساب تجريبي', 'or use a demo account')}</div>
      <div class="mk-demo-logins">
        <a href="#/t/dashboard">${ic('graduation')}${tt('كمدرس', 'As teacher')}</a>
        <a href="#/c/dashboard">${ic('building')}${tt('كصاحب سنتر', 'As center owner')}</a>
        <a href="#/t/assistant">${ic('scan')}${tt('كمساعد', 'As assistant')}</a>
        <a href="#/s/login">${ic('user')}${tt('كطالب', 'As student')}</a>
      </div>
      <p class="text-center mt-24 mb-0">${tt('معندكش حساب؟', 'No account yet?')} <a href="#/signup" style="font-weight:700">${tt('سجّل مجانًا', 'Sign up free')}</a></p>`),
  }), { layout: 'bare' });

  App.submit('mk-login', (d, form) => {
    const id = String(d.id || '').trim(); const ph = normPhone(id); const pass = String(d.pass || '');
    let eId = '', ePass = '';
    if (!id) eId = tt('اكتب رقم الموبايل أو الإيميل', 'Enter your mobile number or email');
    else if (!PHONE_RE.test(ph) && !EMAIL_RE.test(id)) eId = tt('اكتب رقم موبايل مصري صحيح (11 رقم) أو إيميل صحيح', 'Enter a valid 11-digit Egyptian mobile or a valid email');
    if (!pass) ePass = tt('اكتب كلمة المرور', 'Enter your password');
    else if (pass.length < 6) ePass = tt('كلمة المرور 6 حروف على الأقل', 'Password must be at least 6 characters');
    setErr(form, 'mkl-id', eId); setErr(form, 'mkl-pass', ePass);
    const al = document.getElementById('mkl-alert'); al.innerHTML = '';
    if (eId || ePass) return;
    const btn = form.querySelector('#mkl-submit'); busy(btn, tt('جاري الدخول…', 'Logging in…'));
    setTimeout(() => {
      if (pass === '000000') {
        btn.disabled = false; btn.textContent = tt('دخول', 'Log in');
        al.innerHTML = `<div class="mb-16">${UI.alert('danger', tt('بيانات الدخول غير صحيحة', 'Incorrect login details'), tt('راجع الرقم وكلمة المرور، أو استخدم «نسيت كلمة المرور».', 'Check your number and password, or use “Forgot password”.'))}</div>`;
        return;
      }
      const toCenter = ph === App.state.centers[0].phone || /center|sentr|alnour/i.test(id);
      UI.toast(tt('أهلًا بيك! تم تسجيل الدخول', 'Welcome! You are logged in'), 'success');
      App.go(toCenter ? '#/c/dashboard' : '#/t/dashboard');
    }, 800);
  });

  // ---------------------------------------------------------------- forgot
  let fg = { step: 1, phone: '', err: '' };
  App.route('/forgot', () => {
    const steps = `<div class="steps">${[1, 2, 3, 4].map(i => `<span class="${i < fg.step ? 'done' : i === fg.step ? 'current' : ''}"></span>`).join('')}</div>`;
    let box = '';
    if (fg.step === 1) box = `<h1>${tt('نسيت كلمة المرور؟', 'Forgot your password?')}</h1><p class="muted mb-24">${tt('اكتب رقم موبايلك وهنبعتلك كود من 6 أرقام.', 'Enter your mobile and we’ll send a 6-digit code.')}</p>
      <form data-submit="mk-fg-phone" novalidate>${field('mkf-phone', tt('رقم الموبايل', 'Mobile number'), `<input class="input" name="phone" inputmode="tel" placeholder="01xxxxxxxxx" style="direction:ltr;text-align:start" value="${esc(fg.phone)}">`, tt('اكتب رقم موبايل مصري صحيح (11 رقم)', 'Enter a valid 11-digit Egyptian mobile'))}
      <button class="btn btn-primary btn-lg btn-block" id="mkf-b1">${tt('ابعت الكود', 'Send code')}</button></form>`;
    else if (fg.step === 2) box = `<h1>${tt('اكتب الكود', 'Enter the code')}</h1><p class="muted mb-24">${tt('بعتنا كود من 6 أرقام على', 'We sent a 6-digit code to')} <b class="ltr">${esc(App.phoneMask(fg.phone))}</b> · <button class="link-btn" data-action="mk-fg-step" data-step="1">${tt('تغيير الرقم', 'Change number')}</button></p>
      <form data-submit="mk-fg-otp" novalidate><div class="otp ${fg.err ? 'error' : ''}" id="mkf-otp">${[0, 1, 2, 3, 4, 5].map(i => `<input inputmode="numeric" maxlength="1" name="d${i}" aria-label="digit ${i + 1}" autocomplete="one-time-code">`).join('')}</div>
      ${fg.err ? `<p class="text-center small mt-12" style="color:var(--danger)">${fg.err}</p>` : `<p class="text-center small muted mt-12">${tt('في العرض: أي 6 أرقام تنفع ما عدا 000000', 'Demo: any 6 digits work except 000000')}</p>`}
      <button class="btn btn-primary btn-lg btn-block mt-16" id="mkf-b2">${tt('تأكيد', 'Verify')}</button>
      <p class="text-center small mt-16 mb-0">${tt('موصلكش الكود؟', 'Didn’t get it?')} <button type="button" class="link-btn" data-action="toast" data-type="info" data-msg="${tt('تم إعادة إرسال الكود (محاكاة)', 'Code re-sent (simulated)')}">${tt('ابعت تاني', 'Resend')}</button></p></form>`;
    else if (fg.step === 3) box = `<h1>${tt('كلمة مرور جديدة', 'New password')}</h1><p class="muted mb-24">${tt('اختار كلمة مرور قوية متستخدمهاش في أي مكان تاني.', 'Choose a strong password you don’t use elsewhere.')}</p>
      <form data-submit="mk-fg-pass" novalidate>
        ${field('mkf-p1', tt('كلمة المرور الجديدة', 'New password'), pwInput('p1', '••••••••', 'data-change="mk-strength"') + `<div class="mk-strength" id="mk-str"><i></i><i></i><i></i></div><span class="hint" id="mk-str-l">${strengthLabel(0)}</span>`, tt('8 حروف على الأقل', 'At least 8 characters'))}
        ${field('mkf-p2', tt('تأكيد كلمة المرور', 'Confirm password'), pwInput('p2', '••••••••'), tt('كلمتين المرور مش متطابقين', 'Passwords don’t match'))}
        <button class="btn btn-primary btn-lg btn-block" id="mkf-b3">${tt('حفظ كلمة المرور', 'Save password')}</button></form>`;
    else box = `<div class="text-center"><div class="mk-success-ic" style="margin:0 auto 16px">${ic('check-circle')}</div><h1>${tt('تم تغيير كلمة المرور', 'Password changed')}</h1><p class="muted">${tt('تقدر تدخل دلوقتي بكلمة المرور الجديدة. خرجنا كل الأجهزة التانية للأمان.', 'You can log in with your new password. We signed out other devices for safety.')}</p><button class="btn btn-primary btn-lg btn-block mt-16" data-action="mk-fg-done">${tt('تسجيل الدخول', 'Log in')}</button></div>`;
    return {
      title: tt('استعادة كلمة المرور', 'Reset password'),
      html: authPage(authSide(tt('ولا يهمك 🔐', 'No worries 🔐'), tt('هنرجّعلك حسابك في أقل من دقيقة.', 'We’ll get you back in under a minute.')), `<a href="#/login" class="row gap-6 small mb-24" style="font-weight:600"><span class="flip-ltr" style="display:inline-flex">${ic('arrow-right')}</span>${tt('رجوع لتسجيل الدخول', 'Back to log in')}</a>${steps}${box}`),
      after(root) {
        const otp = root.querySelector('#mkf-otp'); if (!otp) return;
        const ins = [...otp.querySelectorAll('input')];
        ins[0].focus();
        ins.forEach((inp, i) => {
          inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, '').slice(-1); if (inp.value && ins[i + 1]) ins[i + 1].focus(); });
          inp.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !inp.value && ins[i - 1]) ins[i - 1].focus(); });
          inp.addEventListener('paste', (e) => { const t = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6); if (t.length) { e.preventDefault(); t.split('').forEach((ch, k) => { if (ins[k]) ins[k].value = ch; }); (ins[t.length] || ins[5]).focus(); } });
        });
      },
    };
  }, { layout: 'bare' });
  App.submit('mk-fg-phone', (d, form) => {
    const ph = normPhone(d.phone); if (!PHONE_RE.test(ph)) { setErr(form, 'mkf-phone', tt('اكتب رقم موبايل مصري صحيح (11 رقم)', 'Enter a valid 11-digit Egyptian mobile')); return; }
    fg.phone = ph; busy(form.querySelector('#mkf-b1'), tt('جاري الإرسال…', 'Sending…'));
    setTimeout(() => { fg.step = 2; fg.err = ''; App.rerender(); UI.toast(tt('تم إرسال الكود (محاكاة)', 'Code sent (simulated)'), 'info'); }, 700);
  });
  App.submit('mk-fg-otp', (d, form) => {
    const code = [0, 1, 2, 3, 4, 5].map(i => d['d' + i] || '').join('');
    if (!/^\d{6}$/.test(code)) { fg.err = tt('اكتب الـ 6 أرقام كاملة', 'Enter all 6 digits'); App.rerender(); return; }
    busy(form.querySelector('#mkf-b2'), tt('جاري التحقق…', 'Verifying…'));
    setTimeout(() => {
      if (code === '000000') { fg.err = tt('الكود غلط أو انتهت صلاحيته. جرّب تاني.', 'Wrong or expired code. Try again.'); App.rerender(); return; }
      fg.step = 3; fg.err = ''; App.rerender();
    }, 700);
  });
  App.change('mk-strength', (el) => {
    const s = strength(el.value); const bar = document.getElementById('mk-str'); const l = document.getElementById('mk-str-l');
    if (bar) bar.className = 'mk-strength s' + (el.value.length < 8 && s > 1 ? 1 : s); if (l) l.textContent = el.value.length && el.value.length < 8 ? strengthLabel(1) : strengthLabel(s);
  });
  App.submit('mk-fg-pass', (d, form) => {
    const e1 = String(d.p1 || '').length < 8 ? tt('كلمة المرور لازم تكون 8 حروف على الأقل', 'Password must be at least 8 characters') : '';
    const e2 = !e1 && d.p1 !== d.p2 ? tt('كلمتين المرور مش متطابقين', 'Passwords don’t match') : '';
    setErr(form, 'mkf-p1', e1); setErr(form, 'mkf-p2', e2); if (e1 || e2) return;
    busy(form.querySelector('#mkf-b3'), tt('جاري الحفظ…', 'Saving…'));
    setTimeout(() => { fg.step = 4; App.rerender(); }, 700);
  });
  App.action('mk-fg-step', (el) => { fg.step = +el.dataset.step; fg.err = ''; App.rerender(); });
  App.action('mk-fg-done', () => { fg = { step: 1, phone: '', err: '' }; App.go('#/login'); });

  // ---------------------------------------------------------------- signup
  let su = { name: '', contact: '', pass: '', type: 'teacher' };
  const suErrors = () => {
    const ph = normPhone(su.contact);
    return {
      name: su.name.trim().length < 3 ? tt('اكتب اسمك (3 حروف على الأقل)', 'Enter your name (3+ characters)') : '',
      contact: !PHONE_RE.test(ph) && !EMAIL_RE.test(su.contact.trim()) ? tt('اكتب رقم موبايل مصري (11 رقم) أو إيميل صحيح', 'Enter an 11-digit Egyptian mobile or a valid email') : '',
      pass: su.pass.length < 8 ? tt('كلمة المرور 8 حروف على الأقل', 'Password must be at least 8 characters') : '',
    };
  };
  App.route('/signup', (ctx) => {
    if (ctx.query.type === 'center' || ctx.query.type === 'teacher') su.type = ctx.query.type;
    const typeCard = (k, icn, title, sub) => `<button type="button" class="radio-card ${su.type === k ? 'active' : ''}" data-action="mk-su-type" data-key="${k}" style="font:inherit;text-align:start;color:inherit"><span class="rc-ic">${ic(icn)}</span><span><b style="display:block">${title}</b><small class="muted">${sub}</small></span></button>`;
    const s = strength(su.pass);
    return {
      title: tt('إنشاء حساب', 'Sign up'),
      html: authPage(authSide(tt('منصتك جاهزة في دقايق ✨', 'Your platform in minutes ✨'), tt('سجّل، اختار اسم منصتك وثيمها، وشارك الرابط مع طلابك النهارده.', 'Sign up, choose your platform name and theme, and share the link with your students today.')), `
        <a href="#/" class="mk-logo mb-24" style="display:inline-flex"><span class="mark">ف</span>${esc(L(App.state.platform.name))}</a>
        <h1>${tt('إنشاء حساب جديد', 'Create your account')}</h1><p class="muted mb-24">${tt('14 يوم تجربة مجانية — من غير بطاقة.', '14-day free trial — no card needed.')}</p>
        <form data-submit="mk-signup" novalidate>
          <div class="field"><label>${tt('نوع الحساب', 'Account type')}</label><div class="radio-cards" style="grid-template-columns:1fr 1fr">${typeCard('teacher', 'graduation', tt('مدرس', 'Teacher'), tt('أونلاين أو في سناتر', 'Online or in centers'))}${typeCard('center', 'building', tt('سنتر', 'Center'), tt('قاعات ومدرسين', 'Rooms & teachers'))}</div></div>
          ${field('mks-name', su.type === 'center' ? tt('اسم المسؤول', 'Contact name') : tt('الاسم بالكامل', 'Full name'), `<input class="input" name="name" data-change="mk-su" value="${esc(su.name)}" placeholder="${tt('مثال: أحمد حسن', 'e.g. Ahmed Hassan')}" autocomplete="name">`, suErrors().name)}
          ${field('mks-contact', tt('رقم الموبايل أو الإيميل', 'Mobile or email'), `<input class="input" name="contact" data-change="mk-su" value="${esc(su.contact)}" placeholder="01xxxxxxxxx" style="direction:ltr;text-align:start" autocomplete="username">`, suErrors().contact, tt('هنبعتلك كود تأكيد عليه.', 'We’ll send a verification code to it.'))}
          ${field('mks-pass', tt('كلمة المرور', 'Password'), `<div class="mk-pw"><input class="input" type="password" name="pass" data-change="mk-su" value="${esc(su.pass)}" placeholder="••••••••" autocomplete="new-password"><button type="button" data-action="mk-eye" aria-label="show">${ic('eye')}</button></div><div class="mk-strength s${su.pass.length && su.pass.length < 8 ? 1 : s}" id="mk-str"><i></i><i></i><i></i></div><span class="hint" id="mk-str-l">${su.pass.length && su.pass.length < 8 ? strengthLabel(1) : strengthLabel(s)}</span>`, suErrors().pass)}
          <button class="btn btn-primary btn-lg btn-block" type="submit" id="mks-submit" ${Object.values(suErrors()).some(Boolean) ? 'disabled' : ''}>${tt('إنشاء الحساب والمتابعة', 'Create account & continue')}</button>
          <p class="small muted text-center mt-12">${tt('بالتسجيل أنت موافق على الشروط وسياسة الخصوصية.', 'By signing up you agree to the Terms and Privacy Policy.')}</p>
        </form>
        <p class="text-center mt-16 mb-0">${tt('عندك حساب؟', 'Already have an account?')} <a href="#/login" style="font-weight:700">${tt('سجّل دخول', 'Log in')}</a></p>`),
    };
  }, { layout: 'bare' });
  App.change('mk-su', (el) => {
    su[el.name] = el.value; const form = el.closest('form'); const errs = suErrors();
    const map = { name: 'mks-name', contact: 'mks-contact', pass: 'mks-pass' };
    // show error only once the user typed enough to judge
    const show = el.name === 'name' ? el.value.length > 0 && errs.name : el.name === 'contact' ? el.value.length >= 6 && errs.contact : '';
    if (el.name !== 'pass') { setErr(form, map[el.name], show ? errs[el.name] : ''); }
    else { const s = strength(el.value); const bar = form.querySelector('#mk-str'); bar.className = 'mk-strength s' + (el.value.length && el.value.length < 8 ? 1 : s); form.querySelector('#mk-str-l').textContent = el.value.length && el.value.length < 8 ? strengthLabel(1) : strengthLabel(s); }
    form.querySelector('#mks-submit').disabled = Object.values(errs).some(Boolean);
  });
  App.action('mk-su-type', (el) => { su.type = el.dataset.key; App.rerender(); });
  App.submit('mk-signup', (d, form) => {
    su.name = String(d.name || ''); su.contact = String(d.contact || ''); su.pass = String(d.pass || '');
    const errs = suErrors(); setErr(form, 'mks-name', errs.name); setErr(form, 'mks-contact', errs.contact); setErr(form, 'mks-pass', errs.pass);
    if (Object.values(errs).some(Boolean)) return;
    busy(form.querySelector('#mks-submit'), tt('جاري إنشاء الحساب…', 'Creating account…'));
    setTimeout(() => { wiz = null; UI.toast(tt('تم إنشاء الحساب 🎉', 'Account created 🎉'), 'success'); App.go(su.type === 'center' ? '#/onboarding?type=center' : '#/onboarding'); }, 800);
  });

  // ================================================================ ONBOARDING WIZARD
  let wiz = null;
  const TAKEN = ['ahmed', 'mona', 'test', 'tarek', 'nada', 'alnour', 'admin', 'www'];
  const newWiz = (type) => {
    const t1 = DB.teacher('t1'); const c1 = DB.center('c1');
    const nm = su.name.trim();
    return {
      type, step: 0, done: false, finishing: false,
      // teacher
      name: nm || L(t1.name), subject: 'math', bio: L(t1.tagline), photo: false,
      platform: nm ? tt('أكاديمية ', '') + nm + (App.lang === 'en' ? ' Academy' : '') : L(t1.platform), platformTouched: !!nm,
      theme: type === 'center' ? Object.assign({}, c1.theme) : { preset: t1.theme.preset, primary: t1.theme.primary, secondary: t1.theme.secondary, font: t1.theme.font },
      slug: 'mr-ahmed', checking: false,
      grades: ['s2', 's3'], subjects: ['math'],
      mode: 'both', centers: ['c1'], extCenters: [],
      // center
      cname: nm && type === 'center' ? nm : L(c1.name), carea: L(c1.area), cphone: c1.phone, caddress: L(c1.address),
      branches: [{ name: tt('الفرع الرئيسي', 'Main branch'), area: L(c1.area) }],
      rooms: c1.rooms.map(r => ({ name: L(r.name), cap: r.cap })),
      invites: ['01000000202'], inviteErr: '',
    };
  };
  const STEPS = {
    teacher: () => [
      { key: 'personal', title: tt('بياناتك الشخصية', 'About you'), sub: tt('الاسم والمادة اللي هيشوفها طلابك.', 'The name and subject your students will see.'), essential: true },
      { key: 'platform', title: tt('اسم منصتك', 'Your platform name'), sub: tt('ده الاسم اللي هيظهر فوق في موقعك وتطبيق الطلاب.', 'Shown at the top of your site and the student app.'), essential: true },
      { key: 'theme', title: tt('اختار شكل موقعك', 'Choose your site’s look'), sub: tt('تقدر تغيّره بعدين في أي وقت من الإعدادات.', 'You can change it anytime later from Settings.') },
      { key: 'url', title: tt('رابط موقعك', 'Your site link'), sub: tt('الرابط اللي هتشاركه مع طلابك.', 'The link you’ll share with your students.'), essential: true },
      { key: 'teach', title: tt('بتدرّس إيه؟', 'What do you teach?'), sub: tt('عشان نجهزلك الكورسات والمجموعات.', 'So we can prepare your courses and groups.') },
      { key: 'mode', title: tt('بتشتغل إزاي؟', 'How do you teach?'), sub: tt('أونلاين، في سناتر، أو الاتنين.', 'Online, in centers, or both.') },
      { key: 'done', title: '' },
    ],
    center: () => [
      { key: 'cinfo', title: tt('بيانات السنتر', 'Center details'), sub: tt('الاسم والعنوان ورقم التواصل.', 'Name, address and contact number.'), essential: true },
      { key: 'rooms', title: tt('الفروع والقاعات', 'Branches & rooms'), sub: tt('عشان نبني جدول القاعات ونكشف التعارض.', 'So we can build the room schedule and detect conflicts.'), essential: true },
      { key: 'theme', title: tt('ثيم موقع السنتر', 'Center site theme'), sub: tt('ده شكل صفحة السنتر الرئيسية.', 'This is the look of the center’s homepage.') },
      { key: 'invite', title: tt('ادعي المدرسين', 'Invite teachers'), sub: tt('برقم الموبايل — هيوصلهم طلب ربط.', 'By mobile — they’ll receive a link request.') },
      { key: 'done', title: '' },
    ],
  };
  const slugStatus = (s) => { if (!s) return 'empty'; if (!/^[a-z0-9](?:[a-z0-9-]{1,28})[a-z0-9]$/.test(s) || s.includes('--')) return 'invalid'; return TAKEN.includes(s) ? 'taken' : 'ok'; };
  const curStep = () => STEPS[wiz.type]()[wiz.step];
  const stepValid = (key = curStep().key) => {
    if (key === 'personal') return wiz.name.trim().length >= 3;
    if (key === 'platform') return wiz.platform.trim().length >= 3;
    if (key === 'url') return !wiz.checking && slugStatus(wiz.slug) === 'ok';
    if (key === 'cinfo') return wiz.cname.trim().length >= 3 && PHONE_RE.test(normPhone(wiz.cphone));
    if (key === 'rooms') return wiz.rooms.length > 0 && wiz.rooms.every(r => r.name.trim()) && wiz.branches.length > 0 && wiz.branches.every(b => b.name.trim());
    return true;
  };
  const tcSubject = () => lbl(SUBJECTS, wiz.subject);
  const wizPreview = () => {
    const url = (wiz.type === 'center' ? 'alnour' : (slugStatus(wiz.slug) === 'ok' || slugStatus(wiz.slug) === 'taken' ? wiz.slug : 'your-name')) + '.' + domain();
    let inner;
    if (wiz.type === 'center') {
      inner = mini(wiz.theme, { name: wiz.cname || tt('اسم السنتر', 'Center name'), initials: firstChar(wiz.cname), eyebrow: wiz.carea, title: wiz.cname || tt('اسم السنتر', 'Center name'), sub: wiz.caddress, btn: tt('شوف المواعيد', 'See schedules'), chips: [tt(`${wiz.rooms.length} قاعات`, `${wiz.rooms.length} rooms`), tt(`${wiz.branches.length} فرع`, `${wiz.branches.length} branch(es)`)].concat(wiz.invites.length ? [tt(`${wiz.invites.length} مدرس مدعو`, `${wiz.invites.length} invited teacher(s)`)] : []), cards: [L(DB.teacher('t1').short), L(DB.teacher('t2').short), L(DB.teacher('t3').short)] }, 'lg');
    } else {
      const places = wiz.mode === 'online' ? [tt('أونلاين', 'Online')] : (wiz.mode === 'both' ? [tt('أونلاين', 'Online')] : []).concat(wiz.centers.map(c => L(DB.center(c).name)), wiz.extCenters);
      inner = mini(wiz.theme, { name: wiz.platform || wiz.name, initials: firstChar(wiz.platform || wiz.name), eyebrow: tcSubject() + (wiz.grades.length ? ' · ' + wiz.grades.map(g => lbl(GRADES, g)).slice(0, 2).join('، ') : ''), title: wiz.platform || wiz.name, sub: (wiz.name ? wiz.name + ' — ' : '') + (wiz.bio || ''), chips: places, cards: [tt('كورس ', 'Course: ') + tcSubject(), tt('مراجعة نهائية', 'Final revision'), tt('امتحانات', 'Exams')] }, 'lg');
    }
    return `<div class="mk-prev-label"><span class="live"></span>${tt('معاينة مباشرة — بتتحدث وانت بتكتب', 'Live preview — updates as you type')}</div>${browser(url, inner)}
      <div class="row between mt-12 small muted"><span>${ic('palette', '').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px"')} ${presetName(wiz.theme.preset)} · ${esc((FONTS.find(f => f[0] === wiz.theme.font) || FONTS[0])[1])}</span><span class="row gap-6"><span class="swatch" style="width:16px;height:16px;border-radius:5px;background:${wiz.theme.primary}"></span><span class="swatch" style="width:16px;height:16px;border-radius:5px;background:${wiz.theme.secondary}"></span></span></div>`;
  };
  const refreshWiz = () => {
    const p = document.getElementById('mk-wprev'); if (p) p.innerHTML = wizPreview();
    const n = document.getElementById('mk-wiz-next'); if (n) n.disabled = !stepValid();
  };

  const themePicker = () => `
    <div class="grid-2 mk-tiles mb-16">${Object.keys(PRESETS).map(k => `<div class="theme-tile ${wiz.theme.preset === k ? 'active' : ''}" data-action="mk-w-theme" data-p="${k}" role="button" tabindex="0"><div class="tt-prev">${mini(wiz.theme.preset === k ? wiz.theme : PRESETS[k], { name: wiz.type === 'center' ? wiz.cname : (wiz.platform || wiz.name) }, 'xs')}</div><div class="tt-meta"><div><b>${presetName(k)}</b><div class="small muted">${presetDesc(k)}</div></div>${wiz.theme.preset === k ? `<span class="badge b-primary no-dot">${ic('check')}</span>` : ''}</div></div>`).join('')}</div>
    ${['primary', 'secondary'].map(k => `<div class="field"><label>${k === 'primary' ? tt('اللون الأساسي', 'Primary color') : tt('اللون الثانوي', 'Secondary color')}</label><div class="mk-colors">${SWATCHES.map(c => `<button type="button" class="swatch ${wiz.theme[k].toLowerCase() === c.toLowerCase() ? 'active' : ''}" style="background:${c}" data-action="mk-w-color" data-k="${k}" data-c="${c}" aria-label="${c}"></button>`).join('')}<input type="color" value="${wiz.theme[k]}" data-change="mk-w-colorin" data-k="${k}" aria-label="custom color" title="${tt('لون مخصص', 'Custom color')}"></div></div>`).join('')}
    <div class="field"><label>${tt('الخط', 'Font')}</label><select class="select" data-change="mk-w-font">${FONTS.map(f => `<option value="${f[0]}" ${wiz.theme.font === f[0] ? 'selected' : ''}>${f[1]}</option>`).join('')}</select></div>`;

  const stepBody = (key) => {
    const inp = (k, ph, extra = '') => `<input class="input" data-change="mk-w" data-k="${k}" value="${esc(wiz[k])}" placeholder="${ph}" ${extra}>`;
    switch (key) {
      case 'personal': return `
        <div class="row mb-16" style="gap:16px"><div class="upload" data-action="mk-w-photo" style="width:96px;height:96px;padding:0;display:grid;place-items:center;border-radius:50%;flex:none">${wiz.photo ? `<span class="avatar xl" style="background:${wiz.theme.primary}">${esc(firstChar(wiz.name))}</span>` : `<div>${ic('image')}<div class="small">${tt('صورة', 'Photo')}</div></div>`}</div>
          <div class="small muted">${wiz.photo ? `<b style="color:var(--text)">${tt('تم رفع الصورة', 'Photo uploaded')}</b><br><button type="button" class="link-btn small" data-action="mk-w-photo">${tt('تغيير', 'Change')}</button>` : tt('ارفع صورة شخصية واضحة (اختياري). JPG أو PNG حتى 2MB.', 'Upload a clear profile photo (optional). JPG or PNG up to 2MB.')}</div></div>
        ${field('mkw-name', tt('الاسم اللي هيظهر للطلاب', 'Display name'), inp('name', tt('مثال: أستاذ أحمد حسن', 'e.g. Mr. Ahmed Hassan')), tt('اكتب اسمك (3 حروف على الأقل)', 'Enter your name (3+ characters)'))}
        ${field('mkw-subj', tt('المادة الأساسية', 'Main subject'), `<select class="select" data-change="mk-w" data-k="subject">${SUBJECTS.map(s => `<option value="${s[0]}" ${wiz.subject === s[0] ? 'selected' : ''}>${tt(s[1], s[2])}</option>`).join('')}</select>`)}
        ${field('mkw-bio', tt('نبذة قصيرة', 'Short bio'), `<textarea class="textarea" data-change="mk-w" data-k="bio" rows="3" maxlength="160" placeholder="${tt('جملة بتعرّف بيها نفسك لطلابك', 'One line that introduces you to students')}">${esc(wiz.bio)}</textarea>`, '', tt('بتظهر في واجهة موقعك. حد أقصى 160 حرف.', 'Shown on your site’s hero. Max 160 characters.'))}`;
      case 'platform': return `
        ${field('mkw-plat', tt('اسم المنصة', 'Platform name'), inp('platform', tt('مثال: أكاديمية أستاذ أحمد', 'e.g. Mr. Ahmed’s Academy'), 'maxlength="40"'), tt('اكتب اسم المنصة (3 حروف على الأقل)', 'Enter a platform name (3+ characters)'), tt('أمثلة: «رياضيات مع أحمد»، «أكاديمية النجاح»', 'Examples: “Math with Ahmed”, “Success Academy”'))}
        <div class="chips">${[tt('أكاديمية ', '') + wiz.name.replace(/^(أستاذ|أستاذة|Mr\.|Ms\.)\s*/, '') + (App.lang === 'en' ? ' Academy' : ''), tcSubject() + tt(' مع ', ' with ') + wiz.name.replace(/^(أستاذ|أستاذة|Mr\.|Ms\.)\s*/, '').split(' ')[0], tt('منصة ', '') + wiz.name + (App.lang === 'en' ? ' Online' : '')].map(s => `<button type="button" class="chip" data-action="mk-w-suggest" data-v="${esc(s)}">${ic('sparkles')}${esc(s)}</button>`).join('')}</div>`;
      case 'theme': return themePicker();
      case 'url': {
        const st = wiz.checking ? 'checking' : slugStatus(wiz.slug);
        return `${field('mkw-slug', tt('الرابط', 'Link'), `<div class="input-group" style="direction:ltr"><input class="input" data-change="mk-w-slug" value="${esc(wiz.slug)}" placeholder="your-name" autocomplete="off" spellcheck="false" style="text-align:left"><span class="addon">.${esc(domain())}</span></div>`)}
          <div id="mk-slug-st">${slugMsg(st)}</div>
          <div class="alert alert-neutral mt-16">${ic('info')}<div>${tt('تقدر تربط دومين خاص بيك (زي mrahmed.com) في الخطة الاحترافية.', 'You can connect your own domain (like mrahmed.com) on the Pro plan.')}</div></div>`;
      }
      case 'teach': return `
        <div class="field"><label>${tt('الصفوف', 'Grades')}</label><div class="chips">${GRADES.map(g => `<button type="button" class="chip ${wiz.grades.includes(g[0]) ? 'active' : ''}" data-action="mk-w-chip" data-list="grades" data-v="${g[0]}">${wiz.grades.includes(g[0]) ? ic('check') : ''}${tt(g[1], g[2])}</button>`).join('')}</div></div>
        <div class="field"><label>${tt('المواد', 'Subjects')}</label><div class="chips">${SUBJECTS.map(s => `<button type="button" class="chip ${wiz.subjects.includes(s[0]) ? 'active' : ''}" data-action="mk-w-chip" data-list="subjects" data-v="${s[0]}">${wiz.subjects.includes(s[0]) ? ic('check') : ''}${tt(s[1], s[2])}</button>`).join('')}</div></div>
        ${!wiz.grades.length ? `<div class="alert alert-warning">${ic('alert')}<div>${tt('مختارتش أي صف — تقدر تتخطى الخطوة دي وتحددها بعدين.', 'No grade selected — you can skip this step and set it later.')}</div></div>` : ''}`;
      case 'mode': {
        const rc = (k, icn, t, s) => `<button type="button" class="radio-card ${wiz.mode === k ? 'active' : ''}" data-action="mk-w-mode" data-key="${k}" style="font:inherit;text-align:start;color:inherit"><span class="rc-ic">${ic(icn)}</span><span><b style="display:block">${t}</b><small class="muted">${s}</small></span></button>`;
        const inPerson = wiz.mode !== 'online';
        return `<div class="radio-cards mb-16" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${rc('online', 'globe', tt('أونلاين', 'Online'), tt('فيديوهات ولايف', 'Videos & live'))}${rc('inperson', 'building', tt('في سناتر', 'In centers'), tt('مجموعات وحضور', 'Groups & attendance'))}${rc('both', 'layers', tt('الاتنين', 'Both'), tt('الأشهر بين المدرسين', 'Most common'))}</div>
          ${inPerson ? `<div class="field"><label>${tt('سناتر مسجلة على فَصْل', 'Centers already on Fasl')}</label>
            ${App.state.centers.map(c => { const on = wiz.centers.includes(c.id); return `<div class="mk-center-opt ${on ? 'on' : ''}"><span class="cl" style="background:${c.color}">${ic('building')}</span><div class="grow"><b>${esc(L(c.name))}</b><div class="small muted">${esc(L(c.area))}</div></div>${on ? `<span class="badge b-info">${tt('طلب ربط', 'Link request')}</span>` : ''}<button type="button" class="btn btn-sm ${on ? 'btn-ghost' : 'btn-soft'}" data-action="mk-w-center" data-id="${c.id}">${on ? tt('إلغاء', 'Remove') : tt('اطلب ربط', 'Request link')}</button></div>`; }).join('')}
            <span class="hint">${tt('السنتر هيوافق على الطلب ويتفق معاك على النسبة أو الإيجار.', 'The center approves the request and agrees a percentage or rent with you.')}</span></div>
          <div class="field"><label>${tt('سنتر مش مسجل؟ أضفه بالاسم', 'Center not on Fasl? Add it by name')}</label><div class="row"><input class="input" id="mk-extc" placeholder="${tt('مثال: سنتر المستقبل — شبرا', 'e.g. Al-Mostakbal Center — Shubra')}" data-enter="mk-w-addcenter"><button type="button" class="btn btn-outline" data-action="mk-w-addcenter">${ic('plus')}${tt('إضافة', 'Add')}</button></div>
            ${wiz.extCenters.length ? `<div class="chips mt-8">${wiz.extCenters.map((n, i) => `<span class="chip">${ic('building')}${esc(n)}<button type="button" class="link-btn" data-action="mk-w-rmcenter" data-i="${i}" aria-label="remove" style="color:var(--muted);display:inline-flex">${ic('x')}</button></span>`).join('')}</div>` : ''}
            <span class="hint">${tt('هتقدر تسجل حضور وتحصيل لطلابه بنفسك حتى لو السنتر مش على المنصة.', 'You can still track attendance and payments there yourself.')}</span></div>` : `<div class="alert alert-info">${ic('info')}<div>${tt('تمام — هتقدر تضيف سناتر بعدين من الإعدادات.', 'Great — you can add centers later from Settings.')}</div></div>`}`;
      }
      case 'cinfo': return `
        <div class="upload mb-16" data-action="mk-w-photo">${wiz.photo ? `<span class="avatar lg" style="background:${wiz.theme.primary};margin:0 auto 6px">${esc(firstChar(wiz.cname))}</span><div class="small">${tt('تم رفع اللوجو — اضغط للتغيير', 'Logo uploaded — click to change')}</div>` : `${ic('upload')}<div>${tt('ارفع لوجو السنتر (اختياري)', 'Upload the center logo (optional)')}</div>`}</div>
        ${field('mkw-cname', tt('اسم السنتر', 'Center name'), inp('cname', tt('مثال: سنتر النور', 'e.g. Al-Nour Center')), tt('اكتب اسم السنتر (3 حروف على الأقل)', 'Enter the center name (3+ characters)'))}
        <div class="form-grid">${field('mkw-carea', tt('المنطقة', 'Area'), inp('carea', tt('مدينة نصر', 'Nasr City')))}${field('mkw-cphone', tt('رقم التواصل', 'Contact number'), inp('cphone', '01xxxxxxxxx', 'inputmode="tel" style="direction:ltr;text-align:start"'), tt('رقم موبايل مصري صحيح (11 رقم)', 'A valid 11-digit Egyptian mobile'))}</div>
        ${field('mkw-caddr', tt('العنوان', 'Address'), `<textarea class="textarea" rows="2" data-change="mk-w" data-k="caddress">${esc(wiz.caddress)}</textarea>`)}`;
      case 'rooms': return `
        <div class="field"><label>${tt('الفروع', 'Branches')}</label>
          ${wiz.branches.map((b, i) => `<div class="mk-row-edit"><input class="input" value="${esc(b.name)}" data-change="mk-w-row" data-list="branches" data-i="${i}" data-f="name" placeholder="${tt('اسم الفرع', 'Branch name')}"><input class="input" value="${esc(b.area)}" data-change="mk-w-row" data-list="branches" data-i="${i}" data-f="area" placeholder="${tt('المنطقة', 'Area')}"><button type="button" class="btn btn-ghost btn-icon" data-action="mk-w-rmrow" data-list="branches" data-i="${i}" ${wiz.branches.length < 2 ? 'disabled' : ''} aria-label="remove">${ic('trash')}</button></div>`).join('')}
          <button type="button" class="btn btn-soft btn-sm" data-action="mk-w-addrow" data-list="branches" style="align-self:flex-start">${ic('plus')}${tt('فرع جديد', 'Add branch')}</button></div>
        <div class="field"><label>${tt('القاعات', 'Rooms')} <span class="muted small">(${wiz.rooms.length})</span></label>
          <div class="mk-row-edit small muted" style="margin-bottom:2px"><span>${tt('اسم القاعة', 'Room name')}</span><span>${tt('السعة (طالب)', 'Capacity')}</span><span></span></div>
          ${wiz.rooms.map((r, i) => `<div class="mk-row-edit"><input class="input" value="${esc(r.name)}" data-change="mk-w-row" data-list="rooms" data-i="${i}" data-f="name" placeholder="${tt('مثال: قاعة 4', 'e.g. Hall 4')}"><input class="input" type="number" min="1" value="${r.cap}" data-change="mk-w-row" data-list="rooms" data-i="${i}" data-f="cap"><button type="button" class="btn btn-ghost btn-icon" data-action="mk-w-rmrow" data-list="rooms" data-i="${i}" ${wiz.rooms.length < 2 ? 'disabled' : ''} aria-label="remove">${ic('trash')}</button></div>`).join('')}
          <button type="button" class="btn btn-soft btn-sm" data-action="mk-w-addrow" data-list="rooms" style="align-self:flex-start">${ic('plus')}${tt('قاعة جديدة', 'Add room')}</button>
          <span class="hint">${tt('السعة بتساعدنا ننبهك لو مجموعة أكبر من القاعة.', 'Capacity lets us warn you when a group is bigger than the room.')}</span></div>`;
      case 'invite': return `
        <div class="field ${wiz.inviteErr ? 'invalid' : ''}"><label>${tt('رقم موبايل المدرس', 'Teacher’s mobile')}</label><div class="row"><input class="input" id="mk-inv" inputmode="tel" placeholder="01xxxxxxxxx" style="direction:ltr;text-align:start" data-enter="mk-w-invite"><button type="button" class="btn btn-primary" data-action="mk-w-invite">${ic('send')}${tt('دعوة', 'Invite')}</button></div><span class="err">${wiz.inviteErr}</span></div>
        ${wiz.invites.length ? `<div class="chips mb-16">${wiz.invites.map((p, i) => { const tch = App.state.teachers.find(x => x.phone === p); return `<span class="chip">${ic('user')}<span class="ltr">${esc(p)}</span>${tch ? `<small class="muted">· ${esc(L(tch.short))}</small>` : ''}<button type="button" class="link-btn" data-action="mk-w-uninvite" data-i="${i}" aria-label="remove" style="color:var(--muted);display:inline-flex">${ic('x')}</button></span>`; }).join('')}</div>` : `<div class="empty" style="padding:20px">${tt('لسه مدعتش حد — تقدر تتخطى وتدعي بعدين.', 'No invites yet — you can skip and invite later.')}</div>`}
        <div class="field"><label>${tt('مدرسين على فَصْل في منطقتك', 'Teachers on Fasl near you')}</label>${['t1', 't3'].map(id => { const tch = DB.teacher(id); const added = wiz.invites.includes(tch.phone); return `<div class="mk-center-opt"><span class="cl" style="background:${tch.theme.primary}">${esc(tch.initials)}</span><div class="grow"><b>${esc(L(tch.name))}</b><div class="small muted">${esc(L(tch.subject))}</div></div><button type="button" class="btn btn-sm ${added ? 'btn-ghost' : 'btn-soft'}" data-action="mk-w-invite" data-phone="${tch.phone}" ${added ? 'disabled' : ''}>${added ? tt('تمت الدعوة', 'Invited') : tt('دعوة', 'Invite')}</button></div>`; }).join('')}</div>
        <div class="alert alert-info">${ic('shield')}<div>${tt('كل مدرس هيحتفظ بثيمه وبياناته. السنتر هيشوف بس المجموعات والطلاب والتحصيل اللي جوّاه.', 'Each teacher keeps their theme and data. The center only sees groups, students and payments inside it.')}</div></div>`;
      case 'done': return doneBody();
    }
    return '';
  };
  const slugMsg = (st) => ({
    empty: `<span class="hint">${tt('اكتب الرابط اللي تحبه بالإنجليزي.', 'Type the link you’d like, in English.')}</span>`,
    checking: `<span class="row gap-6 small muted"><span class="spinner" style="width:15px;height:15px;border-width:2px"></span>${tt('بنشوف لو الرابط متاح…', 'Checking availability…')}</span>`,
    invalid: `<span class="small" style="color:var(--danger)">${ic('x-circle', '').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px"')} ${tt('استخدم حروف إنجليزية صغيرة وأرقام و«-» بس (3 حروف على الأقل).', 'Use lowercase English letters, numbers and “-” only (3+ characters).')}</span>`,
    taken: `<div><span class="small" style="color:var(--danger)">${ic('x-circle', '').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px"')} ${tt('الرابط ده محجوز. جرّب واحد من دول:', 'This link is taken. Try one of these:')}</span><div class="chips mt-8">${[wiz.slug + '-' + (wiz.subject || 'math'), 'mr-' + wiz.slug, wiz.slug + '2027'].map(s => `<button type="button" class="chip" data-action="mk-w-slugpick" data-v="${s}"><span class="ltr">${s}</span></button>`).join('')}</div></div>`,
    ok: `<span class="badge b-success">${tt('متاح', 'Available')} — <span class="ltr">${esc(wiz.slug)}.${esc(domain())}</span></span>`,
  }[st] || '');

  const doneBody = () => {
    if (wiz.type === 'center') return `<div style="padding-top:12px"><div class="mk-success-ic">${ic('check-circle')}</div><h1 class="mk-wiz-h">${tt('سنترك جاهز! 🎉', 'Your center is ready! 🎉')}</h1><p class="muted">${tt(`«${esc(wiz.cname)}» اتعمل، و${wiz.invites.length} دعوة اتبعتت للمدرسين (محاكاة).`, `“${esc(wiz.cname)}” is set up and ${wiz.invites.length} teacher invite(s) were sent (simulated).`)}</p>
      <div class="mk-urlbox mb-16">${ic('globe')}<span class="ltr">alnour.${esc(domain())}</span><button class="btn btn-sm btn-soft" data-action="copy" data-text="https://alnour.${esc(domain())}">${ic('copy')}${tt('نسخ', 'Copy')}</button></div>
      <p class="small muted">${tt('في العرض، السنتر التجريبي هو «سنتر النور» ببياناته الجاهزة.', 'In the demo, the sample center is “Al-Nour Center” with ready-made data.')}</p>
      <div class="row wrap mt-16"><a class="btn btn-primary btn-lg" href="#/c/dashboard">${ic('home')}${tt('اذهب للوحة السنتر', 'Go to center dashboard')}</a><a class="btn btn-outline btn-lg" href="#/center/alnour">${ic('eye')}${tt('معاينة موقع السنتر', 'Preview center site')}</a></div></div>`;
    const url = DB.siteUrl(DB.teacher('t1'));
    return `<div style="padding-top:12px"><div class="mk-success-ic">${ic('check-circle')}</div><h1 class="mk-wiz-h">${tt('منصتك جاهزة! 🎉', 'Your platform is ready! 🎉')}</h1><p class="muted">${tt(`«${esc(wiz.platform)}» اتعملت بثيم ${presetName(wiz.theme.preset)}. شارك الرابط مع طلابك.`, `“${esc(wiz.platform)}” is live with the ${presetName(wiz.theme.preset)} theme. Share the link with your students.`)}</p>
      <div class="mk-urlbox mb-8">${ic('globe')}<span class="ltr">${esc(wiz.slug)}.${esc(domain())}</span><button class="btn btn-sm btn-soft" data-action="copy" data-text="https://${esc(wiz.slug)}.${esc(domain())}">${ic('copy')}${tt('نسخ', 'Copy')}</button></div>
      <p class="small muted mb-16">${tt(`في العرض، الموقع التجريبي بيفتح على ${url} بإعداداتك الجديدة.`, `In the demo, the sample site opens at ${url} with your new settings.`)}</p>
      ${wiz.centers.length || wiz.extCenters.length ? `<div class="alert alert-info mb-16">${ic('send')}<div>${tt(`اتبعت طلب ربط لـ ${wiz.centers.length} سنتر`, `Link request sent to ${wiz.centers.length} center(s)`)}${wiz.extCenters.length ? tt(` · واتضاف ${wiz.extCenters.length} سنتر غير مسجل`, ` · ${wiz.extCenters.length} unregistered center(s) added`) : ''}</div></div>` : ''}
      <div class="row wrap"><a class="btn btn-primary btn-lg" href="#/site/ahmed">${ic('eye')}${tt('معاينة موقعي', 'Preview my site')}</a><a class="btn btn-outline btn-lg" href="#/t/dashboard">${ic('home')}${tt('اذهب للوحة التحكم', 'Go to dashboard')}</a></div>
      <h3 class="mt-32 mb-12">${tt('الخطوات الجاية', 'Next steps')}</h3>
      <ul class="list card">${[['book', tt('ضيف أول كورس', 'Add your first course'), '#/t/courses/new'], ['user-plus', tt('ادعي مساعدك', 'Invite your assistant'), '#/t/settings?tab=team'], ['palette', tt('ظبط الثيم والأقسام', 'Fine-tune theme & sections'), '#/t/settings?tab=theme']].map(x => `<li><span class="li-ic">${ic(x[0])}</span><span class="grow">${x[1]}</span><a class="btn btn-sm btn-ghost" href="${x[2]}">${tt('ابدأ', 'Start')}<span class="flip-ltr" style="display:inline-flex">${ic('chevron-left')}</span></a></li>`).join('')}</ul></div>`;
  };

  App.route('/onboarding', (ctx) => {
    const type = ctx.query.type === 'center' ? 'center' : 'teacher';
    if (!wiz || wiz.type !== type) wiz = newWiz(type);
    const steps = STEPS[type](); const st = steps[wiz.step]; const total = steps.length;
    const isDone = st.key === 'done';
    const bar = `<div class="steps">${steps.map((s, i) => `<span class="${i < wiz.step ? 'done' : i === wiz.step ? 'current' : ''}"></span>`).join('')}</div>`;
    const head = isDone ? '' : `<div class="small muted mb-8" style="font-weight:600">${tt(`خطوة ${wiz.step + 1} من ${total - 1}`, `Step ${wiz.step + 1} of ${total - 1}`)}</div><h1 class="mk-wiz-h">${st.title}</h1><p class="muted mb-24">${st.sub || ''}</p>`;
    const foot = isDone ? `<div class="mk-wiz-foot"><button class="btn btn-ghost btn-sm" data-action="mk-wiz-restart">${ic('refresh')}${tt('ابدأ الإعداد من الأول', 'Restart setup')}</button></div>` : `<div class="mk-wiz-foot">
        ${wiz.step > 0 ? `<button class="btn btn-ghost" data-action="mk-wiz-back"><span class="flip-ltr" style="display:inline-flex">${ic('arrow-right')}</span>${t('common.back')}</button>` : `<a class="btn btn-ghost" href="#/signup${type === 'center' ? '?type=center' : ''}"><span class="flip-ltr" style="display:inline-flex">${ic('arrow-right')}</span>${t('common.back')}</a>`}
        <span class="grow"></span>
        <button class="btn btn-outline mk-only-mobile" data-action="mk-wiz-preview">${ic('eye')}${tt('معاينة', 'Preview')}</button>
        ${!st.essential ? `<button class="btn btn-ghost" data-action="mk-wiz-skip">${tt('تخطي', 'Skip')}</button>` : ''}
        <button class="btn btn-primary" id="mk-wiz-next" data-action="mk-wiz-next" ${stepValid(st.key) ? '' : 'disabled'}>${wiz.step === total - 2 ? (type === 'center' ? tt('إنشاء السنتر', 'Create center') : tt('إنشاء منصتي', 'Create my platform')) : t('common.next')}<span class="flip-ltr" style="display:inline-flex">${ic('arrow-left')}</span></button></div>`;
    return {
      title: tt('إعداد المنصة', 'Set up your platform'),
      html: `<div class="wizard"><section class="wizard-form">
        <div class="mk-wiz-top"><a href="#/" class="mk-logo"><span class="mark">ف</span>${esc(L(App.state.platform.name))}</a><span class="badge ${type === 'center' ? 'b-warning' : 'b-primary'}">${type === 'center' ? tt('حساب سنتر', 'Center account') : tt('حساب مدرس', 'Teacher account')}</span></div>
        ${bar}<div class="mk-wiz-body">${head}${stepBody(st.key)}</div>${foot}
      </section><aside class="wizard-preview"><div class="mk-prev-wrap" id="mk-wprev">${wizPreview()}</div></aside></div>`,
    };
  }, { layout: 'bare' });

  const finishTeacher = () => {
    const t1 = App.state.teachers.find(x => x.id === 't1');
    if (wiz.platformTouched && wiz.platform.trim()) t1.platform = { ar: wiz.platform.trim(), en: wiz.platform.trim() };
    Object.assign(t1.theme, { preset: wiz.theme.preset, primary: wiz.theme.primary, secondary: wiz.theme.secondary, font: wiz.theme.font });
    App.state.session.onboarded = true;
    App.save();
  };
  App.action('mk-wiz-next', (el) => {
    if (!wiz || !curStep() || curStep().key === 'done') return;
    if (!stepValid()) { UI.toast(tt('كمّل البيانات المطلوبة الأول', 'Complete the required details first'), 'error'); return; }
    const steps = STEPS[wiz.type]();
    if (wiz.step === steps.length - 2) {
      busy(el, wiz.type === 'center' ? tt('بنجهز السنتر…', 'Setting up your center…') : tt('بنجهز منصتك…', 'Building your platform…'));
      setTimeout(() => { if (wiz.type === 'teacher') finishTeacher(); wiz.step++; wiz.done = true; App.rerender(); window.scrollTo(0, 0); UI.toast(wiz.type === 'center' ? tt('تم إنشاء السنتر', 'Center created') : tt('تم حفظ إعدادات منصتك', 'Your platform settings were saved'), 'success'); }, 1000);
      return;
    }
    wiz.step++; App.rerender(); window.scrollTo(0, 0);
  });
  App.action('mk-wiz-back', () => { if (wiz.step > 0) { wiz.step--; App.rerender(); } });
  App.action('mk-wiz-skip', () => { const steps = STEPS[wiz.type](); if (wiz.step === steps.length - 2) { App.actions['mk-wiz-next'](document.getElementById('mk-wiz-next')); return; } wiz.step++; App.rerender(); UI.toast(tt('تم التخطي — تقدر ترجعلها من الإعدادات', 'Skipped — you can return to it from Settings'), 'info'); });
  App.action('mk-wiz-restart', () => { wiz = newWiz(wiz.type); App.rerender(); });
  App.action('mk-wiz-preview', () => UI.modal({ title: tt('معاينة موقعك', 'Your site preview'), body: wizPreview(), size: 'lg' }));
  App.change('mk-w', (el) => {
    const k = el.dataset.k; wiz[k] = el.value; if (k === 'platform') wiz.platformTouched = true;
    const map = { name: 'mkw-name', platform: 'mkw-plat', cname: 'mkw-cname', cphone: 'mkw-cphone' };
    if (map[k]) { const f = document.getElementById(map[k]); const bad = k === 'cphone' ? el.value.length >= 11 && !PHONE_RE.test(normPhone(el.value)) : el.value.length > 0 && el.value.trim().length < 3; if (f) f.classList.toggle('invalid', bad); }
    refreshWiz();
  });
  App.action('mk-w-suggest', (el) => { wiz.platform = el.dataset.v; wiz.platformTouched = true; App.rerender(); });
  App.action('mk-w-photo', () => { wiz.photo = true; UI.toast(tt('تم رفع الصورة (محاكاة)', 'Image uploaded (simulated)'), 'success'); App.rerender(); });
  App.action('mk-w-theme', (el) => { const p = el.dataset.p; if (wiz.theme.preset !== p) wiz.theme = Object.assign({}, PRESETS[p]); App.rerender(); });
  App.action('mk-w-color', (el) => { wiz.theme[el.dataset.k] = el.dataset.c; App.rerender(); });
  App.change('mk-w-colorin', (el) => { wiz.theme[el.dataset.k] = el.value; el.parentElement.querySelectorAll('.swatch').forEach(s => s.classList.remove('active')); refreshWiz(); });
  App.change('mk-w-font', (el) => { wiz.theme.font = el.value; refreshWiz(); });
  let slugT = null;
  App.change('mk-w-slug', (el) => {
    const v = el.value.toLowerCase().replace(/\s+/g, '-'); // invalid chars are kept so the error can be shown
    if (v !== el.value) el.value = v;
    wiz.slug = v.trim(); wiz.checking = slugStatus(wiz.slug) !== 'invalid' && slugStatus(wiz.slug) !== 'empty';
    const box = document.getElementById('mk-slug-st'); const fld = document.getElementById('mkw-slug');
    if (box) box.innerHTML = slugMsg(wiz.checking ? 'checking' : slugStatus(wiz.slug));
    if (fld) fld.classList.toggle('invalid', slugStatus(wiz.slug) === 'invalid');
    refreshWiz();
    clearTimeout(slugT);
    if (wiz.checking) slugT = setTimeout(() => { wiz.checking = false; const st = slugStatus(wiz.slug); const b = document.getElementById('mk-slug-st'); if (b) b.innerHTML = slugMsg(st); const f = document.getElementById('mkw-slug'); if (f) f.classList.toggle('invalid', st === 'taken'); refreshWiz(); }, 450);
  });
  App.action('mk-w-slugpick', (el) => { wiz.slug = el.dataset.v; wiz.checking = false; App.rerender(); });
  App.action('mk-w-chip', (el) => { const list = wiz[el.dataset.list]; const v = el.dataset.v; const i = list.indexOf(v); if (i >= 0) list.splice(i, 1); else list.push(v); App.rerender(); });
  App.action('mk-w-mode', (el) => { wiz.mode = el.dataset.key; App.rerender(); });
  App.action('mk-w-center', (el) => { const i = wiz.centers.indexOf(el.dataset.id); if (i >= 0) wiz.centers.splice(i, 1); else { wiz.centers.push(el.dataset.id); UI.toast(tt('هيتبعت طلب ربط للسنتر عند الإنهاء', 'A link request will be sent when you finish'), 'info'); } App.rerender(); });
  App.action('mk-w-addcenter', () => {
    const inp = document.getElementById('mk-extc'); const v = (inp && inp.value || '').trim();
    if (v.length < 3) { UI.toast(tt('اكتب اسم السنتر (3 حروف على الأقل)', 'Enter the center name (3+ characters)'), 'error'); inp && inp.focus(); return; }
    if (wiz.extCenters.includes(v)) { UI.toast(tt('السنتر ده متضاف بالفعل', 'That center is already added'), 'warning'); return; }
    wiz.extCenters.push(v); App.rerender(); UI.toast(tt('تمت إضافة السنتر', 'Center added'), 'success');
  });
  App.action('mk-w-rmcenter', (el) => { wiz.extCenters.splice(+el.dataset.i, 1); App.rerender(); });
  App.change('mk-w-row', (el) => { const row = wiz[el.dataset.list][+el.dataset.i]; if (!row) return; row[el.dataset.f] = el.dataset.f === 'cap' ? Math.max(1, +el.value || 0) : el.value; refreshWiz(); });
  App.action('mk-w-addrow', (el) => { const l = el.dataset.list; if (l === 'rooms') wiz.rooms.push({ name: tt(`قاعة ${wiz.rooms.length + 1}`, `Hall ${wiz.rooms.length + 1}`), cap: 30 }); else wiz.branches.push({ name: '', area: '' }); App.rerender(); });
  App.action('mk-w-rmrow', (el) => { const l = wiz[el.dataset.list]; if (l.length < 2) return; l.splice(+el.dataset.i, 1); App.rerender(); });
  App.action('mk-w-invite', (el) => {
    const inp = document.getElementById('mk-inv'); const raw = el.dataset.phone || (inp ? inp.value : ''); const p = normPhone(raw);
    if (!PHONE_RE.test(p)) { wiz.inviteErr = tt('اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01)', 'Enter a valid Egyptian mobile (11 digits starting with 01)'); App.rerender(); return; }
    if (wiz.invites.includes(p)) { wiz.inviteErr = tt('الرقم ده اتدعى بالفعل', 'This number was already invited'); App.rerender(); return; }
    wiz.inviteErr = ''; wiz.invites.push(p); App.rerender(); UI.toast(tt('هيتبعت طلب الربط عند الإنهاء', 'The link request will be sent when you finish'), 'success');
  });
  App.action('mk-w-uninvite', (el) => { wiz.invites.splice(+el.dataset.i, 1); App.rerender(); });

  // ================================================================ DEMO HUB
  App.route('/demo', () => {
    const done = App.state.mkDemoDone || [];
    const flow = [
      { t: tt('الموقع التسويقي — الفكرة', 'Marketing site — the idea'), d: tt('«اعمل منصتك التعليمية باسمك». مرّ على المميزات وقسم السناتر والأسعار.', '“Build your platform under your own name.” Walk through features, centers and pricing.'), links: [['#/', tt('افتح الموقع', 'Open site'), 'globe']] },
      { t: tt('التسجيل وإعداد المنصة', 'Sign up & platform setup'), d: tt('سجّل كمدرس، اختار الاسم والثيم والرابط وشوف المعاينة المباشرة. جرّب «ahmed» لرابط محجوز.', 'Sign up as a teacher, pick name, theme and link with the live preview. Try “ahmed” for a taken link.'), links: [['#/signup', tt('التسجيل', 'Sign up'), 'user-plus'], ['#/onboarding', tt('معالج الإعداد', 'Setup wizard'), 'sparkles']] },
      { t: tt('موقع المدرس المستقل', 'The teacher’s own site'), d: tt('الموقع بالثيم اللي اتختار في الإعداد.', 'The site in the theme chosen during setup.'), links: [['#/site/ahmed', tt('موقع أستاذ أحمد', 'Mr. Ahmed’s site'), 'external'], ['#/site/ahmed/course/co1', tt('صفحة كورس', 'Course page'), 'book']] },
      { t: tt('إضافة كورس', 'Add a course'), d: tt('كورس جديد بالوحدات والدروس ونوع البيع.', 'A new course with units, lessons and sale type.'), links: [['#/t/courses/new', tt('كورس جديد', 'New course'), 'plus'], ['#/t/courses/co1/builder', tt('محرر المحتوى', 'Content builder'), 'layers']] },
      { t: tt('الطلاب', 'Students'), d: tt('قائمة الطلاب بالمكان وحالة الدفع، وملف محمد علي.', 'Student list by place and payment status, and Mohamed Ali’s profile.'), links: [['#/t/students', tt('الطلاب', 'Students'), 'users'], ['#/t/students/s1', tt('ملف محمد', 'Mohamed’s profile'), 'user']] },
      { t: tt('تسجيل طالب في كورس', 'Enroll a student'), d: tt('سجّل سارة في كورس من ملفها.', 'Enroll Sara in a course from her profile.'), links: [['#/t/students/s2', tt('ملف سارة', 'Sara’s profile'), 'user-plus']] },
      { t: tt('الطالب بيتفرج على درس', 'Student watches a lesson'), d: tt('تجربة محمد على الموبايل: العلامة المائية وتقدم الكورس.', 'Mohamed’s mobile experience: watermark and course progress.'), links: [['#/s/dashboard', tt('لوحة الطالب', 'Student home'), 'home'], ['#/s/learn/co1/l2', tt('شاشة الدرس', 'Lesson player'), 'play-circle']] },
      { t: tt('المدرس يسجل الحضور', 'Teacher records attendance'), d: tt('حصة النهارده: السبت 4 م في سنتر النور — قاعة 1.', 'Today’s session: Saturday 4 PM at Al-Nour — Hall 1.'), links: [['#/t/attendance', tt('الحضور', 'Attendance'), 'check-square']] },
      { t: tt('امتحان ونتيجته', 'Create an exam & results'), d: tt('امتحان بمعادلات، ونتائج امتحان مراجعة التفاضل. محمد ممكن يحل e2 دلوقتي.', 'An exam with equations, and Calculus revision results. Mohamed can take e2 live.'), links: [['#/t/exams', tt('الامتحانات', 'Exams'), 'clipboard'], ['#/t/exams/e2/results', tt('النتائج', 'Results'), 'trophy'], ['#/s/exam/e2', tt('الطالب يحل', 'Student takes it'), 'edit']] },
      { t: tt('المدفوعات + إيصال سارة', 'Payments + Sara’s receipt'), d: tt('مدفوع vs قيد المراجعة (المعلّق مش بيتحسب مدفوع). راجع إيصال InstaPay بتاع سارة RC-301 واقبله.', 'Paid vs Pending (pending never counts as paid). Review Sara’s InstaPay receipt RC-301 and approve it.'), links: [['#/t/payments?tab=overview', tt('نظرة عامة', 'Overview'), 'wallet'], ['#/t/payments?tab=receipts', tt('الإيصالات', 'Receipts'), 'receipt']] },
      { t: tt('أكواد + استخدام كود', 'Generate & redeem codes'), d: tt('ولّد دفعة أكواد لسنتر النور، وبعدين استخدم FSL-DEMO-2026 من حساب الطالب لفتح مراجعة التفاضل.', 'Generate a batch for Al-Nour, then redeem FSL-DEMO-2026 from the student account to unlock Calculus revision.'), links: [['#/t/payments?tab=codes', tt('الأكواد', 'Codes'), 'ticket'], ['#/s/payments', tt('الطالب يستخدم الكود', 'Student redeems'), 'gift']], code: true },
      { t: tt('المساعد يمسح QR', 'Assistant scans a QR'), d: tt('وضع المساعد (كريم) على الموبايل: حضور بالكارنيه وتنبيه المستحقات.', 'Assistant mode (Karim) on mobile: card scan and a dues alert.'), links: [['#/t/assistant', tt('وضع المساعد', 'Assistant mode'), 'scan']] },
      { t: tt('تقرير ولي الأمر على واتساب', 'WhatsApp parent report'), d: tt('معاينة التقرير الأسبوعي لولي أمر محمد.', 'Preview the weekly report to Mohamed’s parent.'), links: [['#/t/whatsapp', tt('واتساب', 'WhatsApp'), 'whatsapp']] },
      { t: tt('لوحة سنتر النور', 'Al-Nour Center dashboard'), d: tt('أستاذ أحمد وأستاذة منى كل واحد بثيمه، والتسوية مع كل مدرس. لو بتعرض لسنتر ابدأ من هنا.', 'Mr. Ahmed and Ms. Mona each in their own theme, plus settlement. Start here when presenting to a center.'), links: [['#/c/dashboard', tt('لوحة السنتر', 'Center dashboard'), 'building'], ['#/c/teachers', tt('المدرسين', 'Teachers'), 'graduation'], ['#/c/settlement', tt('التسوية', 'Settlement'), 'cash']], center: true },
      { t: tt('الأجهزة وحد الأجهزة', 'Devices & device limit'), d: tt('أجهزة الطالب، وشاشة الوصول للحد الأقصى.', 'The student’s devices, and the limit-reached screen.'), links: [['#/s/devices', tt('أجهزتي', 'My devices'), 'laptop'], ['#/s/device-limit', tt('حد الأجهزة', 'Device limit'), 'alert']] },
    ];
    const groups = [
      { ic: 'globe', c: '#3B3FD8', t: tt('الموقع التسويقي', 'Marketing'), s: tt('الزائر والتسجيل', 'Visitors & sign-up'), l: [['#/', tt('الصفحة الرئيسية', 'Landing page')], ['#/login', tt('تسجيل الدخول', 'Log in')], ['#/forgot', tt('نسيت كلمة المرور', 'Forgot password')], ['#/signup', tt('إنشاء حساب', 'Sign up')], ['#/onboarding', tt('إعداد مدرس', 'Teacher setup')], ['#/onboarding?type=center', tt('إعداد سنتر', 'Center setup')]] },
      { ic: 'graduation', c: '#0E9F9A', t: tt('لوحة المدرس', 'Teacher dashboard'), s: tt('أستاذ أحمد', 'Mr. Ahmed'), l: [['#/t/dashboard', tt('الرئيسية', 'Dashboard')], ['#/t/courses', tt('الكورسات', 'Courses')], ['#/t/students', tt('الطلاب', 'Students')], ['#/t/groups', tt('المجموعات والجدول', 'Groups & schedule')], ['#/t/attendance', tt('الحضور', 'Attendance')], ['#/t/exams', tt('الامتحانات', 'Exams')], ['#/t/questions', tt('بنك الأسئلة', 'Question bank')], ['#/t/payments', tt('المدفوعات والأكواد', 'Payments & codes')], ['#/t/reports', tt('التقارير', 'Reports')], ['#/t/whatsapp', tt('واتساب', 'WhatsApp')], ['#/t/notifications', tt('الإشعارات', 'Notifications')], ['#/t/settings?tab=theme', tt('الإعدادات — الثيم', 'Settings — theme')]] },
      { ic: 'building', c: '#D9480F', t: tt('لوحة السنتر', 'Center dashboard'), s: tt('سنتر النور', 'Al-Nour Center'), l: [['#/c/dashboard', tt('الرئيسية', 'Dashboard')], ['#/c/teachers', tt('المدرسين', 'Teachers')], ['#/c/schedule', tt('جدول القاعات', 'Rooms schedule')], ['#/c/attendance', tt('الحضور اليوم', 'Today’s attendance')], ['#/c/staff', tt('الموظفين', 'Staff')], ['#/c/settlement', tt('التحصيل والتسوية', 'Collections & settlement')], ['#/c/codes', tt('الأكواد', 'Codes')], ['#/c/site', tt('موقع السنتر', 'Center website')]] },
      { ic: 'scan', c: '#7C3AED', t: tt('المساعد (موبايل)', 'Assistant (mobile)'), s: tt('كريم', 'Karim'), l: [['#/t/assistant', tt('وضع المساعد', 'Assistant mode')]] },
      { ic: 'external', c: '#059669', t: tt('موقع المدرس العام', 'Public teacher site'), s: 'ahmed.' + domain(), l: [['#/site/ahmed', tt('الرئيسية', 'Home')], ['#/site/ahmed/course/co1', tt('صفحة كورس', 'Course page')]] },
      { ic: 'map', c: '#B45309', t: tt('موقع السنتر', 'Center site'), s: 'alnour.' + domain(), l: [['#/center/alnour', tt('الرئيسية', 'Home')], ['#/center/alnour/ahmed', tt('صفحة أستاذ أحمد (ثيمه)', 'Mr. Ahmed’s page (his theme)')], ['#/center/alnour/mona', tt('صفحة أستاذة منى (ثيمها)', 'Ms. Mona’s page (her theme)')]] },
      { ic: 'user', c: '#0369A1', t: tt('تطبيق الطالب', 'Student app'), s: esc(L(DB.currentStudent().name)), l: [['#/s/login', tt('دخول الطالب', 'Student login')], ['#/s/register', tt('تسجيل طالب', 'Register')], ['#/s/otp', 'OTP'], ['#/s/device-policy', tt('سياسة الأجهزة', 'Device policy')], ['#/s/dashboard', tt('الرئيسية', 'Home')], ['#/s/courses', tt('كورساتي', 'My courses')], ['#/s/learn/co1/l2', tt('مشاهدة درس', 'Watch a lesson')], ['#/s/exams', tt('الامتحانات', 'Exams')], ['#/s/exam/e1/result', tt('نتيجة امتحان', 'Exam result')], ['#/s/schedule', tt('الجدول', 'Schedule')], ['#/s/payments', tt('المدفوعات', 'Payments')], ['#/s/checkout/co2', tt('الدفع', 'Checkout')], ['#/s/profile', tt('الملف الشخصي', 'Profile')], ['#/s/devices', tt('أجهزتي', 'My devices')], ['#/s/notifications', tt('الإشعارات', 'Notifications')]] },
      { ic: 'alert', c: '#C62828', t: tt('حالات خاصة', 'Special states'), s: tt('أخطاء ومنع وصول', 'Errors & blocks'), l: [['#/s/device-limit', tt('الوصول لحد الأجهزة', 'Device limit reached')], ['#/s/access-denied', tt('غير مسموح بالوصول', 'Access denied')], ['#/s/expired', tt('الاشتراك منتهي', 'Subscription expired')], ['#/not-a-real-page', tt('صفحة غير موجودة 404', 'Page not found 404')]] },
    ];
    const cur = App.state.session.studentId;
    const stuNotes = { s1: tt('مدفوع بكود — الطالب الأساسي', 'Paid by code — hero student'), s2: tt('إيصال InstaPay قيد المراجعة', 'InstaPay receipt pending'), s3: tt('مدفوع جزئيًا + جهاز جديد', 'Partially paid + new device'), s4: tt('تم الاسترداد', 'Refunded') };
    const pct = Math.round(done.length / flow.length * 100);
    return {
      title: tt('مركز العرض', 'Demo hub'),
      html: `<div class="dh">
        <header class="dh-hero"><div class="dh-wrap">
          <div class="row between wrap" style="padding-inline-end:70px"><a class="mk-logo" href="#/"><span class="mark">ف</span>${esc(L(App.state.platform.name))}</a><span class="dh-pill">${ic('calendar')}${tt('تاريخ العرض الثابت:', 'Fixed demo date:')} ${App.weekday(App.state.today, true)} ${App.date(App.state.today)}</span></div>
          <h1>${tt('مركز العرض', 'Demo hub')} <span style="opacity:.6;font-weight:600">· Prototype</span></h1>
          <p>${tt('كل خطوات العرض بالترتيب وروابط مباشرة لكل تجربة. البيانات وهمية ومتسقة — أي تعديل بيتحفظ لحد ما تعمل إعادة ضبط.', 'Every demo step in order with direct links to every experience. Data is fictional and consistent — changes persist until you reset.')}</p>
          <div class="row wrap mt-16">${UI.seg([{ key: 'ar', label: 'العربية' }, { key: 'en', label: 'English' }], App.lang, 'mk-hub-lang')}<button class="btn btn-outline" data-action="reset-demo">${ic('refresh')}${tt('إعادة ضبط البيانات', 'Reset demo data')}</button><a class="btn btn-primary" href="#/">${ic('play')}${tt('ابدأ العرض', 'Start the demo')}</a></div>
        </div></header>
        <div class="dh-wrap"><div class="dh-main">
          <section class="card">
            <div class="card-head"><div><h3>${tt('خطوات العرض المقترحة', 'Suggested demo flow')}</h3><div class="small muted">${tt('5–10 دقايق · لو بتعرض لسنتر ابدأ من الخطوة 14', '5–10 minutes · presenting to a center? start at step 14')}</div></div><div class="row gap-6" style="min-width:140px">${UI.progressLine(pct, pct === 100 ? 'success' : '')}</div></div>
            <ol class="dh-flow">${flow.map((s, i) => { const isDone = done.includes(i); return `<li class="dh-step ${isDone ? 'done' : ''}">
              <button class="dh-num" data-action="mk-hub-done" data-i="${i}" title="${tt('علّم كمكتمل', 'Mark as done')}" aria-label="${tt('علّم كمكتمل', 'Mark as done')}">${isDone ? ic('check') : i + 1}</button>
              <div class="grow"><div class="row gap-6 wrap"><span class="dh-t">${s.t}</span>${s.center ? `<span class="badge b-warning no-dot">${tt('للسناتر', 'For centers')}</span>` : ''}</div><div class="dh-d">${s.d}</div>
                <div class="dh-links">${s.links.map((l, k) => `<a class="btn btn-sm ${k === 0 ? 'btn-soft' : 'btn-ghost'}" href="${l[0]}">${ic(l[2])}${l[1]}</a>`).join('')}${s.code ? `<button class="btn btn-sm btn-ghost" data-action="copy" data-text="FSL-DEMO-2026">${ic('copy')}<span class="mono">FSL-DEMO-2026</span></button>` : ''}</div></div></li>`; }).join('')}</ol>
            ${done.length ? `<div class="card-foot row between"><span class="small muted">${tt(`${done.length} من ${flow.length} خطوات`, `${done.length} of ${flow.length} steps`)}</span><button class="btn btn-sm btn-ghost" data-action="mk-hub-clear">${tt('مسح التقدم', 'Clear progress')}</button></div>` : ''}
          </section>
          <aside class="dh-side">
            <div class="card"><div class="card-head"><div><h3>${tt('الطالب الحالي', 'Current student')}</h3><div class="small muted">${tt('بدّل عشان تعرض حالات دفع مختلفة', 'Switch to show different payment states')}</div></div></div>
              <div class="card-body" style="padding:14px">${['s1', 's2', 's3', 's4'].map(id => { const s = DB.student(id); return `<button class="dh-stu ${cur === id ? 'active' : ''}" data-action="switch-student" data-id="${id}">${UI.stuAvatar(s)}<span class="grow"><b>${esc(L(s.name))}</b><small>${stuNotes[id]}</small></span>${UI.badge(DB.payStatus(id))}</button>`; }).join('')}
                <a class="btn btn-primary btn-block mt-8" href="#/s/dashboard">${ic('user')}${tt('افتح تجربة', 'Open as')} ${esc(L(DB.currentStudent().name))}</a></div></div>
            <div class="card card-pad"><h3 class="mb-12">${tt('كود العرض', 'Demo code')}</h3><div class="dh-code"><div><span class="mono" style="font-weight:800;font-size:16px">FSL-DEMO-2026</span><div class="small muted">${tt('يفتح «مراجعة التفاضل» — غير مستخدم', 'Unlocks “Calculus Revision” — unused')}</div></div><button class="btn btn-sm btn-soft" data-action="copy" data-text="FSL-DEMO-2026">${ic('copy')}</button></div></div>
            <div class="card card-pad"><h3 class="mb-12">${tt('شخصيات العرض', 'Demo cast')}</h3>
              <ul class="list" style="margin:0 -20px">${[['graduation', tt('أستاذ أحمد — رياضيات (ثيم عصري)', 'Mr. Ahmed — Math (Modern theme)'), '#/t/dashboard'], ['building', tt('أ. سامح — صاحب سنتر النور', 'Mr. Sameh — Al-Nour owner'), '#/c/dashboard'], ['scan', tt('كريم — مساعد أستاذ أحمد', 'Karim — Mr. Ahmed’s assistant'), '#/t/assistant'], ['user', tt('هالة — استقبال سنتر النور', 'Hala — Al-Nour front desk'), '#/c/staff']].map(x => `<li style="padding:10px 20px"><span class="li-ic">${ic(x[0])}</span><span class="grow small">${x[1]}</span><a class="btn btn-sm btn-ghost btn-icon" href="${x[2]}" aria-label="open"><span class="flip-ltr" style="display:inline-flex">${ic('chevron-left')}</span></a></li>`).join('')}</ul></div>
          </aside>
        </div>
        <div class="section-title" style="margin-top:36px"><h2>${tt('كل التجارب', 'All experiences')}</h2><span class="small muted">${tt(`${groups.reduce((a, g) => a + g.l.length, 0)} شاشة`, `${groups.reduce((a, g) => a + g.l.length, 0)} screens`)}</span></div>
        <div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(270px,1fr));padding-bottom:80px">${groups.map(g => `<div class="dh-exp"><div class="dh-exp-h"><span class="ei" style="background:${g.c}">${ic(g.ic)}</span><div class="grow"><b>${g.t}</b><small>${g.s}</small></div><a class="btn btn-sm btn-ghost btn-icon" href="${g.l[0][0]}" aria-label="open">${ic('external')}</a></div><ul>${g.l.map(l => `<li><a href="${l[0]}"><span>${l[1]}</span><code>${esc(l[0].slice(1))}</code></a></li>`).join('')}</ul></div>`).join('')}</div>
        </div></div>`,
    };
  }, { layout: 'bare' });
  App.action('mk-hub-lang', (el) => { if (el.dataset.key !== App.lang) App.setLang(el.dataset.key); });
  App.action('mk-hub-done', (el) => { const i = +el.dataset.i; const d = App.state.mkDemoDone = App.state.mkDemoDone || []; const k = d.indexOf(i); if (k >= 0) d.splice(k, 1); else d.push(i); App.save(); App.rerender(); });
  App.action('mk-hub-clear', () => { App.state.mkDemoDone = []; App.save(); App.rerender(); UI.toast(tt('تم مسح تقدم العرض', 'Demo progress cleared'), 'info'); });
})();
