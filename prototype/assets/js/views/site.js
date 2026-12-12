/* =========================================================
   Fasl prototype — PUBLIC SITES (prefix si-)
   Routes:
     /site/:slug                    teacher public website (teacher theme)
     /site/:slug/course/:id         course detail + purchase card
     /center/:slug                  center public website (center theme)
     /center/:slug/:teacherSlug     teacher page inside a center (TEACHER theme + center badge)
   ========================================================= */
(function () {
  const esc = (s) => App.esc(s);
  const Lx = (o) => esc(L(o));
  const B = (ar, en) => ({ ar, en });

  // ---------------------------------------------------------------- CSS
  UI.css('site-css', `
  .themed [id^="si-"]{scroll-margin-top:78px}
  .si-ic{display:inline-flex}
  .si-ic svg{width:16px;height:16px}
  .si-menu-btn{display:none}
  @media (max-width:900px){.si-menu-btn{display:grid}}
  @media (max-width:520px){
    .themed .s-header .inner{gap:8px;padding:0 12px}
    .themed .s-header .btn-brand{height:34px;padding:0 11px;font-size:12.5px}
    .themed .s-logo small{display:none}
    .themed .s-logo .s-logo-text{font-size:14.5px}
    .themed .s-logo .s-mark{width:34px;height:34px;font-size:15px}
  }
  /* center badge in teacher header */
  .si-cbadge{display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 10px 0 4px;border-radius:999px;background:color-mix(in srgb,var(--cb) 12%,#fff);border:1px solid color-mix(in srgb,var(--cb) 35%,transparent);color:var(--cb)!important;font-size:12.5px;font-weight:700;text-decoration:none!important;white-space:nowrap;flex:none}
  [dir=ltr] .si-cbadge{padding:0 4px 0 10px}
  .si-cbadge b{width:22px;height:22px;border-radius:50%;background:var(--cb);color:#fff;display:grid;place-items:center;font-size:11.5px}
  @media (max-width:640px){.si-cbadge span{display:none}.si-cbadge{padding:0 4px!important}}
  /* crumb strip */
  .si-crumb{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--s-muted);padding:12px 0;flex-wrap:wrap}
  .si-crumb a{font-weight:600;text-decoration:none}
  .si-crumb svg{width:14px;height:14px}
  .si-hero .si-crumb,.si-chero .si-crumb{color:inherit;opacity:.85;padding:0 0 14px}
  .si-hero .si-crumb a,.si-chero .si-crumb a{color:inherit}

  /* ================= HERO (shared skeleton, themed below) ================= */
  .si-hero{position:relative;overflow:hidden;padding:60px 0 72px}
  .si-deco{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .si-deco i{position:absolute;display:block}
  .si-hero-in{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:40px;align-items:center}
  .si-eyebrow{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:13.5px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.16)}
  .si-eyebrow svg{width:16px;height:16px}
  .si-hero h1{font-size:clamp(30px,5.2vw,54px);line-height:1.15;margin:16px 0 12px;font-weight:800;letter-spacing:-.5px}
  .si-tagline{font-size:clamp(16px,2vw,19.5px);opacity:.93;max-width:560px;margin:0;line-height:1.7}
  .si-who{margin-top:14px;font-weight:600;opacity:.9;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .si-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
  .si-cta .btn{height:50px;padding:0 24px;font-size:15.5px}
  .themed .si-btn-hero{background:#fff;color:var(--brand);box-shadow:0 8px 24px rgba(0,0,0,.14)}
  .themed .si-btn-hero:hover{filter:brightness(.97)}
  .themed .si-btn-ghost{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.4)}
  .themed .si-btn-ghost:hover{background:rgba(255,255,255,.2)}
  .si-trust{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}
  .si-trust span{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,.12)}
  .si-trust svg{width:14px;height:14px}
  .si-art{position:relative;min-height:360px;display:grid;place-items:center}
  .si-portrait{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}
  .si-pmark{display:grid;place-items:center;font-weight:800;line-height:1}
  .si-pcap b{display:block;font-size:17px}
  .si-pcap small{display:block;opacity:.8;font-size:13px}
  .si-float{position:absolute;display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--s-surface);color:var(--s-text);border-radius:14px;box-shadow:0 12px 30px rgba(15,23,42,.18);z-index:2;white-space:nowrap}
  .si-float .fi{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--brand) 12%,transparent);color:var(--brand);flex:none}
  .si-float .fi svg{width:18px;height:18px}
  .si-float b{display:block;font-size:17px;line-height:1.1}
  .si-float small{color:var(--s-muted);font-size:12px}
  .si-float.f1{top:6%;inset-inline-start:-2%}
  .si-float.f2{bottom:16%;inset-inline-end:-4%}
  .si-float.f3{bottom:-2%;inset-inline-start:8%}
  .si-statbar{display:none}
  @keyframes si-bob{50%{transform:translateY(-8px)}}
  @keyframes si-morph{50%{border-radius:58% 42% 37% 63% / 55% 61% 39% 45%}}
  @keyframes si-rot{to{transform:rotate(360deg)}}
  @media (max-width:860px){
    .si-hero{padding:36px 0 44px}
    .si-hero-in{grid-template-columns:1fr;gap:26px}
    .si-art{min-height:0;display:flex;flex-direction:column;gap:14px}
    .si-float{position:static;animation:none!important;transform:none!important}
    .si-floats{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
    .si-float{padding:8px 11px;box-shadow:0 4px 14px rgba(15,23,42,.12)}
    .si-float .fi{width:30px;height:30px}
    .si-float b{font-size:15px}
    .si-cta .btn{flex:1 1 auto;height:48px}
    .themed .si-portrait{width:min(210px,62%)!important}
    .themed[data-theme=modern] .si-portrait{aspect-ratio:1}
    .themed[data-theme=modern] .si-pmark{width:92px;height:92px;font-size:42px}
    .themed[data-theme=vivid] .si-pmark{font-size:72px}
    .themed[data-theme=dark] .si-pmark{font-size:64px}
    .themed[data-theme=formal] .si-pmark{width:84px;height:84px;font-size:44px}
    .themed[data-theme=formal] .si-portrait{padding-top:14%}
    .themed[data-theme=vivid] .si-deco .b3,.themed[data-theme=vivid] .si-deco .b2{display:none}
  }
  @media (min-width:861px){.si-floats{display:contents}}

  /* ---------- MODERN: gradient, glass portrait card, floating stat cards ---------- */
  .themed[data-theme=modern] .si-hero{padding:68px 0 96px}
  .themed[data-theme=modern] .si-deco .b1{width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.2),transparent 65%);top:-220px;inset-inline-end:-140px}
  .themed[data-theme=modern] .si-deco .b2{width:240px;height:170px;background-image:radial-gradient(rgba(255,255,255,.3) 1.6px,transparent 1.6px);background-size:18px 18px;bottom:26px;inset-inline-start:3%}
  .themed[data-theme=modern] .si-deco .b3{width:900px;height:900px;border-radius:50%;border:1px solid rgba(255,255,255,.12);bottom:-640px;inset-inline-start:-200px}
  .themed[data-theme=modern] .si-portrait{width:min(300px,84%);aspect-ratio:1/1.1;border-radius:32px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(8px);transform:rotate(-3deg);box-shadow:0 30px 60px rgba(0,0,0,.18)}
  .themed[data-theme=modern] .si-pmark{width:124px;height:124px;border-radius:50%;background:#fff;color:var(--brand);font-size:58px;box-shadow:0 10px 30px rgba(0,0,0,.15)}
  .themed[data-theme=modern] .si-float{animation:si-bob 5s ease-in-out infinite}
  .themed[data-theme=modern] .si-float.f2{animation-delay:-1.6s}
  .themed[data-theme=modern] .si-float.f3{animation-delay:-3.2s}
  .themed[data-theme=modern] .si-kicker{background:color-mix(in srgb,var(--brand) 10%,transparent);padding:4px 12px;border-radius:999px}

  /* ---------- VIVID: blobs, round portrait with dashed ring, pill stickers ---------- */
  .themed[data-theme=vivid] .si-hero{padding:56px 0 104px;border-radius:0 0 50% 50% / 0 0 70px 70px}
  .themed[data-theme=vivid] .si-deco .b1{width:380px;height:380px;border-radius:42% 58% 63% 37% / 41% 44% 56% 59%;background:rgba(255,255,255,.15);top:-110px;inset-inline-start:-90px;animation:si-morph 9s ease-in-out infinite}
  .themed[data-theme=vivid] .si-deco .b2{width:120px;height:120px;border-radius:50%;border:16px solid color-mix(in srgb,var(--brand-2) 55%,#fff);opacity:.75;bottom:60px;inset-inline-end:44%}
  .themed[data-theme=vivid] .si-deco .b3{width:96px;height:28px;border-radius:99px;background:#FDE047;transform:rotate(-24deg);top:18%;inset-inline-end:47%;box-shadow:130px 260px 0 -6px rgba(255,255,255,.35)}
  .themed[data-theme=vivid] .si-deco .b4{width:0;height:0;border-inline-start:26px solid transparent;border-inline-end:26px solid transparent;border-bottom:44px solid rgba(255,255,255,.28);top:62%;inset-inline-start:6%;transform:rotate(18deg)}
  .themed[data-theme=vivid] .si-portrait{width:min(270px,76%);aspect-ratio:1;border-radius:50%;background:color-mix(in srgb,var(--brand-2) 75%,#fff);border:10px solid #fff;box-shadow:0 20px 50px rgba(0,0,0,.18)}
  .themed[data-theme=vivid] .si-portrait::before{content:"";position:absolute;inset:-26px;border-radius:50%;border:3px dashed rgba(255,255,255,.6);animation:si-rot 40s linear infinite}
  .themed[data-theme=vivid] .si-pmark{font-size:92px;color:#fff;text-shadow:0 6px 0 rgba(0,0,0,.12)}
  .themed[data-theme=vivid] .si-pcap{display:none}
  .themed[data-theme=vivid] .si-float{border-radius:999px;padding:8px 18px 8px 8px;transform:rotate(-4deg)}
  [dir=ltr] .themed[data-theme=vivid] .si-float{padding:8px 8px 8px 18px}
  .themed[data-theme=vivid] .si-float.f2{transform:rotate(5deg)}
  .themed[data-theme=vivid] .si-float .fi{border-radius:50%;background:var(--brand-2);color:#fff}
  .themed[data-theme=vivid] .si-float.f2 .fi{background:#F59E0B}
  .themed[data-theme=vivid] .si-float.f3 .fi{background:var(--brand)}
  .themed[data-theme=vivid] .si-eyebrow{background:#FDE047;color:#1F2937;transform:rotate(-2deg)}
  .themed[data-theme=vivid] .si-hero h1{font-size:clamp(32px,5.6vw,58px)}
  .themed[data-theme=vivid] .si-head{text-align:center}
  .themed[data-theme=vivid] .si-head .s-section-title::after{margin-inline:auto}
  .themed[data-theme=vivid] .si-head .si-sub{margin-inline:auto}
  .themed[data-theme=vivid] .si-kicker{background:var(--brand-2);color:#fff;padding:4px 14px;border-radius:999px;transform:rotate(-2deg)}
  .themed[data-theme=vivid] .si-alt{background:color-mix(in srgb,var(--brand) 9%,#fff);border-radius:48px;margin:0 10px}
  .themed[data-theme=vivid] .si-ccard:hover{transform:translateY(-4px) rotate(-.6deg)}
  .themed[data-theme=vivid] .si-review:nth-child(3n+1){background:color-mix(in srgb,var(--brand) 9%,#fff)}
  .themed[data-theme=vivid] .si-review:nth-child(3n+2){background:color-mix(in srgb,var(--brand-2) 9%,#fff)}
  .themed[data-theme=vivid] .si-review:nth-child(3n){background:#FFFBEB}
  .themed[data-theme=vivid] .si-review{border-bottom-left-radius:6px}
  .themed[data-theme=vivid] .si-gcard .si-gtop{background:linear-gradient(120deg,var(--brand),var(--brand-2));color:#fff}
  .themed[data-theme=vivid] .si-gcard .si-gtop .muted{color:rgba(255,255,255,.85)}

  /* ---------- DARK: glow, grid lines, outlined everything ---------- */
  .themed[data-theme=dark] .si-hero{padding:80px 0 88px;border-bottom:1px solid var(--s-border);border-radius:0}
  .themed[data-theme=dark] .si-deco .b1{inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(ellipse at 50% 40%,#000 25%,transparent 75%);mask-image:radial-gradient(ellipse at 50% 40%,#000 25%,transparent 75%)}
  .themed[data-theme=dark] .si-deco .b2{width:440px;height:440px;border-radius:50%;background:var(--brand);filter:blur(110px);opacity:.42;bottom:-220px;inset-inline-start:8%}
  .themed[data-theme=dark] .si-deco .b3{width:240px;height:240px;border-radius:50%;background:var(--brand-2);filter:blur(100px);opacity:.28;top:4%;inset-inline-end:22%}
  .themed[data-theme=dark] .si-eyebrow{background:rgba(255,255,255,.04);border:1px solid var(--s-border)}
  .themed[data-theme=dark] .si-eyebrow::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--brand);box-shadow:0 0 12px var(--brand)}
  .themed[data-theme=dark] .si-hero h1{background:linear-gradient(90deg,#fff 30%,color-mix(in srgb,var(--brand) 55%,#fff));-webkit-background-clip:text;background-clip:text;color:transparent}
  .themed[data-theme=dark] .si-trust span{background:transparent;border:1px solid var(--s-border)}
  .themed[data-theme=dark] .si-btn-hero{background:var(--brand);color:#fff;box-shadow:0 0 32px color-mix(in srgb,var(--brand) 55%,transparent)}
  .themed[data-theme=dark] .si-btn-ghost{background:transparent;border-color:var(--s-border);color:var(--s-text)}
  .themed[data-theme=dark] .si-portrait{width:min(270px,76%);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 50% 30%,#1A2342,#0B1020 70%);border:1px solid color-mix(in srgb,var(--brand) 55%,transparent);box-shadow:0 0 0 14px rgba(255,255,255,.02),0 0 0 28px rgba(255,255,255,.015),0 0 90px color-mix(in srgb,var(--brand) 40%,transparent)}
  .themed[data-theme=dark] .si-pmark{font-size:84px;background:linear-gradient(135deg,var(--brand),var(--brand-2));-webkit-background-clip:text;background-clip:text;color:transparent}
  .themed[data-theme=dark] .si-pcap{color:var(--s-muted)}
  .themed[data-theme=dark] .si-float{background:rgba(19,26,49,.78);border:1px solid var(--s-border);backdrop-filter:blur(10px);box-shadow:none}
  .themed[data-theme=dark] .si-float .fi{background:transparent;border:1px solid color-mix(in srgb,var(--brand) 60%,transparent);color:color-mix(in srgb,var(--brand) 55%,#fff)}
  .themed[data-theme=dark] .si-kicker{font-family:ui-monospace,Menlo,monospace;letter-spacing:.5px;color:color-mix(in srgb,var(--brand) 55%,#fff)}
  .themed[data-theme=dark] .si-alt{background:#0E1429;border-block:1px solid var(--s-border)}
  .themed[data-theme=dark] .s-card{background:transparent}
  .themed[data-theme=dark] .si-ccard:hover,.themed[data-theme=dark] .si-gcard:hover{box-shadow:0 0 0 1px var(--brand),0 10px 40px color-mix(in srgb,var(--brand) 25%,transparent)}
  .themed[data-theme=dark] .si-band{background:transparent;border:1px solid color-mix(in srgb,var(--brand) 50%,transparent);box-shadow:inset 0 0 80px color-mix(in srgb,var(--brand) 18%,transparent)}
  .themed[data-theme=dark] .badge.b-brand{color:color-mix(in srgb,var(--brand) 55%,#fff)}
  .themed[data-theme=dark] .si-price{color:#fff}
  .themed[data-theme=dark] .si-lesson:hover{background:rgba(255,255,255,.03)}

  /* ---------- FORMAL: classic split, framed portrait box, rules, stat bar ---------- */
  .themed[data-theme=formal] .si-hero{padding:64px 0;border-top:4px solid var(--brand-2)}
  .themed[data-theme=formal] .si-deco .b1{inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.035) 0 2px,transparent 2px 16px)}
  .themed[data-theme=formal] .si-eyebrow{background:none;padding:0;border-radius:0;color:color-mix(in srgb,var(--brand-2) 70%,#fff);letter-spacing:.3px}
  .themed[data-theme=formal] .si-eyebrow::before{content:"";width:30px;height:2px;background:var(--brand-2)}
  .themed[data-theme=formal] .si-hero h1{font-weight:700;letter-spacing:0}
  .themed[data-theme=formal] .si-hero h1::after{content:"";display:block;width:76px;height:3px;background:var(--brand-2);margin-top:18px}
  .themed[data-theme=formal] .si-trust span{background:none;border:1px solid rgba(255,255,255,.3);border-radius:2px}
  .themed[data-theme=formal] .si-btn-hero{background:var(--brand-2);color:#fff;box-shadow:none}
  .themed[data-theme=formal] .si-btn-ghost{background:transparent;border-color:rgba(255,255,255,.55)}
  .themed[data-theme=formal] .si-portrait{width:min(270px,78%);aspect-ratio:4/5;border-radius:0;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.45);box-shadow:16px 16px 0 var(--brand-2);justify-content:flex-start;padding-top:22%}
  [dir=ltr] .themed[data-theme=formal] .si-portrait{box-shadow:-16px 16px 0 var(--brand-2)}
  .themed[data-theme=formal] .si-pmark{width:116px;height:116px;border:2px solid rgba(255,255,255,.7);font-size:60px;font-family:var(--s-head-font);font-weight:700;color:#fff}
  .themed[data-theme=formal] .si-pcap{position:absolute;bottom:0;inset-inline:0;background:#fff;color:var(--brand);padding:12px 10px}
  .themed[data-theme=formal] .si-pcap small{color:var(--brand-2);opacity:1;font-weight:700}
  .themed[data-theme=formal] .si-float{display:none}
  .themed[data-theme=formal] .si-statbar{display:block;background:var(--s-surface);border-bottom:1px solid var(--s-border)}
  .si-statbar .s-container{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
  .si-statbar .sb{padding:22px 16px;text-align:center;border-inline-start:1px solid var(--s-border)}
  .si-statbar .sb:first-child{border-inline-start:0}
  .si-statbar b{display:block;font-family:var(--s-head-font);font-size:28px;color:var(--brand);line-height:1.2}
  .si-statbar small{color:var(--s-muted);font-size:13px}
  @media (max-width:760px){.si-statbar .s-container{grid-template-columns:repeat(2,minmax(0,1fr))}.si-statbar .sb:nth-child(3){border-inline-start:0}.si-statbar .sb:nth-child(n+3){border-top:1px solid var(--s-border)}}
  .themed[data-theme=formal] .si-sec + .si-sec{border-top:1px solid var(--s-border)}
  .themed[data-theme=formal] .si-alt{background:var(--s-surface)}
  .themed[data-theme=formal] .si-kicker{color:var(--brand-2);letter-spacing:1px;text-transform:uppercase;font-size:12px}
  .themed[data-theme=formal] .si-courses{grid-template-columns:1fr}
  .themed[data-theme=formal] .si-ccard{flex-direction:row}
  .themed[data-theme=formal] .si-ccard .si-ccover{width:300px;flex:none;padding:14px}
  .themed[data-theme=formal] .si-ccard .course-cover{border-radius:0;height:100%}
  .themed[data-theme=formal] .si-ccard:hover{transform:none;border-color:var(--brand)}
  @media (max-width:760px){.themed[data-theme=formal] .si-ccard{flex-direction:column}.themed[data-theme=formal] .si-ccard .si-ccover{width:auto}}
  .themed[data-theme=formal] .si-review::before{content:"\\201D";position:absolute;top:-6px;inset-inline-end:16px;font-size:72px;line-height:1;font-family:Georgia,serif;color:var(--brand-2);opacity:.5}
  .themed[data-theme=formal] .si-band{border-radius:0;background:var(--brand);border-top:4px solid var(--brand-2)}
  .themed[data-theme=formal] .si-acc summary{font-family:var(--s-head-font)}
  .themed[data-theme=formal] .si-chero{border-top:4px solid var(--brand-2)}

  .themed[data-theme=modern] .si-alt,.themed:not([data-theme]) .si-alt{background:var(--s-surface)}

  /* ================= SECTIONS ================= */
  .si-head{margin-bottom:26px}
  .si-kicker{display:inline-block;font-size:13px;font-weight:700;color:var(--brand);margin-bottom:10px}
  .si-head .s-section-title{font-size:clamp(23px,3.2vw,30px)}
  .si-sub{max-width:620px;margin:6px 0 0}
  @media (max-width:760px){.s-section{padding:40px 0}}
  /* course cards */
  .si-courses{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
  .si-ccard{display:flex;flex-direction:column;text-decoration:none!important;color:inherit!important;overflow:hidden;transition:transform .18s,box-shadow .18s,border-color .18s}
  .si-ccard:hover{transform:translateY(-3px)}
  .si-ccover{padding:12px 12px 0}
  .si-cbody{padding:14px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
  .si-cbody h3{font-size:18px;margin:2px 0 0}
  .si-cbody p{margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .si-cmeta{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--s-muted)}
  .si-cmeta span{display:inline-flex;align-items:center;gap:5px}
  .si-cmeta svg{width:15px;height:15px}
  .si-cfoot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:12px;border-top:1px dashed var(--s-border)}
  .si-price{font-size:21px;font-weight:800;color:var(--s-text)}
  .si-price small{font-size:12.5px;font-weight:600;color:var(--s-muted)}
  .si-soft{background:color-mix(in srgb,var(--s-text) 7%,transparent);color:var(--s-muted)}
  .si-emptyc{padding:40px 24px;text-align:center}
  .si-emptyc .ei{width:76px;height:76px;margin:0 auto 14px;border-radius:calc(var(--s-radius) * 1.2);display:grid;place-items:center;background:color-mix(in srgb,var(--brand) 12%,transparent);color:var(--brand);position:relative}
  .si-emptyc .ei::after{content:"";position:absolute;width:18px;height:18px;border-radius:50%;background:var(--brand-2);top:-5px;inset-inline-end:-5px;border:3px solid var(--s-surface)}
  .si-emptyc .ei svg{width:34px;height:34px}
  .si-emptyc h3{margin-bottom:6px}
  .si-emptyc p{max-width:420px;margin:0 auto 16px}
  /* about */
  .si-about{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:22px;align-items:start}
  @media (max-width:860px){.si-about{grid-template-columns:1fr}}
  .si-bio{font-size:16.5px;line-height:1.9;margin:0 0 18px}
  .si-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
  .si-fact{padding:14px;border-radius:calc(var(--s-radius) * .7);background:color-mix(in srgb,var(--brand) 7%,transparent)}
  .si-fact b{display:block;font-size:20px;color:var(--brand)}
  .themed[data-theme=dark] .si-fact b{color:color-mix(in srgb,var(--brand) 55%,#fff)}
  .si-fact small{color:var(--s-muted);font-size:12.5px}
  .si-places{list-style:none;margin:0;padding:0}
  .si-places li{display:flex;gap:12px;padding:14px 18px;border-bottom:1px solid var(--s-border);align-items:flex-start}
  .si-places li:last-child{border-bottom:0}
  .si-pi{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;flex:none;color:#fff}
  .si-pi svg{width:18px;height:18px}
  /* top students */
  .si-top{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px}
  .si-tops{padding:18px 14px;text-align:center;position:relative}
  .si-medal{position:absolute;top:10px;inset-inline-start:10px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;font-weight:800;color:#fff;background:var(--s-muted)}
  .si-medal.m1{background:#D4A017}.si-medal.m2{background:#94A3B8}.si-medal.m3{background:#B4692E}
  .si-tops .avatar{width:54px;height:54px;font-size:20px;margin:6px auto 10px;display:grid}
  .si-tops b{display:block;font-size:16px}
  .si-score{font-size:24px;font-weight:800;color:var(--brand);margin-top:4px}
  .themed[data-theme=dark] .si-score{color:color-mix(in srgb,var(--brand) 55%,#fff)}
  /* groups */
  .si-groups{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(270px,1fr))}
  .si-gcard{overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .18s}
  .si-gtop{padding:16px 18px;border-bottom:1px solid var(--s-border)}
  .si-gtop b{font-size:16.5px;display:block;margin-top:6px}
  .si-gbody{padding:14px 18px;display:flex;flex-direction:column;gap:9px;font-size:14px;flex:1}
  .si-gbody .r{display:flex;gap:8px;align-items:flex-start}
  .si-gbody .r svg{width:16px;height:16px;color:var(--s-muted);flex:none;margin-top:3px}
  .si-gfoot{padding:12px 18px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}
  .si-seats{font-size:12.5px;font-weight:700;color:#15803D}
  .si-seats.low{color:#B45309}.si-seats.full{color:#B91C1C}
  .si-next{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:3px 9px;border-radius:999px;background:color-mix(in srgb,var(--brand-2) 14%,transparent);color:var(--brand-2)}
  .themed[data-theme=dark] .si-next{color:color-mix(in srgb,var(--brand-2) 60%,#fff)}
  .si-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-inline-end:6px}
  /* reviews */
  .si-reviews{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
  .si-review{padding:20px;position:relative;display:flex;flex-direction:column;gap:12px}
  .si-review p{margin:0;line-height:1.8;flex:1}
  .si-stars{color:#F59E0B;display:flex;gap:2px}
  .si-stars svg{width:16px;height:16px;fill:currentColor}
  .si-stars .off{color:color-mix(in srgb,var(--s-text) 18%,transparent)}
  .si-rwho{display:flex;align-items:center;gap:10px}
  .si-rwho small{display:block;color:var(--s-muted)}
  /* accordion */
  .si-acc{border:1px solid var(--s-border);border-radius:var(--s-radius);background:var(--s-surface);margin-bottom:10px;overflow:hidden}
  .si-acc summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:16px 18px;font-weight:700}
  .si-acc summary::-webkit-details-marker{display:none}
  .si-acc summary .chev{margin-inline-start:auto;transition:transform .2s;display:inline-flex;color:var(--s-muted)}
  .si-acc summary .chev svg{width:18px;height:18px}
  .si-acc[open] summary .chev{transform:rotate(180deg)}
  .si-acc .acc-body{padding:0 18px 16px;color:var(--s-muted);line-height:1.8}
  .si-faq{max-width:820px}
  .themed[data-theme=vivid] .si-faq{margin-inline:auto}
  /* contact */
  .si-contact{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px}
  @media (max-width:760px){.si-contact{grid-template-columns:1fr}}
  .si-wa{display:flex;align-items:center;gap:14px;padding:16px;border-radius:calc(var(--s-radius) * .8);background:#E8F8EE;color:#14532D;margin-bottom:14px}
  .themed[data-theme=dark] .si-wa{background:rgba(37,211,102,.1);color:#B7F5CD}
  .si-wa .wi{width:46px;height:46px;border-radius:50%;background:#25D366;color:#fff;display:grid;place-items:center;flex:none}
  .si-wa .wi svg{width:24px;height:24px}
  .si-clist{display:flex;flex-direction:column;gap:2px}
  .si-clist a,.si-clist button{display:flex;align-items:center;gap:12px;padding:11px 6px;border:0;background:none;font:inherit;color:var(--s-text)!important;text-decoration:none!important;cursor:pointer;border-bottom:1px solid var(--s-border);text-align:start;width:100%}
  .si-clist a:last-child,.si-clist button:last-child{border-bottom:0}
  .si-clist .ci{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--brand) 10%,transparent);color:var(--brand);flex:none}
  .themed[data-theme=dark] .si-clist .ci{color:color-mix(in srgb,var(--brand) 55%,#fff)}
  .si-clist .ci svg{width:17px;height:17px}
  .si-clist small{display:block;color:var(--s-muted);font-size:12.5px}
  /* CTA band */
  .si-band{border-radius:calc(var(--s-radius) * 1.4);background:var(--s-hero);color:#fff;padding:36px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;position:relative;overflow:hidden}
  .themed[data-theme=dark] .si-band{color:var(--s-text)}
  .si-band h2{color:inherit;margin:0 0 6px;font-size:clamp(21px,3vw,28px)}
  .si-band p{margin:0;opacity:.9}
  .si-band .btn{height:50px;padding:0 26px}
  /* states */
  .si-state{min-height:62vh;display:grid;place-items:center;padding:40px 18px;text-align:center}
  .si-state .box{max-width:520px}
  .si-state .ic{width:90px;height:90px;border-radius:calc(var(--s-radius) * 1.4);display:grid;place-items:center;margin:0 auto 18px;background:color-mix(in srgb,var(--brand) 12%,transparent);color:var(--brand)}
  .si-state .ic svg{width:42px;height:42px}
  .si-state h1{font-size:24px;margin-bottom:8px}
  .si-state .sugg{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:18px}
  .si-chipl{display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:999px;border:1px solid var(--s-border);background:var(--s-surface);font-weight:600;font-size:13.5px;text-decoration:none!important;color:var(--s-text)!important}
  [dir=ltr] .si-chipl{padding:6px 6px 6px 12px}
  .si-chipl i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-size:12px;font-weight:800}

  /* ================= COURSE DETAIL ================= */
  .si-chero{background:var(--s-hero);color:var(--s-hero-text);padding:30px 0 40px;position:relative;overflow:hidden}
  .themed[data-theme=dark] .si-chero{color:var(--s-text);border-bottom:1px solid var(--s-border)}
  .themed[data-theme=vivid] .si-chero{border-radius:0 0 40px 40px}
  .si-chero .si-deco .b2,.si-chero .si-deco .b3{display:none}
  .si-chero h1{color:inherit;font-size:clamp(26px,4vw,40px);margin:10px 0}
  .si-chero-in{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,.9fr);gap:32px;align-items:center;position:relative;z-index:1}
  .si-chero .course-cover{box-shadow:0 20px 50px rgba(0,0,0,.25);font-size:18px}
  .si-chero .lead{opacity:.92;max-width:620px;line-height:1.8;margin:0}
  .si-cbadges{display:flex;gap:8px;flex-wrap:wrap}
  .si-cbadges span{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:999px;background:rgba(255,255,255,.16);font-size:12.5px;font-weight:700}
  .themed[data-theme=dark] .si-cbadges span{background:rgba(255,255,255,.05);border:1px solid var(--s-border)}
  .themed[data-theme=formal] .si-cbadges span{border-radius:2px}
  .si-cbadges svg{width:14px;height:14px}
  .si-cmetah{display:flex;gap:18px;flex-wrap:wrap;margin-top:16px;font-size:14px;font-weight:600;opacity:.95}
  .si-cmetah span{display:inline-flex;align-items:center;gap:6px}
  .si-cmetah svg{width:17px;height:17px}
  @media (max-width:860px){.si-chero-in{grid-template-columns:1fr}.si-chero .si-ccov{order:-1;max-width:420px}}
  .si-cgrid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:28px;align-items:start;padding-top:28px;padding-bottom:40px}
  @media (max-width:980px){.si-cgrid{grid-template-columns:1fr}}
  .si-cblock{margin-bottom:30px}
  .si-cblock > h2{font-size:21px;margin-bottom:14px}
  .si-incl{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}
  .si-incl .it{padding:14px;display:flex;flex-direction:column;gap:6px}
  .si-incl .it .bl-ic{width:36px;height:36px}
  .si-incl b{font-size:20px}
  .si-incl small{color:var(--s-muted)}
  .si-lesson{display:flex;align-items:center;gap:12px;width:100%;padding:11px 18px;border:0;border-top:1px solid var(--s-border);background:none;font:inherit;color:var(--s-text);cursor:pointer;text-align:start}
  .si-lesson:hover{background:color-mix(in srgb,var(--brand) 4%,transparent)}
  .si-lesson .bl-ic{width:34px;height:34px;flex:none;border-radius:10px;display:grid;place-items:center}
  .si-lesson .bl-ic svg{width:17px;height:17px}
  .si-lesson .lt{flex:1;min-width:0}
  .si-lesson .lt b{display:block;font-weight:600;font-size:14.5px}
  .si-lesson .lt small{color:var(--s-muted);font-size:12.5px}
  .si-lesson .lk{display:inline-flex;align-items:center;gap:6px;color:var(--s-muted);font-size:13px;font-weight:600}
  .si-lesson .lk svg{width:16px;height:16px}
  .si-lesson.is-free .lk{color:var(--brand)}
  .si-acc .acc-meta{font-weight:500;font-size:13px;color:var(--s-muted)}
  .si-tcardm{display:flex;gap:16px;align-items:center;padding:18px;flex-wrap:wrap}
  .si-tcardm .s-mark{width:64px;height:64px;border-radius:calc(var(--s-radius) * .9);background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;display:grid;place-items:center;font-size:28px;font-weight:800;flex:none}
  .si-buy{position:sticky;top:84px;overflow:hidden}
  .si-buy .bh{padding:20px 20px 0}
  .si-buy .big{font-size:32px;font-weight:800;line-height:1.1}
  .si-buy .big small{font-size:14px;color:var(--s-muted);font-weight:600}
  .si-buy .bb{padding:16px 20px 20px;display:flex;flex-direction:column;gap:10px}
  .si-buy .bb .btn{height:48px}
  .si-opt{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:calc(var(--s-radius) * .6);border:1px solid var(--s-border);font-size:14px}
  .si-opt.best{border-color:var(--brand);background:color-mix(in srgb,var(--brand) 6%,transparent)}
  .si-save{font-size:11.5px;font-weight:800;color:#15803D;background:#DCFCE7;padding:2px 7px;border-radius:999px}
  .si-checks{list-style:none;margin:6px 0 0;padding:14px 20px 18px;border-top:1px solid var(--s-border);display:flex;flex-direction:column;gap:9px;font-size:13.5px}
  .si-checks li{display:flex;gap:8px;align-items:flex-start}
  .si-checks svg{width:16px;height:16px;color:#15803D;flex:none;margin-top:3px}
  .si-pays{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:11.5px;color:var(--s-muted)}
  .si-pays span{border:1px solid var(--s-border);border-radius:6px;padding:2px 7px}
  .si-buybar{display:none}
  @media (max-width:980px){
    .si-buy{position:static}
    .si-buybar{display:flex;position:fixed;bottom:0;inset-inline:0;z-index:45;background:var(--s-surface);border-top:1px solid var(--s-border);padding:10px 14px calc(10px + env(safe-area-inset-bottom));align-items:center;gap:10px;box-shadow:0 -8px 24px rgba(15,23,42,.1)}
    .si-buybar .p{flex:1;min-width:0;line-height:1.2}
    .si-buybar .p b{font-size:18px;display:block}
    .si-buybar .p small{color:var(--s-muted);font-size:12px}
    .si-buybar .btn{height:44px}
    .si-has-bar .s-footer{padding-bottom:96px}
    .si-has-bar ~ .demo-fab{bottom:86px}
  }

  /* ================= CENTER SITE ================= */
  .si-tgrid{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
  .si-tcard{display:flex;flex-direction:column;background:#fff;color:#0F172A!important;border:1px solid #E5E7EF;border-radius:18px;overflow:hidden;text-decoration:none!important;transition:transform .18s,box-shadow .18s}
  .si-tcard:hover{transform:translateY(-4px);box-shadow:0 16px 36px rgba(15,23,42,.14)}
  .si-tc-band{height:104px;position:relative;background:linear-gradient(135deg,var(--tb),var(--tb2));overflow:hidden}
  .si-tc-mark{position:absolute;bottom:-26px;inset-inline-start:18px;width:64px;height:64px;border-radius:50%;background:#fff;color:var(--tb);display:grid;place-items:center;font-size:28px;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,.15);z-index:1}
  .si-tc-theme{position:absolute;top:10px;inset-inline-end:10px;display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;color:#fff;background:rgba(0,0,0,.22);padding:3px 9px;border-radius:999px}
  .si-tc-theme svg{width:13px;height:13px}
  .si-tc-body{padding:36px 18px 18px;display:flex;flex-direction:column;gap:4px;flex:1}
  .si-tc-name{font-size:17px}
  .si-tc-sub{color:#64748B;font-size:13.5px}
  .si-tc-plat{font-size:13px;font-weight:700;color:var(--tb);margin-top:4px}
  .si-tc-meta{display:flex;gap:12px;flex-wrap:wrap;font-size:12.5px;color:#64748B;margin-top:8px}
  .si-tc-meta span{display:inline-flex;align-items:center;gap:4px}
  .si-tc-meta svg{width:14px;height:14px}
  .si-tc-go{margin-top:14px;display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:13.5px;color:var(--tb)}
  .si-tc-go svg{width:16px;height:16px}
  .si-tcard[data-tp=formal]{border-radius:4px}
  .si-tcard[data-tp=formal] .si-tc-band{background:var(--tb);border-bottom:4px solid var(--tb2);background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 2px,transparent 2px 14px)}
  .si-tcard[data-tp=formal] .si-tc-mark{border-radius:2px;border:2px solid var(--tb);font-family:'Noto Kufi Arabic',serif}
  .si-tcard[data-tp=formal] .si-tc-theme{border-radius:2px}
  .si-tcard[data-tp=vivid]{border-radius:28px;border:0;box-shadow:0 8px 24px color-mix(in srgb,var(--tb) 20%,transparent)}
  .si-tcard[data-tp=vivid] .si-tc-band{background:radial-gradient(circle at 80% 120%,color-mix(in srgb,var(--tb2) 80%,#fff) 0 22%,transparent 23%),radial-gradient(circle at 18% -10%,rgba(255,255,255,.3) 0 26%,transparent 27%),linear-gradient(120deg,var(--tb),var(--tb2))}
  .si-tcard[data-tp=vivid] .si-tc-mark{border:5px solid color-mix(in srgb,var(--tb2) 35%,#fff)}
  .si-tcard[data-tp=vivid] .si-tc-go{background:var(--tb);color:#fff;padding:6px 14px;border-radius:999px;align-self:flex-start}
  .si-tcard[data-tp=dark]{background:#0B1020;color:#E8ECF7!important;border-color:#243052}
  .si-tcard[data-tp=dark] .si-tc-band{background:radial-gradient(circle at 75% 0,color-mix(in srgb,var(--tb) 70%,transparent),transparent 65%),#0B1020;border-bottom:1px solid #243052}
  .si-tcard[data-tp=dark] .si-tc-mark{background:#131A31;border:1px solid var(--tb);color:var(--tb);box-shadow:0 0 24px color-mix(in srgb,var(--tb) 45%,transparent)}
  .si-tcard[data-tp=dark] .si-tc-sub,.si-tcard[data-tp=dark] .si-tc-meta{color:#93A0BF}
  .si-tcard[data-tp=dark] .si-tc-plat,.si-tcard[data-tp=dark] .si-tc-go{color:color-mix(in srgb,var(--tb) 50%,#fff)}
  .si-subjects{display:flex;gap:12px;flex-wrap:wrap}
  .si-subj{display:flex;align-items:center;gap:12px;padding:14px 18px;min-width:200px;flex:1 1 200px}
  .si-subj .si{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;color:#fff;flex:none}
  .si-subj .si svg{width:20px;height:20px}
  .si-subj small{display:block;color:var(--s-muted)}
  .si-days{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
  .si-days button{height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--s-border);background:var(--s-surface);color:var(--s-text);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}
  .si-days button.on{background:var(--brand);border-color:var(--brand);color:#fff}
  .themed[data-theme=formal] .si-days button{border-radius:2px}
  .si-sched{overflow:hidden}
  .si-srow{display:grid;grid-template-columns:150px minmax(0,1.3fr) minmax(0,1.3fr) 110px 130px;gap:14px;align-items:center;padding:13px 18px;border-top:1px solid var(--s-border);font-size:14px}
  .si-srow.head{border-top:0;font-size:12.5px;font-weight:700;color:var(--s-muted);background:color-mix(in srgb,var(--s-text) 3%,transparent)}
  .si-srow .when b{display:block}
  .si-srow .when small{color:var(--s-muted)}
  .si-srow.today{background:color-mix(in srgb,var(--brand) 5%,transparent)}
  .si-tmini{display:flex;align-items:center;gap:9px;min-width:0}
  .si-tmini i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-weight:800;font-size:13px;flex:none}
  .si-tmini b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  @media (max-width:760px){
    .si-srow.head{display:none}
    .si-srow{grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;padding:14px 16px}
    .si-srow .when{grid-column:1/-1}
    .si-srow .act{grid-column:2;grid-row:2/span 3;align-self:center}
    .si-srow .room{color:var(--s-muted);font-size:13px}
  }
  .si-map{position:relative;min-height:260px;border-radius:var(--s-radius);overflow:hidden;background-color:#E9EEF2;background-image:linear-gradient(90deg,transparent 47%,#fff 47%,#fff 53%,transparent 53%),linear-gradient(0deg,transparent 46%,#fff 46%,#fff 54%,transparent 54%),linear-gradient(30deg,transparent 48%,#F7F3E8 48%,#F7F3E8 52%,transparent 52%),linear-gradient(90deg,rgba(0,0,0,.035) 1px,transparent 1px),linear-gradient(rgba(0,0,0,.035) 1px,transparent 1px);background-size:100% 100%,100% 100%,100% 100%,26px 26px,26px 26px;border:1px solid var(--s-border)}
  .themed[data-theme=dark] .si-map{background-color:#18203A;filter:saturate(.8)}
  .si-map .park{position:absolute;width:90px;height:60px;border-radius:12px;background:#CDE8C9;top:16%;inset-inline-start:12%}
  .si-map .pin{position:absolute;top:50%;left:50%;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center}
  .si-map .pin span{width:46px;height:46px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--brand);display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.25)}
  .si-map .pin span b{transform:rotate(45deg);color:#fff;font-size:16px}
  .si-map .lbl{position:absolute;bottom:12px;inset-inline-start:12px;background:#fff;color:#0F172A;padding:6px 10px;border-radius:8px;font-size:12.5px;font-weight:600;box-shadow:0 4px 12px rgba(0,0,0,.1)}
  .si-why{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
  .si-why .w{padding:18px}
  .si-why .w .wi{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--brand) 12%,transparent);color:var(--brand);margin-bottom:10px}
  .themed[data-theme=dark] .si-why .w .wi{color:color-mix(in srgb,var(--brand) 55%,#fff)}
  .si-why .w .wi svg{width:20px;height:20px}
  .si-why .w b{display:block;margin-bottom:4px}

  /* ================= MODALS (outside .themed → brand vars copied) ================= */
  .si-modal .btn-brand{background:var(--brand,#3B3FD8);color:#fff}
  .si-modal .btn-brand:hover{filter:brightness(.93)}
  .si-modal[data-sitheme=vivid] .btn{border-radius:999px}
  .si-modal[data-sitheme=formal] .btn,.si-modal[data-sitheme=formal] .modal{border-radius:4px}
  .si-modal .input:focus,.si-modal .select:focus{border-color:var(--brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--brand) 18%,transparent)}
  .si-spin{width:16px;height:16px;border-width:2px;border-color:rgba(255,255,255,.4);border-top-color:#fff}
  .si-note{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:var(--muted);background:var(--surface-2);border:1px solid var(--border);border-radius:10px;padding:10px 12px}
  .si-note svg{width:16px;height:16px;flex:none;margin-top:2px}
  .si-actions{display:flex;gap:8px;margin-top:16px}
  .si-actions .grow{flex:1}
  .si-ok{text-align:center;padding:8px 0}
  .si-ok .oi{width:72px;height:72px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;background:#DCFCE7;color:#15803D}
  .si-ok .oi svg{width:36px;height:36px}
  .si-ok h3{font-size:19px;margin-bottom:6px}
  .si-ok .kv{text-align:start;background:var(--surface-2);border:1px solid var(--border);border-radius:12px;padding:14px;margin:16px 0}
  .si-mnav{display:flex;flex-direction:column}
  .si-mnav a{display:flex;align-items:center;justify-content:space-between;padding:14px 6px;border-bottom:1px solid var(--border);font-weight:700;color:var(--text);text-decoration:none!important;font-size:16px}
  .si-mnav a.active{color:var(--brand)}
  .si-mnav svg{width:18px;height:18px;color:var(--muted)}
  .si-player .pl-track span{transition:width .4s}
  .si-player.si-playing .pl-track span{width:100%!important;transition:width 90s linear}
  .si-player.si-playing .pl-big{opacity:0;pointer-events:none}
  .si-player .pl-big{transition:opacity .2s}
  .si-player .pl-tag{position:absolute;top:12px;inset-inline-start:12px;z-index:3;background:var(--brand);color:#fff;font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px}
  `);

  // ---------------------------------------------------------------- constants & helpers
  const DAYS = { sat: ['السبت', 'Saturday'], sun: ['الأحد', 'Sunday'], mon: ['الإثنين', 'Monday'], tue: ['الثلاثاء', 'Tuesday'], wed: ['الأربعاء', 'Wednesday'], thu: ['الخميس', 'Thursday'], fri: ['الجمعة', 'Friday'] };
  const DAY_ORDER = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
  const JS_DOW = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const dayL = (d) => DAYS[d] ? tt(DAYS[d][0], DAYS[d][1]) : d;
  const PRESET = { formal: ['كلاسيكي', 'Formal'], modern: ['عصري', 'Modern'], vivid: ['مبهج', 'Vibrant'], dark: ['داكن', 'Dark'] };
  const presetL = (p) => PRESET[p] ? tt(PRESET[p][0], PRESET[p][1]) : p;
  const FONT = { cairo: "'Cairo',sans-serif", tajawal: "'Tajawal',sans-serif", plex: "'IBM Plex Sans Arabic',sans-serif" };
  const DEFAULT_SECTIONS = ['hero', 'courses', 'about', 'top', 'groups', 'reviews', 'faq', 'contact'];
  const SUBJ_ICON = { t1: 'sigma', t2: 'zap', t3: 'target', t4: 'globe' };
  // public "all-time" figures (marketing numbers on the public site; not derivable from records)
  const PUBLIC = { t1: { students: 1800, rating: null }, t2: { students: 950, rating: 4.8 }, t3: { students: 2400, rating: 4.9 }, t4: { students: 420, rating: 4.9 } };
  const CENTER_PUBLIC = { c1: { since: 2014, students: 3200 }, c2: { since: 2019, students: 1100 } };
  const NEUTRAL = { preset: 'modern', primary: '#475569', secondary: '#0E9F9A', font: 'plex' };
  const fwd = (n = 'arrow-left') => `<span class="flip-ltr si-ic">${UI.icon(n)}</span>`;

  const MONA_REVIEWS = [
    { name: B('ملك ع.', 'Malak A.'), stars: 5, text: B('أول مرة الكيمياء العضوية تبقى سهلة كده، التجارب في الحصة بتثبّت المعلومة.', 'Organic chemistry finally feels easy — the in-class experiments make it stick.'), grade: B('3 ث — 2026', 'G12 — 2026') },
    { name: B('آدم م.', 'Adam M.'), stars: 5, text: B('مس منى صبورة جدًا وبتعيد الجزء اللي مش واضح من غير ما نتكسف نسأل.', 'Ms. Mona is very patient and re-explains anything unclear — no one is shy to ask.'), grade: B('2 ث', 'G11') },
    { name: B('والدة فريدة', "Farida's mother"), stars: 5, text: B('بنتي بقت بتحب الكيمياء، والمتابعة مع السنتر ممتازة.', 'My daughter loves chemistry now, and the follow-up with the center is excellent.'), grade: B('3 ث', 'G12') },
  ];
  const teacherReviews = (t) => t.id === 't1' ? (App.state.reviews || []) : t.id === 't2' ? MONA_REVIEWS : [];
  const genericFaq = (t) => {
    const centers = (t.places || []).filter(p => p !== 'online').map(p => DB.center(p)).filter(Boolean);
    return [
      { q: B('إزاي أحجز مكان في المجموعة؟', 'How do I reserve a seat in a group?'), a: B('اضغط "احجز مكانك" واختار المجموعة، وهنكلمك على واتساب لتأكيد الحجز خلال 24 ساعة.', 'Tap "Reserve your seat", choose a group, and we will confirm on WhatsApp within 24 hours.') },
      centers.length
        ? { q: B('المجموعات بتبقى فين؟', 'Where are the groups held?'), a: B('في ' + centers.map(c => c.name.ar + ' (' + c.area.ar + ')').join(' و') + '.', 'At ' + centers.map(c => c.name.en + ' (' + c.area.en + ')').join(' and ') + '.') }
        : { q: B('هل فيه كورسات أونلاين؟', 'Are there online courses?'), a: B('الكورسات الأونلاين هتنزل قريب على المنصة. سيب رقمك وهنبلغك أول ما تنزل.', 'Online courses are coming soon. Leave your number and we will tell you when they launch.') },
      { q: B('الدفع إزاي؟', 'How do I pay?'), a: B('كاش في السنتر، أو بكود شحن، أو أونلاين بالكارت/فوري/InstaPay.', 'Cash at the center, a top-up code, or online by card, Fawry or InstaPay.') },
    ];
  };
  const CENTER_FAQ = [
    { q: B('إزاي أحجز مكان في مجموعة؟', 'How do I reserve a seat?'), a: B('اختار المجموعة من الجدول واضغط "احجز مكانك". الحجز مبدئي لحد ما الاستقبال يأكد معاك على واتساب.', 'Pick a group from the schedule and tap "Reserve your seat". It is provisional until reception confirms on WhatsApp.') },
    { q: B('هل الحصة الأولى تجريبية؟', 'Is the first class a trial?'), a: B('أغلب المدرسين بيسمحوا بحصة تجريبية. اسأل الاستقبال عند التأكيد.', 'Most teachers allow one trial class — ask reception when confirming.') },
    { q: B('الحضور بيتسجل إزاي؟', 'How is attendance recorded?'), a: B('بمسح QR كارنيه الطالب على الباب، وولي الأمر بتوصله رسالة واتساب بالحضور أو الغياب.', 'By scanning the student card QR at the door; parents get a WhatsApp message for attendance or absence.') },
    { q: B('الدفع إزاي؟', 'How do I pay?'), a: B('كاش في الاستقبال بإيصال، أو بكود شحن من السنتر، أو أونلاين على منصة المدرس.', "Cash at reception with a receipt, a top-up code from the center, or online on the teacher's platform.") },
  ];

  const pubCourses = (tid) => DB.courses(tid).filter(c => c.status === 'published' && !c.hidden);
  const inPersonGroups = (tid, place) => App.state.groups.filter(g => g.teacherId === tid && (place ? g.place === place : g.place !== 'online'));
  const activeLinks = (c) => (c.links || []).filter(l => l.status === 'active');
  const linkedTeachers = (c) => activeLinks(c).map(l => DB.teacher(l.teacherId)).filter(Boolean);
  const isLinked = (c, t) => activeLinks(c).some(l => l.teacherId === t.id);
  const taken = (g) => g.extStudents != null ? g.extStudents : DB.groupStudents(g.id).length;
  const seatsLeft = (g) => Math.max(0, (g.capacity || 0) - taken(g));
  const roomName = (g) => { const c = DB.center(g.place); const r = c && (c.rooms || []).find(x => x.id === g.roomId); return r ? L(r.name) : ''; };
  const firstName = (n) => String(L(n)).split(/\s+/)[0];
  const themeOf = (t) => Object.assign({}, NEUTRAL, t.theme || {});
  const sectionsOf = (t) => (t.theme && Array.isArray(t.theme.sections) ? t.theme.sections : DEFAULT_SECTIONS);
  const stars = (n) => `<span class="si-stars" aria-label="${n}/5">${[1, 2, 3, 4, 5].map(i => `<span class="${i <= n ? '' : 'off'}" style="display:inline-flex">${UI.icon('star')}</span>`).join('')}</span>`;
  const ratingOf = (t) => { const r = teacherReviews(t); if (r.length) return Math.round(r.reduce((a, x) => a + x.stars, 0) / r.length * 10) / 10; return (PUBLIC[t.id] || {}).rating || null; };
  const nextSlot = (g) => {
    const todayIdx = new Date(App.state.today + 'T00:00:00').getDay();
    let best = null;
    (g.slots || []).forEach(s => { const d = (JS_DOW.indexOf(s.day) - todayIdx + 7) % 7; if (!best || d < best.d || (d === best.d && s.time < best.s.time)) best = { d, s }; });
    if (!best) return '';
    const when = best.d === 0 ? tt('النهارده', 'Today') : best.d === 1 ? tt('بكرة', 'Tomorrow') : dayL(best.s.day);
    return `${when} ${App.time(best.s.time)}`;
  };
  const counts = (c) => {
    const ls = (c.modules || []).flatMap(m => m.lessons);
    const n = (ty) => ls.filter(l => l.type === ty).length;
    const mins = ls.reduce((a, l) => { if (!l.dur) return a; const [m, s] = l.dur.split(':').map(Number); return a + m + (s || 0) / 60; }, 0);
    return { all: ls.length, video: n('video'), pdf: n('pdf'), quiz: n('quiz'), live: n('live'), assignment: n('assignment'), free: ls.filter(l => l.free).length, mins };
  };
  const dur = (m) => m >= 60 ? tt(`${Math.floor(m / 60)} س ${Math.round(m % 60)} د`, `${Math.floor(m / 60)}h ${Math.round(m % 60)}m`) : tt(`${Math.round(m)} دقيقة`, `${Math.round(m)} min`);
  const priceHtml = (c) => {
    if (c.saleType === 'free' || !c.price) return tt('مجاني', 'Free');
    if (c.saleType === 'monthly') return `${App.money(c.price)}<small>${tt(' / شهر', ' / month')}</small>`;
    if (c.saleType === 'perLecture') return `<small>${tt('من ', 'from ')}</small>${App.money(c.lecturePrice || c.price)}<small>${tt(' / محاضرة', ' / lecture')}</small>`;
    return App.money(c.price);
  };
  const head = (kicker, title, sub) => `<div class="si-head">${kicker ? `<span class="si-kicker">${kicker}</span>` : ''}<h2 class="s-section-title">${title}</h2>${sub ? `<p class="muted si-sub">${sub}</p>` : ''}</div>`;
  const section = (key, inner, alt) => `<section class="s-section si-sec ${alt ? 'si-alt' : ''}" id="si-${key}"><div class="s-container">${inner}</div></section>`;
  const chevDown = `<span class="chev">${UI.icon('chevron-down')}</span>`;
  const crumbSep = `<span class="flip-ltr" style="display:inline-flex">${UI.icon('chevron-left')}</span>`;

  // ---------------------------------------------------------------- shared pieces
  /** generic themed hero. o: {eyebrow, title, tagline, who, ctas, trust, mark, capTitle, capSub, floats:[{icon,val,label}], crumb} */
  const hero = (o) => `<section class="s-hero si-hero" id="si-home">
      <div class="si-deco"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i></div>
      <div class="s-container si-hero-in">
        <div class="si-hero-copy">
          ${o.crumb || ''}
          <span class="si-eyebrow">${o.eyebrow}</span>
          <h1>${o.title}</h1>
          <p class="si-tagline">${o.tagline}</p>
          ${o.who ? `<div class="si-who">${o.who}</div>` : ''}
          <div class="si-cta">${o.ctas}</div>
          ${o.trust ? `<div class="si-trust">${o.trust}</div>` : ''}
        </div>
        <div class="si-art">
          <div class="si-portrait"><span class="si-pmark">${esc(o.mark)}</span><span class="si-pcap"><b>${o.capTitle}</b><small>${o.capSub}</small></span></div>
          <div class="si-floats">${(o.floats || []).map((f, i) => `<div class="si-float f${i + 1}"><span class="fi">${UI.icon(f.icon)}</span><span><b class="num">${f.val}</b><small>${f.label}</small></span></div>`).join('')}</div>
        </div>
      </div>
    </section>
    ${o.statbar ? `<div class="si-statbar"><div class="s-container">${o.statbar.map(s => `<div class="sb"><b class="num">${s.val}</b><small>${s.label}</small></div>`).join('')}</div></div>` : ''}`;

  const courseCard = (c, t) => {
    const k = counts(c);
    return `<a class="s-card si-ccard" href="#/site/${esc(t.slug)}/course/${esc(c.id)}">
      <div class="si-ccover">${UI.courseCover(c)}</div>
      <div class="si-cbody">
        <div class="row wrap" style="gap:6px"><span class="badge b-brand no-dot">${Lx(c.grade)}</span><span class="badge no-dot si-soft">${UI.saleTypeLabel(c.saleType)}</span>${k.free ? `<span class="badge b-success no-dot">${tt(`${k.free} درس مجاني`, `${k.free} free preview`)}</span>` : ''}</div>
        <h3>${Lx(c.title)}</h3>
        <p class="muted small">${Lx(c.desc)}</p>
        <div class="si-cmeta"><span>${UI.icon('play-circle')}${tt(`${k.all} درس`, `${k.all} lessons`)}</span>${k.mins ? `<span>${UI.icon('clock')}${dur(k.mins)}</span>` : ''}${k.quiz ? `<span>${UI.icon('clipboard')}${tt(`${k.quiz} امتحان`, `${k.quiz} quizzes`)}</span>` : ''}</div>
        <div class="si-cfoot"><span class="si-price num">${priceHtml(c)}</span><span class="btn btn-brand btn-sm">${tt('التفاصيل', 'Details')}${fwd()}</span></div>
      </div></a>`;
  };

  const coursesBlock = (t) => {
    const list = pubCourses(t.id);
    if (!list.length) return `<div class="s-card si-emptyc"><div class="ei">${UI.icon('play-circle')}</div><h3>${tt('الكورسات الأونلاين جاية قريب', 'Online courses are coming soon')}</h3><p class="muted">${tt(`${esc(L(t.short))} بيجهّز كورسات أونلاين على المنصة. سيب رقمك وهنبعتلك أول ما تنزل.`, `${esc(L(t.short))} is preparing online courses. Leave your number and we will message you when they launch.`)}</p><button class="btn btn-brand" data-action="si-notify" data-teacher="${t.id}">${UI.icon('bell')}${tt('بلّغني أول ما تنزل', 'Notify me')}</button></div>`;
    return `<div class="si-courses">${list.map(c => courseCard(c, t)).join('')}</div>`;
  };

  const groupCard = (g, scope) => {
    const t = DB.teacher(g.teacherId); const left = seatsLeft(g); const c = g.courseId ? DB.course(g.courseId) : null;
    const pc = DB.place(g.place); const room = roomName(g);
    const seatCls = left === 0 ? 'full' : left <= 10 ? 'low' : '';
    return `<div class="s-card si-gcard">
      <div class="si-gtop"><div class="row between" style="gap:8px"><span class="small muted"><span class="si-dot" style="background:${pc.color}"></span>${esc(L(pc.name))}</span><span class="si-next">${UI.icon('clock').replace('<svg', '<svg style="width:13px;height:13px"')}${nextSlot(g)}</span></div><b>${Lx(g.name)}</b>${c ? `<span class="small muted">${Lx(c.title)}</span>` : `<span class="small muted">${Lx(t.subject)} · ${Lx(t.short)}</span>`}</div>
      <div class="si-gbody">
        ${g.slots.map(s => `<div class="r">${UI.icon('calendar')}<span><b>${dayL(s.day)}</b> · ${App.time(s.time)} <span class="muted small">(${tt(`${s.dur} دقيقة`, `${s.dur} min`)})</span></span></div>`).join('')}
        ${room ? `<div class="r">${UI.icon('door')}<span>${esc(room)}</span></div>` : ''}
        ${g.place !== 'online' && DB.center(g.place) ? `<div class="r">${UI.icon('pin')}<span class="muted">${Lx(DB.center(g.place).address)}</span></div>` : ''}
      </div>
      <div class="si-gfoot"><span class="si-seats ${seatCls}">${left === 0 ? tt('المجموعة كاملة', 'Group is full') : tt(`باقي ${left} مكان`, `${left} seats left`)}</span>
        ${left === 0 ? `<button class="btn btn-outline btn-sm" data-action="si-waitlist" data-group="${g.id}">${tt('قائمة الانتظار', 'Join waitlist')}</button>` : `<button class="btn btn-brand btn-sm" data-action="si-book" data-scope="${scope}" data-group="${g.id}">${UI.icon('ticket')}${tt('احجز مكانك', 'Reserve seat')}</button>`}</div>
    </div>`;
  };

  const reviewsBlock = (list) => `<div class="si-reviews">${list.map(r => `<div class="s-card si-review">${stars(r.stars)}<p>${Lx(r.text)}</p><div class="si-rwho">${UI.avatar(r.name, 'var(--brand)', 'sm')}<span><b>${Lx(r.name)}</b><small>${Lx(r.grade)}</small></span></div></div>`).join('')}</div>`;
  const faqBlock = (list) => `<div class="si-faq">${list.map((f, i) => `<details class="si-acc" ${i === 0 ? 'open' : ''}><summary>${UI.icon('help').replace('<svg', '<svg style="width:18px;height:18px;color:var(--brand);flex:none"')}<span>${Lx(f.q)}</span>${chevDown}</summary><div class="acc-body">${Lx(f.a)}</div></details>`).join('')}</div>`;

  const bandCta = (title, text, btns) => `<section class="s-section" style="padding-top:8px"><div class="s-container"><div class="si-band"><div><h2>${title}</h2><p>${text}</p></div><div class="row wrap" style="gap:10px">${btns}</div></div></div></section>`;

  const notFound = ({ icon = 'map', title, text, actions = '', sugg = '' }) => `<div class="si-state"><div class="box"><div class="ic">${UI.icon(icon)}</div><h1>${title}</h1><p class="muted">${text}</p><div class="row wrap" style="gap:10px;justify-content:center">${actions}</div>${sugg}</div></div>`;

  const neutralSite = () => ({ theme: NEUTRAL, name: L(App.state.platform.name), sub: tt('منصات المدرسين', 'Teacher platforms'), initials: 'ف', home: '#/', links: [], active: '', cta: { href: '#/', label: tt('اعرف عن فَصْل', 'About Fasl') } });
  const suggestions = () => `<div class="sugg">${App.state.teachers.map(t => `<a class="si-chipl" href="#/site/${esc(t.slug)}"><i style="background:${themeOf(t).primary}">${esc(t.initials)}</i>${Lx(t.platform)}</a>`).join('')}${App.state.centers.map(c => `<a class="si-chipl" href="#/center/${esc(c.slug)}"><i style="background:${c.color}">${esc(c.initials)}</i>${Lx(c.name)}</a>`).join('')}</div>`;

  // ---------------------------------------------------------------- teacher sections
  function teacherHero(t, opts = {}) {
    const pub = PUBLIC[t.id] || { students: 0 }; const rating = ratingOf(t); const nCourses = pubCourses(t.id).length;
    const centers = (t.places || []).filter(p => p !== 'online');
    const hasCourses = sectionsOf(t).includes('courses');
    const ctas = opts.center
      ? `<button class="btn si-btn-hero" data-action="si-book" data-scope="tc:${opts.center.id}:${t.id}">${UI.icon('ticket')}${tt('احجز مكانك', 'Reserve your seat')}</button><button class="btn si-btn-ghost" data-action="si-scroll" data-to="si-groups">${tt('شوف المواعيد', 'See the schedule')}</button>`
      : `<a class="btn si-btn-hero" href="#/s/register">${tt('اشترك الآن', 'Subscribe now')}${fwd()}</a>${hasCourses ? `<button class="btn si-btn-ghost" data-action="si-scroll" data-to="si-courses">${UI.icon('play-circle')}${tt('شوف الكورسات', 'Browse courses')}</button>` : ''}`;
    const trust = [
      (t.places || []).includes('online') ? `<span>${UI.icon('laptop')}${tt('أونلاين', 'Online')}</span>` : '',
      ...centers.map(p => `<span>${UI.icon('building')}${esc(DB.placeName(p))}</span>`),
      `<span>${UI.icon('shield-check')}${tt('فيديوهات محمية', 'Protected videos')}</span>`,
    ].join('');
    const floats = [
      { icon: 'graduation', val: `${t.years}+`, label: tt('سنة خبرة', 'years teaching') },
      { icon: 'users', val: `${App.num(pub.students)}+`, label: tt('طالب درس معانا', 'students taught') },
      rating ? { icon: 'star', val: String(rating), label: tt('تقييم الطلاب', 'student rating') } : { icon: 'book', val: String(nCourses), label: tt('كورس', 'courses') },
    ];
    const statbar = [
      { val: `${t.years}+`, label: tt('سنة خبرة', 'Years of experience') },
      { val: `${App.num(pub.students)}+`, label: tt('طالب', 'Students taught') },
      { val: nCourses ? String(nCourses) : tt('قريبًا', 'Soon'), label: tt('كورس أونلاين', 'Online courses') },
      { val: String(centers.length), label: tt('سنتر', 'Centers') },
    ];
    return hero({
      crumb: opts.crumb,
      eyebrow: `${UI.icon(SUBJ_ICON[t.id] || 'book')}${Lx(t.subject)} · ${opts.center ? tt('داخل ', 'at ') + Lx(opts.center.name) : Lx(t.short)}`,
      title: Lx(t.platform),
      tagline: Lx(t.tagline),
      who: `${UI.icon('user').replace('<svg', '<svg style="width:17px;height:17px"')}${Lx(t.name)} — ${tt('مدرس ', 'Teacher of ')}${Lx(t.subject)}`,
      ctas, trust,
      mark: t.initials, capTitle: Lx(t.name), capSub: Lx(t.subject),
      floats, statbar,
    });
  }

  function aboutBlock(t, onlyCenter) {
    const places = (t.places || []).filter(p => !onlyCenter || p === onlyCenter.id);
    const pub = PUBLIC[t.id] || { students: 0 };
    const placeLi = (p) => {
      if (p === 'online') return `<li><span class="si-pi" style="background:${DB.place('online').color}">${UI.icon('laptop')}</span><div><b>${tt('أونلاين على المنصة', 'Online on the platform')}</b><div class="small muted">${tt('فيديوهات وامتحانات ولايف من أي مكان', 'Videos, quizzes and live sessions from anywhere')}</div></div></li>`;
      const c = DB.center(p); if (!c) return '';
      return `<li><span class="si-pi" style="background:${c.color}">${UI.icon('building')}</span><div class="grow"><b>${Lx(c.name)}</b> <span class="small muted">· ${Lx(c.area)}</span><div class="small muted">${Lx(c.address)}</div></div><a class="btn btn-outline btn-sm" href="#/center/${esc(c.slug)}/${esc(t.slug)}">${tt('صفحتي هناك', 'My page there')}</a></li>`;
    };
    return `<div class="si-about">
      <div><p class="si-bio">${Lx(t.bio)}</p>
        <div class="si-facts"><div class="si-fact"><b class="num">${t.years}+</b><small>${tt('سنة خبرة', 'years')}</small></div><div class="si-fact"><b class="num">${App.num(pub.students)}+</b><small>${tt('طالب', 'students')}</small></div><div class="si-fact"><b>${Lx(t.subject)}</b><small>${tt('المادة', 'subject')}</small></div></div>
      </div>
      <div class="s-card"><div class="card-pad" style="padding:16px 18px 6px"><b>${tt('بدرّس فين؟', 'Where I teach')}</b></div><ul class="si-places">${places.length ? places.map(placeLi).join('') : `<li class="muted">${tt('المواعيد والأماكن هتتعلن قريب.', 'Places and times will be announced soon.')}</li>`}</ul></div>
    </div>`;
  }

  function topBlock(t) {
    const exams = App.state.exams.filter(e => { const c = DB.course(e.courseId); return c && c.teacherId === t.id && e.status === 'closed' && e.mode === 'online'; });
    const ex = exams.find(e => e.id === 'e1') || exams[0];
    if (!ex) return `<div class="s-card si-emptyc"><div class="ei">${UI.icon('trophy')}</div><h3>${tt('لوحة الشرف قريب', 'Honor board coming soon')}</h3><p class="muted">${tt('أوائل الطلاب هيظهروا هنا بعد أول امتحان.', 'Top students will appear here after the first exam.')}</p></div>`;
    const rows = DB.examResults(ex.id).filter(r => r.status === 'graded').slice(0, 6);
    return `<div class="si-top">${rows.map((r, i) => { const s = DB.student(r.studentId); if (!s) return ''; return `<div class="s-card si-tops"><span class="si-medal ${i < 3 ? 'm' + (i + 1) : ''}">${i + 1}</span><span class="avatar" style="background:${s.color}">${esc(firstName(s.name)[0])}</span><b>${esc(firstName(s.name))}</b><small class="muted">${Lx(s.grade)}</small><div class="si-score num">${Math.round(r.score / r.total * 100)}%</div></div>`; }).join('')}</div>
      <p class="small muted mt-12">${UI.icon('info').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('من نتايج ', 'From ')}${Lx(ex.title)} · ${App.date(ex.closes)} — ${tt('بنعرض الاسم الأول بس حفاظًا على خصوصية الطلاب.', 'first names only, to protect student privacy.')}</p>`;
  }

  function contactBlock(t) {
    const so = t.social || {};
    const wa = so.whatsapp || t.phone;
    const socials = [
      so.facebook ? `<button data-action="si-ext" data-label="Facebook"><span class="ci">${UI.icon('globe')}</span><span><b>Facebook</b><small class="ltr">${esc(so.facebook)}</small></span></button>` : '',
      so.youtube ? `<button data-action="si-ext" data-label="YouTube"><span class="ci">${UI.icon('play-circle')}</span><span><b>YouTube</b><small class="ltr">${esc(so.youtube)}</small></span></button>` : '',
    ].join('');
    return `<div class="si-contact">
      <div class="s-card card-pad">
        <div class="si-wa"><span class="wi">${UI.icon('whatsapp')}</span><div class="grow"><b>${tt('كلمنا واتساب', 'Message us on WhatsApp')}</b><div class="small">${tt('بنرد عادة خلال ساعة (من 10 ص لـ 10 م)', 'We usually reply within an hour (10 AM–10 PM)')}</div></div></div>
        <button class="btn btn-wa btn-block btn-lg" data-action="si-wa" data-phone="${esc(wa)}">${UI.icon('whatsapp')}${tt('ابدأ محادثة', 'Start a chat')}</button>
        <div class="si-clist mt-12">
          <a href="tel:${esc(t.phone)}"><span class="ci">${UI.icon('phone')}</span><span><b>${tt('اتصل بينا', 'Call us')}</b><small class="ltr">${esc(t.phone)}</small></span></a>
          <a href="mailto:${esc(t.email)}"><span class="ci">${UI.icon('mail')}</span><span><b>${tt('البريد الإلكتروني', 'Email')}</b><small class="ltr">${esc(t.email)}</small></span></a>
        </div>
      </div>
      <div class="s-card card-pad">
        <b>${tt('تابعنا', 'Follow us')}</b>
        <div class="si-clist mt-8">${socials || `<span class="muted small" style="padding:10px 0">${tt('حسابات التواصل هتتضاف قريب.', 'Social accounts coming soon.')}</span>`}
          <a href="#/s/login"><span class="ci">${UI.icon('user')}</span><span><b>${tt('دخول الطلاب', 'Student login')}</b><small>${tt('كمّل كورساتك وامتحاناتك', 'Continue your courses and exams')}</small></span></a>
          <a href="#/s/register"><span class="ci">${UI.icon('user-plus')}</span><span><b>${tt('حساب جديد', 'New account')}</b><small>${tt('سجّل في دقيقة برقم موبايلك', 'Sign up in a minute with your phone')}</small></span></a>
        </div>
      </div>
    </div>`;
  }

  const teacherLinks = (base, keys) => {
    const all = { home: tt('الرئيسية', 'Home'), courses: tt('الكورسات', 'Courses'), about: tt('عن المدرس', 'About'), groups: tt('المجموعات', 'Groups'), contact: tt('تواصل', 'Contact') };
    return ['home', ...['courses', 'about', 'groups', 'contact'].filter(k => keys.includes(k))].map(k => ({ key: k, href: `${base}?sec=${k}`, label: all[k] }));
  };

  // ---------------------------------------------------------------- after(): header wiring
  function wire(root, ctx) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.s-header a[href*="sec="]').forEach(a => {
      const m = a.getAttribute('href').match(/[?&]sec=([\w-]+)/);
      if (m) { a.dataset.action = 'si-scroll'; a.dataset.to = 'si-' + m[1]; }
    });
    const row = root.querySelector('.s-header .inner > .row');
    if (row && !row.querySelector('.si-menu-btn')) row.insertAdjacentHTML('beforeend', `<button class="icon-btn si-menu-btn" data-action="si-menu" aria-label="menu">${UI.icon('menu')}</button>`);
    const sec = ctx && ctx.query && ctx.query.sec;
    if (sec) {
      if (App._siSec !== location.hash) {
        App._siSec = location.hash;
        const el = document.getElementById('si-' + sec);
        if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 40);
      }
    } else App._siSec = null;
  }

  // ================================================================ ROUTE: /site/:slug
  App.route('/site/:slug', (ctx) => {
    const t = DB.teacherBySlug(ctx.params.slug);
    if (!t) return {
      title: tt('المنصة مش موجودة', 'Platform not found'), site: neutralSite(),
      html: notFound({ icon: 'globe', title: tt('المنصة دي مش موجودة', 'This platform does not exist'), text: tt(`مفيش مدرس على فَصْل بالعنوان "${esc(ctx.params.slug)}". اتأكد من الرابط، أو جرّب واحد من المنصات دي:`, `No teacher on Fasl uses the address "${esc(ctx.params.slug)}". Check the link, or try one of these:`), actions: `<a class="btn btn-brand" href="#/">${tt('الصفحة الرئيسية لفَصْل', 'Fasl home page')}</a><a class="btn btn-outline" href="#/demo">${tt('مركز العرض', 'Demo hub')}</a>`, sugg: suggestions() }),
      after: wire,
    };
    const th = themeOf(t); const keys = sectionsOf(t); const base = `#/site/${t.slug}`;
    const groups = inPersonGroups(t.id);
    const reviews = teacherReviews(t);
    const faq = t.id === 't1' ? (App.state.faq || []) : genericFaq(t);
    let alt = false;
    const B_ = {
      hero: () => teacherHero(t),
      courses: () => section('courses', head(tt('اتعلم أونلاين', 'Learn online'), tt('الكورسات', 'Courses'), tt('اختار الكورس المناسب، واتفرج على الدروس المجانية قبل ما تشترك.', 'Pick a course and watch the free lessons before you subscribe.')) + coursesBlock(t), alt = !alt),
      about: () => section('about', head(tt('اتعرف عليّا', 'Meet your teacher'), tt('عن المدرس', 'About the teacher')) + aboutBlock(t), alt = !alt),
      top: () => section('top', head(tt('لوحة الشرف', 'Honor board'), tt('أوائل الطلاب', 'Top students'), tt('أعلى درجات في آخر امتحان — برافو عليهم!', 'Highest scores in the latest exam — well done!')) + topBlock(t), alt = !alt),
      groups: () => section('groups', head(tt('حضوري في السنتر', 'In-center'), tt('المجموعات', 'Groups'), tt('احجز مكانك في مجموعة قريبة منك. الحجز مبدئي لحد ما نأكد معاك على واتساب.', 'Reserve a seat near you. Bookings are provisional until we confirm on WhatsApp.')) + (groups.length ? `<div class="si-groups">${groups.map(g => groupCard(g, 'teacher:' + t.id)).join('')}</div>` : `<div class="s-card si-emptyc"><div class="ei">${UI.icon('calendar')}</div><h3>${tt('مفيش مجموعات حضوري حاليًا', 'No in-center groups right now')}</h3><p class="muted">${tt('تابع الصفحة، المواعيد الجديدة بتتعلن هنا.', 'Check back — new schedules are announced here.')}</p></div>`), alt = !alt),
      reviews: () => reviews.length ? section('reviews', head(tt('آراء حقيقية', 'Real feedback'), tt('قالوا عننا', 'What students say')) + reviewsBlock(reviews), alt = !alt) : '',
      faq: () => section('faq', head(tt('عندك سؤال؟', 'Questions?'), tt('أسئلة شائعة', 'FAQ')) + faqBlock(faq), alt = !alt),
      contact: () => section('contact', head(tt('إحنا معاك', 'We are here'), tt('تواصل معانا', 'Contact us')) + contactBlock(t), alt = !alt),
    };
    const body = keys.filter(k => B_[k]).map(k => B_[k]()).join('');
    const band = bandCta(tt('جاهز تبدأ؟', 'Ready to start?'), tt(`سجّل حسابك على ${esc(L(t.platform))} وابدأ أول درس مجاني النهارده.`, `Create your account on ${esc(L(t.platform))} and watch your first free lesson today.`), `<a class="btn si-btn-hero" href="#/s/register">${tt('اشترك الآن', 'Subscribe now')}</a><a class="btn si-btn-ghost" href="#/s/login">${tt('عندي حساب', 'I have an account')}</a>`);
    return {
      title: L(t.platform),
      site: { theme: th, name: L(t.platform), sub: L(t.name), initials: t.initials, home: `${base}?sec=home`, links: teacherLinks(base, keys), active: ctx.query.sec || 'home', cta: { href: '#/s/login', label: tt('دخول الطلاب', 'Student login') } },
      html: body + band,
      after: wire,
    };
  }, { layout: 'site' });

  // ================================================================ ROUTE: /site/:slug/course/:id
  App.route('/site/:slug/course/:id', (ctx) => {
    const t = DB.teacherBySlug(ctx.params.slug);
    if (!t) return { title: tt('المنصة مش موجودة', 'Platform not found'), site: neutralSite(), html: notFound({ icon: 'globe', title: tt('المنصة دي مش موجودة', 'This platform does not exist'), text: tt('اتأكد من الرابط وجرب تاني.', 'Check the link and try again.'), actions: `<a class="btn btn-brand" href="#/">${tt('الصفحة الرئيسية لفَصْل', 'Fasl home page')}</a>`, sugg: suggestions() }), after: wire };
    const th = themeOf(t); const base = `#/site/${t.slug}`; const keys = sectionsOf(t);
    const site = { theme: th, name: L(t.platform), sub: L(t.name), initials: t.initials, home: `${base}?sec=home`, links: teacherLinks(base, keys), active: 'courses', cta: { href: '#/s/login', label: tt('دخول الطلاب', 'Student login') } };
    const c = DB.course(ctx.params.id);
    if (!c || c.teacherId !== t.id || c.status !== 'published' || c.hidden) {
      return { title: tt('الكورس غير متاح', 'Course unavailable'), site, after: wire,
        html: notFound({ icon: 'lock', title: tt('الكورس ده مش متاح دلوقتي', 'This course is not available'), text: tt('ممكن يكون لسه بيتجهز، أو اتشال من الموقع. شوف باقي الكورسات المتاحة.', 'It may still be in preparation or was removed from the site. Browse the available courses instead.'), actions: `<a class="btn btn-brand" href="${base}?sec=courses">${tt('كل الكورسات', 'All courses')}</a><a class="btn btn-outline" href="${base}">${tt('الرئيسية', 'Home')}</a>` }) };
    }
    const k = counts(c);
    const groups = App.state.groups.filter(g => g.courseId === c.id && g.place !== 'online');
    const lessons = c.modules.flatMap(m => m.lessons);
    const reviews = teacherReviews(t);
    const checkout = `#/s/checkout/${c.id}`;
    const until = c.availability && c.availability.end ? App.date(c.availability.end) : '';

    // purchase options
    let opts = '';
    if (c.saleType === 'perLecture') {
      const nPaid = lessons.filter(l => l.price).length; const full = nPaid * (c.lecturePrice || 0); const save = full - c.price;
      opts = `<div class="si-opt best"><span><b>${tt('المراجعة كاملة', 'Full pack')}</b><div class="small muted">${tt(`${nPaid} محاضرات + الامتحان`, `${nPaid} lectures + exam`)}</div></span><span class="col" style="align-items:flex-end;gap:2px"><b class="num">${App.money(c.price)}</b>${save > 0 ? `<span class="si-save">${tt('وفّر ', 'Save ')}${App.money(save)}</span>` : ''}</span></div>
        <div class="si-opt"><span><b>${tt('محاضرة واحدة', 'Single lecture')}</b><div class="small muted">${tt('اختار المحاضرة من الصفحة الجاية', 'Choose the lecture at checkout')}</div></span><b class="num">${App.money(c.lecturePrice)}</b></div>`;
    }
    const bigPrice = c.saleType === 'perLecture' ? `${App.money(c.price)}<small> ${tt('للمراجعة كاملة', 'full pack')}</small>` : c.saleType === 'monthly' ? `${App.money(c.price)}<small>${tt(' / شهر', ' / month')}</small>` : priceHtml(c);
    const buy = `<aside class="s-card si-buy">
      <div class="bh"><span class="badge b-brand no-dot">${UI.saleTypeLabel(c.saleType)}</span><div class="big num mt-8">${bigPrice}</div>${c.saleType === 'monthly' ? `<div class="small muted mt-4">${tt('بتجدد كل شهر وتقدر توقف في أي وقت', 'Renews monthly — cancel anytime')}</div>` : ''}</div>
      <div class="bb">${opts}
        <a class="btn btn-brand btn-block" href="${checkout}">${UI.icon('card')}${tt('اشترك الآن', 'Subscribe now')}</a>
        <a class="btn btn-brand-soft btn-block" href="${checkout}?method=code">${UI.icon('ticket')}${tt('عندي كود', 'I have a code')}</a>
        <div class="si-pays"><span>${tt('كارت', 'Card')}</span><span>${tt('فوري', 'Fawry')}</span><span>InstaPay</span><span>${tt('فودافون كاش', 'Vodafone Cash')}</span><span>${tt('كود السنتر', 'Center code')}</span></div>
      </div>
      <ul class="si-checks">
        <li>${UI.icon('check-circle')}${tt(`${k.all} درس`, `${k.all} lessons`)}${k.mins ? ' · ' + dur(k.mins) : ''}</li>
        ${until ? `<li>${UI.icon('check-circle')}${tt('متاح لحد ', 'Access until ')}${until}</li>` : ''}
        <li>${UI.icon('check-circle')}${tt('تتفرج من جهازين (موبايل + لابتوب)', 'Watch on 2 devices (phone + laptop)')}</li>
        <li>${UI.icon('check-circle')}${tt('امتحانات بتصحيح فوري وترتيبك', 'Auto-graded quizzes with your rank')}</li>
      </ul>
    </aside>`;

    const incl = [['video', k.video, tt('فيديو', 'Videos')], ['pdf', k.pdf, tt('ملزمة PDF', 'PDF booklets')], ['quiz', k.quiz, tt('امتحان', 'Quizzes')], ['live', k.live, tt('حصة لايف', 'Live sessions')], ['assignment', k.assignment, tt('واجب', 'Assignments')]].filter(x => x[1]);
    const lessonRow = (l) => {
      const meta = [UI.lessonTypeLabel(l.type), l.dur ? `<span class="num">${l.dur}</span>` : '', l.size ? `<span class="num">${l.size}</span>` : '', l.date ? App.datetime(l.date) : ''].filter(Boolean).join(' · ');
      const right = l.free ? `<span class="lk">${UI.icon('play-circle')}<span class="badge b-success no-dot">${tt('مجاني', 'Free')}</span></span>` : `<span class="lk">${c.saleType === 'perLecture' && l.price ? `<span class="num">${App.money(l.price)}</span>` : ''}${UI.icon('lock')}</span>`;
      return `<button class="si-lesson ${l.free ? 'is-free' : ''}" data-action="${l.free ? 'si-preview' : 'si-locked'}" data-course="${c.id}" data-lesson="${l.id}">${UI.lessonIcon(l.type)}<span class="lt"><b>${Lx(l.title)}</b><small>${meta}</small></span>${right}</button>`;
    };
    const curriculum = c.modules.map((m, i) => `<details class="si-acc" ${i === 0 ? 'open' : ''}><summary>${UI.icon('layers').replace('<svg', '<svg style="width:18px;height:18px;color:var(--brand);flex:none"')}<span>${Lx(m.title)} <span class="acc-meta">· ${tt(`${m.lessons.length} عنصر`, `${m.lessons.length} items`)}</span></span>${chevDown}</summary><div>${m.lessons.map(lessonRow).join('')}</div></details>`).join('');
    const faq = [
      ...(t.id === 't1' ? (App.state.faq || []).slice(0, 2) : genericFaq(t).slice(0, 2)),
      { q: B('الكورس متاح لحد إمتى؟', 'How long do I have access?'), a: B(`متاح من ${c.availability ? App.date(c.availability.start) : ''} لحد ${until}.`, `From ${c.availability ? App.date(c.availability.start) : ''} to ${until}.`) },
      { q: B('ينفع أدفع بكود من السنتر؟', 'Can I pay with a center code?'), a: B('أيوه، اختار "عندي كود" واكتب الكود اللي معاك، والكورس هيتفتح فورًا.', 'Yes — choose "I have a code", enter it, and the course unlocks instantly.') },
    ];
    const html = `<section class="si-chero">
        <div class="si-deco"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>
        <div class="s-container si-chero-in">
          <div>
            <div class="si-crumb"><a href="${base}">${Lx(t.platform)}</a>${crumbSep}<a href="${base}?sec=courses">${tt('الكورسات', 'Courses')}</a>${crumbSep}<span>${Lx(c.title)}</span></div>
            <div class="si-cbadges"><span>${UI.icon('graduation')}${Lx(c.grade)}</span><span>${UI.icon('ticket')}${UI.saleTypeLabel(c.saleType)}</span>${k.free ? `<span>${UI.icon('play-circle')}${tt(`${k.free} درس مجاني`, `${k.free} free preview`)}</span>` : ''}</div>
            <h1>${Lx(c.title)}</h1>
            <p class="lead">${Lx(c.desc)}</p>
            <div class="si-cmetah"><span>${UI.icon('play-circle')}${tt(`${k.all} درس`, `${k.all} lessons`)}</span>${k.mins ? `<span>${UI.icon('clock')}${dur(k.mins)}</span>` : ''}<span>${UI.icon('user')}${Lx(t.short)}</span>${until ? `<span>${UI.icon('calendar')}${tt('متاح لحد ', 'Until ')}${until}</span>` : ''}</div>
          </div>
          <div class="si-ccov">${UI.courseCover(c)}</div>
        </div>
      </section>
      <div class="s-container si-cgrid">
        <div>
          <div class="si-cblock" id="si-c-incl"><h2>${tt('الكورس فيه إيه؟', 'What is included')}</h2><div class="si-incl">${incl.map(x => `<div class="s-card it">${UI.lessonIcon(x[0])}<b class="num">${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div></div>
          <div class="si-cblock" id="si-c-curr"><h2>${tt('محتوى الكورس', 'Curriculum')}</h2>${curriculum}<p class="small muted">${UI.icon('info').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('الدروس المعلّمة "مجاني" تقدر تتفرج عليها من غير اشتراك.', 'Lessons marked "Free" can be watched without subscribing.')}</p></div>
          ${groups.length ? `<div class="si-cblock" id="si-c-groups"><h2>${tt('تحب تحضر في السنتر؟', 'Prefer to attend in person?')}</h2><div class="si-groups">${groups.map(g => groupCard(g, 'teacher:' + t.id)).join('')}</div></div>` : ''}
          <div class="si-cblock"><h2>${tt('المدرس', 'Your teacher')}</h2><div class="s-card si-tcardm"><span class="s-mark">${esc(t.initials)}</span><div class="grow" style="min-width:200px"><b style="font-size:17px">${Lx(t.name)}</b><div class="small muted">${Lx(t.subject)} · ${tt(`${t.years} سنة خبرة`, `${t.years} years of experience`)}</div><p class="small mb-0 mt-8">${Lx(t.bio)}</p></div><a class="btn btn-outline btn-sm" href="${base}?sec=about">${tt('اعرف أكتر', 'Learn more')}</a></div></div>
          ${reviews.length ? `<div class="si-cblock"><h2>${tt('آراء الطلاب', 'Student reviews')}</h2>${reviewsBlock(reviews.slice(0, 3))}</div>` : ''}
          <div class="si-cblock"><h2>${tt('أسئلة شائعة', 'FAQ')}</h2>${faqBlock(faq)}</div>
        </div>
        ${buy}
      </div>
      <div class="si-buybar"><div class="p"><b class="num">${c.saleType === 'perLecture' ? App.money(c.price) : priceHtml(c).replace(/<small>.*?<\/small>/g, '')}</b><small>${c.saleType === 'perLecture' ? tt(`أو ${App.money(c.lecturePrice)} للمحاضرة`, `or ${App.money(c.lecturePrice)} per lecture`) : UI.saleTypeLabel(c.saleType)}</small></div><a class="btn btn-brand-soft" href="${checkout}?method=code" aria-label="code">${UI.icon('ticket')}</a><a class="btn btn-brand" href="${checkout}">${tt('اشترك الآن', 'Subscribe now')}</a></div>`;
    return {
      title: L(c.title) + ' · ' + L(t.platform), site, html,
      after: (root, cx) => { wire(root, cx); const th2 = root.querySelector && root.querySelector('.themed'); if (th2) th2.classList.add('si-has-bar'); },
    };
  }, { layout: 'site' });

  // ================================================================ ROUTE: /center/:slug
  const centerNotFound = (slug) => ({
    title: tt('السنتر مش موجود', 'Center not found'), site: neutralSite(), after: wire,
    html: notFound({ icon: 'building', title: tt('السنتر ده مش موجود', 'This center does not exist'), text: tt(`مفيش سنتر على فَصْل بالعنوان "${esc(slug)}".`, `No center on Fasl uses the address "${esc(slug)}".`), actions: `<a class="btn btn-brand" href="#/">${tt('الصفحة الرئيسية لفَصْل', 'Fasl home page')}</a>`, sugg: suggestions() }),
  });

  App.route('/center/:slug', (ctx) => {
    const c = DB.centerBySlug(ctx.params.slug);
    if (!c) return centerNotFound(ctx.params.slug);
    const base = `#/center/${c.slug}`;
    const teachers = linkedTeachers(c);
    const groups = App.state.groups.filter(g => g.place === c.id && teachers.some(t => t.id === g.teacherId));
    const pub = CENTER_PUBLIC[c.id] || { since: 2020, students: 500 };
    const rows = [];
    groups.forEach(g => g.slots.forEach(s => rows.push({ g, s })));
    rows.sort((a, b) => DAY_ORDER.indexOf(a.s.day) - DAY_ORDER.indexOf(b.s.day) || a.s.time.localeCompare(b.s.time));
    const todayDay = JS_DOW[new Date(App.state.today + 'T00:00:00').getDay()];
    const days = DAY_ORDER.filter(d => rows.some(r => r.s.day === d));
    const scope = 'center:' + c.id;

    const tcard = (t) => {
      const th = themeOf(t); const gs = inPersonGroups(t.id, c.id);
      return `<a class="si-tcard" data-tp="${esc(th.preset)}" href="${base}/${esc(t.slug)}" style="--tb:${th.primary};--tb2:${th.secondary};font-family:${FONT[th.font] || FONT.plex}">
        <div class="si-tc-band"><span class="si-tc-theme">${UI.icon('palette')}${presetL(th.preset)}</span><span class="si-tc-mark">${esc(t.initials)}</span></div>
        <div class="si-tc-body"><b class="si-tc-name">${Lx(t.name)}</b><span class="si-tc-sub">${Lx(t.subject)} · ${tt(`${t.years} سنة خبرة`, `${t.years} yrs experience`)}</span><span class="si-tc-plat">${Lx(t.platform)}</span>
          <div class="si-tc-meta"><span>${UI.icon('calendar')}${tt(`${gs.length} مجموعة`, `${gs.length} group${gs.length === 1 ? '' : 's'}`)}</span>${gs[0] ? `<span>${UI.icon('clock')}${nextSlot(gs[0])}</span>` : ''}</div>
          <span class="si-tc-go">${tt('صفحة المدرس', 'Teacher page')}${fwd()}</span></div></a>`;
    };
    const subjects = teachers.map(t => `<div class="s-card si-subj"><span class="si" style="background:${themeOf(t).primary}">${UI.icon(SUBJ_ICON[t.id] || 'book')}</span><span><b>${Lx(t.subject)}</b><small>${Lx(t.short)} · ${tt(`${inPersonGroups(t.id, c.id).length} مجموعة`, `${inPersonGroups(t.id, c.id).length} groups`)}</small></span></div>`).join('');
    const sched = rows.length ? `<div class="si-days">${['all', ...days].map(d => `<button class="${d === 'all' ? 'on' : ''}" data-action="si-day" data-day="${d}">${d === 'all' ? tt('كل الأيام', 'All days') : dayL(d) + (d === todayDay ? ' • ' + tt('النهارده', 'today') : '')}</button>`).join('')}</div>
      <div class="s-card si-sched"><div class="si-srow head"><span>${tt('الميعاد', 'When')}</span><span>${tt('المدرس', 'Teacher')}</span><span>${tt('المادة / المجموعة', 'Subject / group')}</span><span>${tt('القاعة', 'Room')}</span><span></span></div>
      ${rows.map(({ g, s }) => { const t = DB.teacher(g.teacherId); const left = seatsLeft(g); return `<div class="si-srow ${s.day === todayDay ? 'today' : ''}" data-day="${s.day}">
        <span class="when"><b>${dayL(s.day)}${s.day === todayDay ? ` <span class="badge b-brand no-dot">${tt('النهارده', 'Today')}</span>` : ''}</b><small class="num">${App.time(s.time)} · ${tt(`${s.dur} دقيقة`, `${s.dur} min`)}</small></span>
        <span class="si-tmini"><i style="background:${themeOf(t).primary}">${esc(t.initials)}</i><b>${Lx(t.short)}</b></span>
        <span><b>${Lx(t.subject)}</b><div class="small muted">${Lx(g.name)}</div></span>
        <span class="room">${UI.icon('door').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${esc(roomName(g))}</span>
        <span class="act">${left === 0 ? `<button class="btn btn-outline btn-sm" data-action="si-waitlist" data-group="${g.id}">${tt('انتظار', 'Waitlist')}</button>` : `<button class="btn btn-brand btn-sm" data-action="si-book" data-scope="${scope}" data-group="${g.id}">${tt('احجز', 'Reserve')}</button>`}</span>
      </div>`; }).join('')}</div>` : `<div class="s-card si-emptyc"><div class="ei">${UI.icon('calendar')}</div><h3>${tt('الجدول هيتعلن قريب', 'Schedule coming soon')}</h3></div>`;

    const html = hero({
      eyebrow: `${UI.icon('pin')}${Lx(c.area)} · ${tt('من ', 'since ')}${pub.since}`,
      title: Lx(c.name),
      tagline: tt(`سنتر تعليمي في ${esc(L(c.area))} — أفضل مدرسين الثانوي تحت سقف واحد، وكل مدرس بمنصته وهويته.`, `A learning center in ${esc(L(c.area))} — top high-school teachers under one roof, each with their own platform and identity.`),
      who: `${UI.icon('map').replace('<svg', '<svg style="width:17px;height:17px"')}${Lx(c.address)}`,
      ctas: `<button class="btn si-btn-hero" data-action="si-book" data-scope="${scope}">${UI.icon('ticket')}${tt('احجز مكانك', 'Reserve your seat')}</button><button class="btn si-btn-ghost" data-action="si-scroll" data-to="si-schedule">${UI.icon('calendar')}${tt('جدول المواعيد', 'Weekly schedule')}</button>`,
      trust: `<span>${UI.icon('scan')}${tt('حضور بـ QR', 'QR attendance')}</span><span>${UI.icon('whatsapp')}${tt('تقارير لولي الأمر', 'Parent reports')}</span><span>${UI.icon('door')}${tt(`${c.rooms.length} قاعات مكيّفة`, `${c.rooms.length} air-conditioned halls`)}</span>`,
      mark: c.initials, capTitle: Lx(c.name), capSub: Lx(c.area),
      floats: [{ icon: 'graduation', val: String(teachers.length), label: tt('مدرسين', 'teachers') }, { icon: 'calendar', val: String(rows.length), label: tt('حصة في الأسبوع', 'classes / week') }, { icon: 'users', val: App.num(pub.students) + '+', label: tt('طالب', 'students') }],
      statbar: [{ val: String(teachers.length), label: tt('مدرسين', 'Teachers') }, { val: String(rows.length), label: tt('حصة أسبوعيًا', 'Weekly classes') }, { val: String(c.rooms.length), label: tt('قاعات', 'Halls') }, { val: App.num(pub.students) + '+', label: tt('طالب', 'Students') }],
    })
      + section('teachers', head(tt('فريق التدريس', 'Teaching staff'), tt('المدرسين', 'Our teachers'), tt('كل مدرس محتفظ بهويته ومنصته — اضغط على الكارت عشان تشوف صفحته بالثيم بتاعه.', "Every teacher keeps their own identity — open a card to see their page in their own theme.")) + (teachers.length ? `<div class="si-tgrid">${teachers.map(tcard).join('')}</div>` : `<div class="s-card si-emptyc"><div class="ei">${UI.icon('graduation')}</div><h3>${tt('المدرسين هيتعلنوا قريب', 'Teachers announced soon')}</h3></div>`), true)
      + section('subjects', head(tt('المواد', 'Subjects'), tt('المواد المتاحة', 'Subjects we offer')) + `<div class="si-subjects">${subjects}</div>`, false)
      + section('schedule', head(tt('الأسبوع ده', 'This week'), tt('جدول المجموعات', 'Group schedule'), tt('اختار اليوم، واحجز مكانك في المجموعة المناسبة.', 'Pick a day and reserve a seat in the right group.')) + sched, true)
      + section('why', head(tt('ليه إحنا؟', 'Why us?'), tt('تجربة منظمة من الباب للبيت', 'Organised from the door to home')) + `<div class="si-why">${[
        ['scan', tt('حضور بالكارنيه', 'Card attendance'), tt('مسح QR على الباب في ثانية.', 'Scan a QR at the door in a second.')],
        ['whatsapp', tt('ولي الأمر في الصورة', 'Parents in the loop'), tt('رسالة واتساب بالحضور والدرجات.', 'WhatsApp messages for attendance and grades.')],
        ['receipt', tt('إيصال لكل دفعة', 'A receipt for every payment'), tt('كل مبلغ متسجل باسم الطالب.', 'Every payment is recorded under the student.')],
        ['shield', tt('قاعات آمنة ومكيّفة', 'Safe, air-conditioned halls'), tt('أماكن مريحة وعدد محدود في كل مجموعة.', 'Comfortable rooms with limited seats per group.')],
      ].map(w => `<div class="s-card w"><span class="wi">${UI.icon(w[0])}</span><b>${w[1]}</b><span class="small muted">${w[2]}</span></div>`).join('')}</div>`, false)
      + section('contact', head(tt('زورنا', 'Visit us'), tt('العنوان والتواصل', 'Location & contact')) + `<div class="si-contact">
          <div class="si-map" role="img" aria-label="map"><span class="park"></span><span class="pin"><span><b>${esc(c.initials)}</b></span></span><span class="lbl">${Lx(c.name)} · ${tt('خريطة توضيحية', 'Illustrative map')}</span></div>
          <div class="s-card card-pad">
            <div class="si-clist">
              <button data-action="si-map" data-label="${esc(L(c.address))}"><span class="ci">${UI.icon('pin')}</span><span><b>${Lx(c.address)}</b><small>${tt('افتح في الخرائط', 'Open in maps')}</small></span></button>
              <a href="tel:${esc(c.phone)}"><span class="ci">${UI.icon('phone')}</span><span><b>${tt('الاستقبال', 'Reception')}</b><small class="ltr">${esc(c.phone)}</small></span></a>
              <div style="display:flex;gap:12px;padding:11px 6px;align-items:center"><span class="ci" style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--brand) 10%,transparent);color:var(--brand)">${UI.icon('clock').replace('<svg', '<svg style="width:17px;height:17px"')}</span><span><b>${tt('مواعيد العمل', 'Opening hours')}</b><small class="muted" style="display:block">${tt('يوميًا من 10 ص لـ 10 م — الجمعة إجازة', 'Daily 10 AM–10 PM — closed Fridays')}</small></span></div>
            </div>
            <button class="btn btn-wa btn-block mt-12" data-action="si-wa" data-phone="${esc(c.phone)}">${UI.icon('whatsapp')}${tt('كلّم الاستقبال واتساب', 'WhatsApp reception')}</button>
          </div></div>`, true)
      + section('faq', head(tt('عندك سؤال؟', 'Questions?'), tt('أسئلة شائعة', 'FAQ')) + faqBlock(CENTER_FAQ), false)
      + bandCta(tt('مكانك محجوز؟', 'Got your seat?'), tt('الأماكن محدودة في كل مجموعة — احجز دلوقتي وهنأكد معاك على واتساب.', 'Seats are limited — reserve now and we will confirm on WhatsApp.'), `<button class="btn si-btn-hero" data-action="si-book" data-scope="${scope}">${tt('احجز مكانك', 'Reserve your seat')}</button>`);

    return {
      title: L(c.name),
      site: { theme: Object.assign({}, NEUTRAL, c.theme), name: L(c.name), sub: L(c.area), initials: c.initials, home: `${base}?sec=home`, active: ctx.query.sec || 'home',
        links: [['home', tt('الرئيسية', 'Home')], ['teachers', tt('المدرسين', 'Teachers')], ['subjects', tt('المواد', 'Subjects')], ['schedule', tt('الجدول', 'Schedule')], ['contact', tt('تواصل', 'Contact')]].map(([k, l]) => ({ key: k, href: `${base}?sec=${k}`, label: l })),
        cta: { href: `${base}?sec=schedule`, label: tt('احجز مكانك', 'Reserve a seat') } },
      html,
      after: (root, cx) => {
        wire(root, cx);
        const cta = root.querySelector && root.querySelector('.s-header .inner > .row .btn-brand');
        if (cta) { cta.dataset.action = 'si-book'; cta.dataset.scope = scope; }
      },
    };
  }, { layout: 'site' });

  // ================================================================ ROUTE: /center/:slug/:teacherSlug
  App.route('/center/:slug/:teacherSlug', (ctx) => {
    const c = DB.centerBySlug(ctx.params.slug);
    if (!c) return centerNotFound(ctx.params.slug);
    const t = DB.teacherBySlug(ctx.params.teacherSlug);
    const cbase = `#/center/${c.slug}`;
    if (!t || !isLinked(c, t)) {
      return {
        title: tt('المدرس مش موجود', 'Teacher not found'),
        site: { theme: Object.assign({}, NEUTRAL, c.theme), name: L(c.name), sub: L(c.area), initials: c.initials, home: cbase, links: [{ key: 'home', href: `${cbase}?sec=home`, label: tt('الرئيسية', 'Home') }, { key: 'teachers', href: `${cbase}?sec=teachers`, label: tt('المدرسين', 'Teachers') }], active: '', cta: { href: `${cbase}?sec=schedule`, label: tt('الجدول', 'Schedule') } },
        html: notFound({ icon: 'user', title: tt(`المدرس ده مش ضمن ${esc(L(c.name))}`, `This teacher is not at ${esc(L(c.name))}`), text: t ? tt(`${esc(L(t.short))} مش بيدرّس في ${esc(L(c.name))} حاليًا. تقدر تزور منصته الخاصة أو تشوف مدرسين السنتر.`, `${esc(L(t.short))} does not currently teach at ${esc(L(c.name))}. Visit their own platform or see the center's teachers.`) : tt('اتأكد من الرابط، أو شوف قايمة مدرسين السنتر.', "Check the link, or see the center's teachers."), actions: `<a class="btn btn-brand" href="${cbase}?sec=teachers">${tt('مدرسين السنتر', "Center's teachers")}</a>${t ? `<a class="btn btn-outline" href="#/site/${esc(t.slug)}">${tt('منصة ', '')}${Lx(t.platform)}</a>` : ''}` }),
        after: wire,
      };
    }
    const th = themeOf(t); const base = `${cbase}/${t.slug}`;
    const groups = inPersonGroups(t.id, c.id);
    const keys = sectionsOf(t);
    const reviews = teacherReviews(t);
    const crumb = `<div class="si-crumb"><a href="${cbase}">${UI.icon('building').replace('<svg', '<svg style="width:14px;height:14px"')} ${Lx(c.name)}</a>${crumbSep}<a href="${cbase}?sec=teachers">${tt('المدرسين', 'Teachers')}</a>${crumbSep}<span>${Lx(t.short)}</span></div>`;
    const scope = `tc:${c.id}:${t.id}`;
    const html = teacherHero(t, { center: c, crumb })
      + section('groups', head(tt(`في ${esc(L(c.name))}`, `At ${esc(L(c.name))}`), tt('مجموعاتي في السنتر', 'My groups at this center'), Lx(c.address)) + (groups.length ? `<div class="si-groups">${groups.map(g => groupCard(g, scope)).join('')}</div>` : `<div class="s-card si-emptyc"><div class="ei">${UI.icon('calendar')}</div><h3>${tt('مفيش مجموعات معلنة هنا حاليًا', 'No groups announced here yet')}</h3></div>`), true)
      + section('courses', head(tt('ذاكر من البيت كمان', 'Study from home too'), tt('الكورسات الأونلاين', 'Online courses'), tt('كمّل مع نفس المدرس أونلاين — بتشتري من منصته مباشرة.', "Continue online with the same teacher — purchased from the teacher's own platform.")) + coursesBlock(t), false)
      + section('about', head(tt('اتعرف عليّا', 'Meet your teacher'), tt('عن المدرس', 'About the teacher')) + aboutBlock(t, c), true)
      + (keys.includes('reviews') && reviews.length ? section('reviews', head(tt('آراء حقيقية', 'Real feedback'), tt('قالوا عننا', 'What students say')) + reviewsBlock(reviews.slice(0, 3)), false) : '')
      + section('contact', head(tt('الحجز والاستفسار', 'Booking & questions'), tt('احجز مكانك', 'Reserve your seat')) + `<div class="si-contact"><div class="s-card card-pad"><b>${tt('حجز مبدئي في 30 ثانية', 'Provisional booking in 30 seconds')}</b><p class="muted small">${tt(`طلبك بيروح لاستقبال ${esc(L(c.name))} ومساعد المدرس، وبيأكدوا معاك على واتساب.`, `Your request goes to ${esc(L(c.name))} reception and the teacher's assistant, who confirm on WhatsApp.`)}</p><button class="btn btn-brand btn-block btn-lg" data-action="si-book" data-scope="${scope}">${UI.icon('ticket')}${tt('احجز مكانك', 'Reserve your seat')}</button></div>
          <div class="s-card card-pad"><div class="si-clist"><a href="${cbase}"><span class="ci">${UI.icon('building')}</span><span><b>${Lx(c.name)}</b><small>${Lx(c.address)}</small></span></a><a href="tel:${esc(c.phone)}"><span class="ci">${UI.icon('phone')}</span><span><b>${tt('استقبال السنتر', 'Center reception')}</b><small class="ltr">${esc(c.phone)}</small></span></a><a href="#/site/${esc(t.slug)}"><span class="ci">${UI.icon('globe')}</span><span><b>${Lx(t.platform)}</b><small class="ltr">${esc(DB.siteUrl(t))}</small></span></a></div></div></div>`, true);
    return {
      title: L(t.short) + ' · ' + L(c.name),
      site: {
        theme: th, name: L(t.platform), sub: L(t.name), initials: t.initials, home: `${base}?sec=home`, active: ctx.query.sec || 'home',
        badge: `<a class="si-cbadge" href="${cbase}" style="--cb:${c.color}" title="${esc(L(c.name))}"><b>${esc(c.initials)}</b><span>${tt('داخل ', 'Inside ')}${Lx(c.name)}</span></a>`,
        links: [['home', tt('الرئيسية', 'Home')], ['groups', tt('المجموعات', 'Groups')], ['courses', tt('الكورسات', 'Courses')], ['about', tt('عن المدرس', 'About')], ['contact', tt('احجز', 'Book')]].map(([k, l]) => ({ key: k, href: `${base}?sec=${k}`, label: l })),
        cta: { href: '#/s/login', label: tt('دخول الطلاب', 'Student login') },
      },
      html, after: wire,
    };
  }, { layout: 'site' });

  // ---------------------------------------------------------------- modals
  const brandModal = (m) => {
    if (!m) return m;
    const th = document.querySelector('.themed');
    m.classList.add('si-modal');
    if (th) { m.setAttribute('style', th.getAttribute('style') || ''); m.dataset.sitheme = th.dataset.theme || ''; }
    return m;
  };
  const groupsForScope = (scope) => {
    const [kind, a, b] = String(scope || '').split(':');
    if (kind === 'center') { const c = DB.center(a); return c ? App.state.groups.filter(g => g.place === a && isLinked(c, { id: g.teacherId })) : []; }
    if (kind === 'tc') return inPersonGroups(b, a);
    if (kind === 'teacher') return App.state.groups.filter(g => g.teacherId === a && g.place !== 'online');
    return [];
  };

  App.action('si-book', (el) => {
    let groups = groupsForScope(el.dataset.scope);
    const gid = el.dataset.group;
    if (gid && !groups.some(g => g.id === gid)) { const g = DB.group(gid); if (g) groups = [g, ...groups]; }
    if (!groups.length) { UI.toast(tt('مفيش مجموعات متاحة للحجز حاليًا', 'No groups are open for booking right now'), 'warning'); return; }
    const sel = gid || (groups.find(g => seatsLeft(g) > 0) || groups[0]).id;
    const opt = (g) => { const t = DB.teacher(g.teacherId); const left = seatsLeft(g); return `<option value="${g.id}" ${g.id === sel ? 'selected' : ''} ${left === 0 ? 'disabled' : ''}>${Lx(t.short)} — ${Lx(g.name)} · ${esc(DB.placeName(g.place))}${left === 0 ? ' (' + tt('كاملة', 'full') + ')' : ''}</option>`; };
    const body = `<form data-submit="si-book" novalidate>
      <div class="field"><label>${tt('اسم الطالب', 'Student name')}</label><input class="input" name="name" placeholder="${tt('مثال: محمد علي', 'e.g. Mohamed Ali')}" autocomplete="name"><span class="err">${tt('اكتب اسم الطالب', 'Enter the student name')}</span></div>
      <div class="field"><label>${tt('رقم الموبايل (واتساب)', 'Mobile number (WhatsApp)')}</label><input class="input ltr" name="phone" inputmode="tel" placeholder="01xxxxxxxxx" maxlength="11" autocomplete="tel"><span class="err">${tt('رقم مصري من 11 رقم يبدأ بـ 01', 'An 11-digit Egyptian number starting with 01')}</span></div>
      <div class="field"><label>${tt('المجموعة', 'Group')}</label><select class="select" name="group">${groups.map(opt).join('')}</select></div>
      <div class="field"><label>${tt('رقم ولي الأمر', 'Parent number')} <span class="muted small">(${tt('اختياري', 'optional')})</span></label><input class="input ltr" name="parent" inputmode="tel" placeholder="01xxxxxxxxx" maxlength="11"></div>
      <div class="si-note">${UI.icon('info')}<span>${tt('الحجز مبدئي ومش محتاج دفع دلوقتي. الاستقبال أو المساعد هيأكد معاك على واتساب.', 'The booking is provisional and needs no payment now. Reception or the assistant will confirm on WhatsApp.')}</span></div>
      <div class="si-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">${tt('إلغاء', 'Cancel')}</button><button type="submit" class="btn btn-brand grow">${UI.icon('check')}${tt('تأكيد طلب الحجز', 'Send booking request')}</button></div>
    </form>`;
    brandModal(UI.modal({ title: tt('احجز مكانك', 'Reserve your seat'), body, size: 'sm' }));
  });

  const validPhone = (p) => /^01[0125]\d{8}$/.test(String(p || '').trim());
  const setInvalid = (form, name, bad) => { const f = form.querySelector(`[name="${name}"]`); if (f && f.closest('.field')) f.closest('.field').classList.toggle('invalid', bad); return bad; };
  const loadingBtn = (form) => { const b = form.querySelector('[type=submit]'); if (b) { b.disabled = true; b.innerHTML = `<span class="spinner si-spin"></span>${tt('جاري الإرسال…', 'Sending…')}`; } };

  App.submit('si-book', (data, form) => {
    const bad = [setInvalid(form, 'name', !String(data.name || '').trim() || String(data.name).trim().length < 3), setInvalid(form, 'phone', !validPhone(data.phone)), setInvalid(form, 'parent', !!String(data.parent || '').trim() && !validPhone(data.parent))].some(Boolean);
    if (bad) { UI.toast(tt('راجع البيانات المعلّمة بالأحمر', 'Please fix the highlighted fields'), 'error'); return; }
    const g = DB.group(data.group); if (!g) return;
    if (seatsLeft(g) === 0) { UI.toast(tt('المجموعة دي اتملت، اختار مجموعة تانية', 'This group just filled up — pick another'), 'error'); return; }
    loadingBtn(form);
    setTimeout(() => {
      const ref = DB.uid('SR');
      App.state.seatRequests = App.state.seatRequests || [];
      App.state.seatRequests.unshift({ id: ref, groupId: g.id, teacherId: g.teacherId, place: g.place, name: String(data.name).trim(), phone: String(data.phone).trim(), parent: String(data.parent || '').trim(), at: App.state.today + 'T12:00', status: 'pending' });
      App.save();
      const t = DB.teacher(g.teacherId);
      const bodyEl = form.closest('.modal-body');
      if (!bodyEl) return;
      bodyEl.innerHTML = `<div class="si-ok"><div class="oi">${UI.icon('check-circle')}</div><h3>${tt('تم استلام طلب الحجز!', 'Booking request received!')}</h3><p class="muted mb-0">${tt('هنكلمك على واتساب خلال 24 ساعة لتأكيد مكانك.', 'We will message you on WhatsApp within 24 hours to confirm your seat.')}</p>
        <dl class="kv small"><dt>${tt('رقم الطلب', 'Request no.')}</dt><dd class="mono">${ref}</dd><dt>${tt('الطالب', 'Student')}</dt><dd>${esc(String(data.name).trim())}</dd><dt>${tt('المجموعة', 'Group')}</dt><dd>${Lx(t.short)} — ${Lx(g.name)}</dd><dt>${tt('المكان', 'Place')}</dt><dd>${esc(DB.placeName(g.place))}${roomName(g) ? ' · ' + esc(roomName(g)) : ''}</dd><dt>${tt('أقرب حصة', 'Next class')}</dt><dd>${nextSlot(g)}</dd></dl>
        <div class="si-actions"><a class="btn btn-ghost grow" href="#/s/register" data-action="si-nav">${tt('اعمل حساب طالب', 'Create a student account')}</a><button class="btn btn-brand grow" data-action="close-modal">${tt('تمام', 'Done')}</button></div></div>`;
    }, 800);
  });

  App.action('si-waitlist', (el) => { const g = DB.group(el.dataset.group); UI.toast(tt('اتضفت لقائمة الانتظار — هنبلغك أول ما يفضى مكان', 'Added to the waitlist — we will tell you when a seat frees up') + (g ? ` (${esc(L(g.name))})` : ''), 'success'); });

  App.action('si-notify', (el) => {
    const t = DB.teacher(el.dataset.teacher);
    brandModal(UI.modal({ title: tt('بلّغني أول ما الكورسات تنزل', 'Notify me when courses launch'), size: 'sm', body: `<form data-submit="si-notify" novalidate><input type="hidden" name="teacher" value="${t ? t.id : ''}"><p class="muted small">${tt(`هنبعتلك رسالة واتساب واحدة بس أول ما ${t ? esc(L(t.short)) : ''} ينزل كورسات أونلاين.`, `We will send one WhatsApp message when ${t ? esc(L(t.short)) : ''} publishes online courses.`)}</p>
      <div class="field"><label>${tt('رقم الموبايل (واتساب)', 'Mobile number (WhatsApp)')}</label><input class="input ltr" name="phone" inputmode="tel" placeholder="01xxxxxxxxx" maxlength="11"><span class="err">${tt('رقم مصري من 11 رقم يبدأ بـ 01', 'An 11-digit Egyptian number starting with 01')}</span></div>
      <div class="si-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">${tt('إلغاء', 'Cancel')}</button><button type="submit" class="btn btn-brand grow">${UI.icon('bell')}${tt('بلّغني', 'Notify me')}</button></div></form>` }));
  });
  App.submit('si-notify', (data, form) => {
    if (setInvalid(form, 'phone', !validPhone(data.phone))) return;
    loadingBtn(form);
    setTimeout(() => { const b = form.closest('.modal-body'); if (b) b.innerHTML = `<div class="si-ok"><div class="oi">${UI.icon('bell')}</div><h3>${tt('تمام، هنبلغك!', 'Done — we will let you know!')}</h3><p class="muted">${tt('رقمك اتسجل في قائمة التنبيهات.', 'Your number was added to the notification list.')}</p><button class="btn btn-brand btn-block" data-action="close-modal">${tt('تمام', 'OK')}</button></div>`; }, 600);
  });

  // free-lesson preview player
  const BOARD = { l1: '$\\lim_{x\\to 2} \\frac{x^2-4}{x-2} = 4$', l20: '$\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$', l30: '$x^2-5x+6=0 \\Rightarrow x=2, x=3$' };
  App.action('si-preview', (el) => {
    const c = DB.course(el.dataset.course); const l = c && DB.lesson(c.id, el.dataset.lesson);
    if (!c || !l) return;
    const t = DB.teacher(c.teacherId);
    const board = BOARD[l.id] ? UI.math(BOARD[l.id].replace('\\Rightarrow', '→')) : Lx(l.title);
    const body = `<div class="player si-player" id="si-player">
        <span class="pl-tag">${tt('معاينة مجانية', 'Free preview')}</span>
        <div class="pl-stage"><div class="pl-board">${board}</div><button class="pl-big" data-action="si-play" aria-label="play">${UI.icon('play')}</button></div>
        <div class="pl-watermark" style="top:16%;left:58%">${esc(DB.siteUrl(t))}</div>
        <div class="pl-controls"><div class="pl-track"><span style="width:0%"></span></div>
          <div class="pl-row"><button class="pl-btn" data-action="si-play" aria-label="play">${UI.icon('play')}</button><span class="num ltr">00:00 / ${esc(l.dur || '—')}</span><span style="flex:1"></span><span>720p</span><button class="pl-btn" data-action="toast" data-msg="${tt('ملء الشاشة في النسخة الكاملة', 'Fullscreen in the full version')}" aria-label="fullscreen">${UI.icon('maximize')}</button></div></div>
      </div>
      <div class="row between wrap mt-16" style="gap:10px"><div><b>${Lx(l.title)}</b><div class="small muted">${Lx(c.title)} · ${Lx(t.short)}</div></div><a class="btn btn-brand" href="#/s/checkout/${c.id}" data-action="si-nav">${tt('اشترك عشان تكمّل', 'Subscribe to continue')}</a></div>
      <p class="small muted mt-12 mb-0">${UI.icon('shield').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${tt('مشغّل تجريبي (محاكاة) — الفيديوهات الحقيقية محمية بعلامة مائية باسم الطالب.', 'Demo player (simulated) — real videos are protected with a student-name watermark.')}</p>`;
    brandModal(UI.modal({ title: tt('معاينة: ', 'Preview: ') + Lx(l.title), body, size: 'lg' }));
  });
  App.action('si-play', () => {
    const p = document.getElementById('si-player'); if (!p) return;
    const on = !p.classList.contains('si-playing');
    if (on) { const s = p.querySelector('.pl-track span'); if (s) { s.style.width = '0%'; void s.offsetWidth; } }
    p.classList.toggle('si-playing', on);
    p.querySelectorAll('.pl-row [data-action="si-play"]').forEach(b => { b.innerHTML = UI.icon(on ? 'pause' : 'play'); });
  });
  App.action('si-locked', (el) => {
    const c = DB.course(el.dataset.course);
    UI.toast(tt('الدرس ده للمشتركين بس — اشترك أو استخدم كود عشان يتفتح', 'Subscribers only — subscribe or use a code to unlock this lesson'), 'info');
    const buy = document.querySelector('.si-buy');
    if (buy && c && window.innerWidth > 980) buy.animate && buy.animate([{ boxShadow: '0 0 0 0 var(--brand)' }, { boxShadow: '0 0 0 6px color-mix(in srgb,var(--brand) 25%,transparent)' }, { boxShadow: '0 0 0 0 transparent' }], { duration: 900 });
  });

  // navigation helpers
  App.action('si-scroll', (el) => {
    UI.closeModal();
    const id = el.dataset.to; const target = id && document.getElementById(id);
    if (target) {
      if (id === 'si-home') window.scrollTo({ top: 0, behavior: 'smooth' }); else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.querySelectorAll('.s-header .s-nav-link').forEach(a => a.classList.toggle('active', a.dataset.to === id));
      return;
    }
    const href = el.getAttribute('href') || el.dataset.href;
    if (href && href.startsWith('#')) App.go(href);
  });
  App.action('si-nav', (el) => { UI.closeModal(); const href = el.getAttribute('href') || el.dataset.href; if (href) App.go(href); });
  App.action('si-menu', () => {
    const links = [...document.querySelectorAll('.s-header .s-nav a')];
    const cta = document.querySelector('.s-header .inner > .row .btn-brand');
    const logo = document.querySelector('.s-header .s-logo-text');
    const attrs = (a) => a.dataset.action ? `data-action="${esc(a.dataset.action)}" ${a.dataset.to ? `data-to="${esc(a.dataset.to)}"` : ''} ${a.dataset.scope ? `data-scope="${esc(a.dataset.scope)}"` : ''}` : 'data-action="si-nav"';
    const body = `<nav class="si-mnav">${links.map(a => `<a href="${esc(a.getAttribute('href'))}" ${attrs(a)} class="${a.classList.contains('active') ? 'active' : ''}"><span>${a.textContent}</span>${fwd('chevron-left')}</a>`).join('')}</nav>
      ${cta ? `<a class="btn btn-brand btn-block btn-lg mt-16" href="${esc(cta.getAttribute('href'))}" ${attrs(cta)}>${cta.textContent}</a>` : ''}
      <button class="btn btn-outline btn-block mt-8" data-action="lang">${UI.icon('globe')}${App.lang === 'ar' ? 'English' : 'العربية'}</button>`;
    brandModal(UI.modal({ title: logo ? esc(logo.childNodes[0] ? logo.childNodes[0].textContent : logo.textContent) : tt('القائمة', 'Menu'), body, size: 'sm' }));
  });
  App.action('si-day', (el) => {
    const d = el.dataset.day;
    document.querySelectorAll('.si-days button').forEach(b => b.classList.toggle('on', b === el));
    document.querySelectorAll('.si-srow[data-day]').forEach(r => r.classList.toggle('hidden', d !== 'all' && r.dataset.day !== d));
  });
  App.action('si-wa', (el) => UI.toast(tt(`هيفتح واتساب على الرقم ${esc(el.dataset.phone)} (محاكاة)`, `Would open WhatsApp to ${esc(el.dataset.phone)} (simulated)`), 'success'));
  App.action('si-ext', (el) => UI.toast(tt(`هيفتح صفحة ${esc(el.dataset.label)} في تبويب جديد (محاكاة)`, `Would open ${esc(el.dataset.label)} in a new tab (simulated)`), 'info'));
  App.action('si-map', () => UI.toast(tt('هيفتح الموقع في خرائط جوجل (محاكاة)', 'Would open the location in Google Maps (simulated)'), 'info'));
})();
