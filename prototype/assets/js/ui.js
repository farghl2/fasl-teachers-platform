/* =========================================================
   Fasl prototype — UI kit: icons, components, charts, layouts
   ========================================================= */
(function () {
  const UI = window.UI = {};
  const esc = (s) => App.esc(s);

  // ---------------- icons (stroke, 24x24) ----------------
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    'user-plus': '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M19 8v6M22 11h-6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    'check-square': '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-8"/>',
    'trend-up': '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    whatsapp: '<path d="M3 21l1.65-4.95A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.2-2-1-1 .8a4 4 0 0 1-2.3-2.3l.8-1-1-2z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    laptop: '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="1.5"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-up': '<path d="m18 15-6-6-6 6"/>',
    'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>',
    'arrow-down': '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    'arrow-left': '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    play: '<path d="M6 4l14 8-14 8z"/>',
    'play-circle': '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
    pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
    lock: '<rect x="4" y="11" width="16" height="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    unlock: '<rect x="4" y="11" width="16" height="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.9-1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
    more: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1.2"/><circle cx="17.5" cy="10.5" r="1.2"/><circle cx="8.5" cy="7.5" r="1.2"/><circle cx="6.5" cy="12.5" r="1.2"/><path d="M12 2a10 10 0 0 0 0 20c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16a6 6 0 0 0 6-6c0-4.9-4.5-8.6-10-8.6z"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-4a2 2 0 0 0 0 4h4v3a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5"/>',
    ticket: '<path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
    receipt: '<path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    video: '<rect x="2" y="5" width="15" height="14" rx="2"/><path d="m17 10 5-3v10l-5-3"/>',
    radio: '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/>',
    grip: '<circle cx="9" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.3"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    sigma: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
    refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
    'wifi-off': '<path d="M1 1l22 22M16.72 11.06A10.94 10.94 0 0 1 19 12.55M5 12.55a10.94 10.94 0 0 1 5.17-2.39M10.71 5.05A16 16 0 0 1 22.58 9M1.42 9a15.91 15.91 0 0 1 4.7-2.88M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    bank: '<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    'map': '<path d="m1 6 7-3 8 3 7-3v15l-7 3-8-3-7 3z"/><path d="M8 3v15M16 6v15"/>',
    door: '<path d="M3 21h18M6 21V3h12v18M14 12h.01"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
    print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    'skip-back': '<path d="M19 20 9 12l10-8zM5 19V5"/>',
    'skip-fwd': '<path d="m5 4 10 8-10 8zM19 5v14"/>',
    bookmark: '<path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    paperclip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    'graduation': '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  };
  UI.icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.info}</svg>`;
  UI.iconNames = Object.keys(P);
  /** UI.css('my-id', cssText) — inject view-specific CSS once */
  UI.css = (id, text) => { if (document.getElementById(id)) return; const st = document.createElement('style'); st.id = id; st.textContent = text; document.head.appendChild(st); };

  // ---------------- toast ----------------
  UI.toast = (msg, type = 'success') => {
    let box = document.querySelector('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
    const ic = { success: 'check-circle', error: 'x-circle', warning: 'alert', info: 'info' }[type] || 'info';
    const el = document.createElement('div'); el.className = 'toast ' + type; el.innerHTML = UI.icon(ic) + `<span>${msg}</span>`;
    box.appendChild(el); setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 3200);
  };

  // ---------------- modal ----------------
  /** UI.modal({ title, body, foot, size:'sm'|'lg'|'xl', onOpen(el) }) — foot is HTML; use data-action buttons. */
  UI.modal = ({ title, body, foot, size = '', onOpen }) => {
    UI.closeModal();
    const wrap = document.createElement('div'); wrap.className = 'modal-backdrop'; wrap.id = 'modal';
    wrap.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true">
      <div class="modal-head"><h3>${title || ''}</h3><button class="icon-btn" data-action="close-modal" aria-label="close">${UI.icon('x')}</button></div>
      <div class="modal-body">${body || ''}</div>${foot ? `<div class="modal-foot">${foot}</div>` : ''}</div>`;
    const themed = document.querySelector('#app .themed'); if (themed) { wrap.setAttribute('style', themed.getAttribute('style') || ''); wrap.dataset.font = themed.dataset.font || ''; }
    document.body.appendChild(wrap); document.body.style.overflow = 'hidden';
    const first = wrap.querySelector('input,select,textarea'); if (first) setTimeout(() => first.focus(), 50);
    if (onOpen) onOpen(wrap);
    return wrap;
  };
  UI.closeModal = () => { const m = document.getElementById('modal'); if (m) m.remove(); document.body.style.overflow = ''; };
  /** UI.confirm({ title, body, ok, danger, onOk }) */
  UI.confirm = ({ title, body, ok, danger, onOk }) => {
    App.action('__confirm-ok', () => { UI.closeModal(); onOk && onOk(); });
    UI.modal({ title, body: `<p class="muted mb-0">${body || ''}</p>`, size: 'sm', foot: `<button class="btn btn-ghost" data-action="close-modal">${t('common.cancel')}</button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-action="__confirm-ok">${ok || t('common.confirm')}</button>` });
  };

  // ---------------- dropdowns ----------------
  // <div style="position:relative"><button data-action="dd" data-dd="myId">…</button><div class="dropdown hidden" id="myId">…</div></div>
  UI.toggleDropdown = (btn) => { const dd = document.getElementById(btn.dataset.dd); if (!dd) return; const open = dd.classList.contains('hidden'); UI.closeDropdowns(); if (open) dd.classList.remove('hidden'); };
  UI.closeDropdowns = () => document.querySelectorAll('.dropdown:not(.hidden)').forEach(d => d.classList.add('hidden'));

  // ---------------- status → badge ----------------
  const S = {
    paid: ['success', 'مدفوع', 'Paid'], pending: ['warning', 'قيد المراجعة', 'Pending'], partial: ['info', 'مدفوع جزئيًا', 'Partially paid'], unpaid: ['danger', 'غير مدفوع', 'Unpaid'],
    failed: ['danger', 'فشلت', 'Failed'], refunded: ['purple', 'مسترد', 'Refunded'],
    published: ['success', 'منشور', 'Published'], draft: ['neutral', 'مسودة', 'Draft'], archived: ['neutral', 'مؤرشف', 'Archived'],
    active: ['success', 'نشط', 'Active'], suspended: ['danger', 'موقوف', 'Suspended'], invited: ['info', 'تمت الدعوة', 'Invited'], inactive: ['neutral', 'غير نشط', 'Inactive'],
    scheduled: ['info', 'مجدولة', 'Scheduled'], completed: ['success', 'تمت', 'Completed'], cancelled: ['danger', 'ملغاة', 'Cancelled'], live: ['danger', 'جارية الآن', 'Live now'],
    open: ['success', 'متاح', 'Open'], closed: ['neutral', 'مغلق', 'Closed'], graded: ['success', 'تم التصحيح', 'Graded'], needsGrading: ['warning', 'يحتاج تصحيح', 'Needs grading'],
    submitted: ['info', 'تم التسليم', 'Submitted'], notSubmitted: ['neutral', 'لم يُسلَّم', 'Not submitted'], late: ['warning', 'متأخر', 'Late'],
    approved: ['success', 'مقبول', 'Approved'], rejected: ['danger', 'مرفوض', 'Rejected'],
    used: ['neutral', 'مستخدم', 'Used'], unused: ['success', 'متاح', 'Unused'], expired: ['neutral', 'منتهي', 'Expired'], disabled: ['danger', 'موقوف', 'Disabled'],
    present: ['success', 'حاضر', 'Present'], absent: ['danger', 'غائب', 'Absent'], excused: ['info', 'بعذر', 'Excused'],
    sent: ['neutral', 'مُرسلة', 'Sent'], delivered: ['info', 'وصلت', 'Delivered'], read: ['success', 'اتقرت', 'Read'],
    confirmed: ['success', 'تم التأكيد', 'Confirmed'], 'shift-open': ['info', 'مفتوحة', 'Open'], 'shift-submitted': ['warning', 'بانتظار التأكيد', 'Awaiting confirmation'],
    pass: ['success', 'ناجح', 'Passed'], fail: ['danger', 'راسب', 'Failed'],
    trial: ['info', 'تجربة مجانية', 'Free trial'], settled: ['success', 'تمت التسوية', 'Settled'], unsettled: ['warning', 'بانتظار التسوية', 'Pending settlement'],
    locked: ['neutral', 'مقفول', 'Locked'], inprogress: ['info', 'جاري', 'In progress'], done: ['success', 'مكتمل', 'Done'], upcoming: ['info', 'قادم', 'Upcoming'],
  };
  UI.statusLabel = (st) => { const s = S[st]; return s ? tt(s[1], s[2]) : st; };
  UI.badge = (st, label, extra = '') => { const s = S[st] || ['neutral', st, st]; return `<span class="badge b-${s[0]} ${extra}">${label || tt(s[1], s[2])}</span>`; };

  const M = { card: ['بطاقة بنكية', 'Card', 'card'], fawry: ['فوري', 'Fawry', 'receipt'], instapay: ['InstaPay', 'InstaPay', 'zap'], vodafone: ['فودافون كاش', 'Vodafone Cash', 'phone'], cash: ['نقدي', 'Cash', 'cash'], code: ['كود شحن', 'Top-up code', 'ticket'], wallet: ['المحفظة', 'Wallet', 'wallet'], bank: ['تحويل بنكي', 'Bank transfer', 'bank'], coupon: ['كوبون', 'Coupon', 'percent'] };
  UI.methodLabel = (m) => M[m] ? tt(M[m][0], M[m][1]) : m;
  UI.method = (m) => `<span class="row gap-6" style="display:inline-flex">${UI.icon(M[m] ? M[m][2] : 'card', '').replace('<svg', '<svg style="width:16px;height:16px;color:var(--muted)"')}${UI.methodLabel(m)}</span>`;
  UI.saleTypeLabel = (st) => ({ full: tt('كورس كامل', 'Full course'), monthly: tt('اشتراك شهري', 'Monthly subscription'), perLecture: tt('بالمحاضرة', 'Per lecture'), free: tt('مجاني', 'Free') }[st] || st);
  const LT = { video: ['video', 'فيديو', 'Video', '#EEF0FF', '#3B3FD8'], pdf: ['file-text', 'PDF / مرفق', 'PDF / File', '#FFF1E6', '#C2410C'], live: ['radio', 'حصة لايف', 'Live session', '#FEF2F2', '#C62828'], quiz: ['clipboard', 'امتحان', 'Quiz', '#ECFDF3', '#15803D'], assignment: ['edit', 'واجب', 'Assignment', '#F4EFFF', '#6D28D9'], text: ['file', 'نص', 'Text', '#F1F5F9', '#475569'] };
  UI.lessonIcon = (type) => { const x = LT[type] || LT.text; return `<span class="bl-ic" style="background:${x[3]};color:${x[4]}">${UI.icon(x[0])}</span>`; };
  UI.lessonTypeLabel = (type) => { const x = LT[type] || LT.text; return tt(x[1], x[2]); };
  UI.placeChip = (placeId) => { const p = DB.place(placeId); return `<span class="tag" style="white-space:nowrap"><span class="place-dot" style="background:${p.color}"></span>${L(p.name)}</span>`; };
  UI.attLabel = (v) => UI.statusLabel(v);

  // ---------------- small components ----------------
  UI.avatar = (name, color, size = '') => `<span class="avatar ${size}" style="background:${color || 'var(--primary)'}">${esc(App.initials(name))}</span>`;
  UI.stuAvatar = (s, size = '') => UI.avatar(s.name, s.color, size);
  UI.progress = (pct, tone = '') => `<div class="progress ${tone}"><span style="width:${Math.max(0, Math.min(100, pct || 0))}%"></span></div>`;
  UI.progressLine = (pct, tone = '') => `<div class="progress-line">${UI.progress(pct, tone)}<span class="num">${Math.round(pct || 0)}%</span></div>`;
  /** UI.stat({ label, value, sub, icon, tone:'warning'|'danger'|'success'|'teal', trend:+12, href }) */
  UI.stat = ({ label, value, sub, icon = 'chart', tone = '', trend, href }) => {
    const tr = trend == null ? '' : `<span class="${trend >= 0 ? 'trend-up' : 'trend-down'}">${trend >= 0 ? '▲' : '▼'} ${Math.abs(trend)}%</span> `;
    const inner = `<div class="stat-top"><span>${label}</span><span class="stat-ic">${UI.icon(icon)}</span></div><div class="stat-val">${value}</div>${(sub || tr) ? `<div class="stat-sub">${tr}${sub || ''}</div>` : ''}`;
    return href ? `<a class="stat tone-${tone}" href="${href}" style="text-decoration:none;color:inherit">${inner}</a>` : `<div class="stat tone-${tone}">${inner}</div>`;
  };
  /** UI.empty({ icon, title, text, action }) */
  UI.empty = ({ icon = 'search', title, text, action = '' } = {}) => `<div class="empty"><div class="empty-ic">${UI.icon(icon)}</div><h3>${title || t('common.noResults')}</h3><p>${text || t('common.noResultsText')}</p>${action}</div>`;
  /** UI.pageHead({ title, sub, actions, crumbs:[{label,href}] }) */
  UI.pageHead = ({ title, sub, actions = '', crumbs }) => `
    ${crumbs ? `<div class="breadcrumb">${crumbs.map((c, i) => (i ? `<span class="flip-ltr" style="display:inline-flex">${UI.icon('chevron-left')}</span>` : '') + (c.href ? `<a href="${c.href}">${c.label}</a>` : `<span>${c.label}</span>`)).join('')}</div>` : ''}
    <div class="page-head"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${actions ? `<div class="actions">${actions}</div>` : ''}</div>`;
  /** UI.tabs([{key,label,count,icon}], activeKey) → links that set ?tab=key on the current path */
  UI.tabs = (items, active, param = 'tab') => {
    const { path, query } = App.parse();
    return `<div class="tabs">${items.map(it => { const q = Object.assign({}, query, { [param]: it.key }); return `<a href="#${path}?${new URLSearchParams(q)}" class="${it.key === active ? 'active' : ''}">${it.icon ? UI.icon(it.icon) : ''}${it.label}${it.count != null ? `<span class="count">${it.count}</span>` : ''}</a>`; }).join('')}</div>`;
  };
  /** UI.seg([{key,label}], active, action) → segmented control; buttons fire data-action=action with data-key */
  UI.seg = (items, active, action) => `<div class="seg">${items.map(i => `<button class="${i.key === active ? 'active' : ''}" data-action="${action}" data-key="${i.key}">${i.label}</button>`).join('')}</div>`;
  /** UI.table({ cols:[{label, render:(row)=>html, cls, main:true}], rows, empty, rowHref:(row)=>'#/..', responsive:true }) */
  UI.table = ({ cols, rows, empty, rowHref, responsive = true, cls = '' }) => {
    if (!rows.length) return empty || UI.empty({});
    return `<div class="table-wrap"><table class="table ${responsive ? 'responsive' : ''} ${cls}"><thead><tr>${cols.map(c => `<th class="${c.cls || ''}">${c.label}</th>`).join('')}</tr></thead><tbody>${rows.map(r => {
      const href = rowHref ? rowHref(r) : null;
      return `<tr ${href ? `class="clickable" data-action="go" data-href="${href}"` : ''}>${cols.map(c => `<td class="${c.cls || ''} ${c.main ? 'cell-main' : ''}" data-label="${App.esc(String(c.label).replace(/<[^>]+>/g, ''))}">${c.render(r)}</td>`).join('')}</tr>`;
    }).join('')}</tbody></table></div>`;
  };
  UI.pagination = (shown, total) => `<div class="pagination"><span>${tt(`عرض ${shown} من ${total}`, `Showing ${shown} of ${total}`)}</span><div class="pages"><button class="active">1</button>${total > shown ? `<button data-action="toast" data-msg="${tt('الصفحات التالية في النسخة الكاملة', 'More pages in the full version')}">2</button>` : ''}</div></div>`;
  UI.alert = (type, title, text = '', actions = '') => `<div class="alert alert-${type}">${UI.icon({ info: 'info', warning: 'alert', danger: 'alert', success: 'check-circle', neutral: 'info' }[type])}<div><b>${title}</b>${text}</div>${actions ? `<div class="alert-actions">${actions}</div>` : ''}</div>`;
  UI.switch = (name, checked, attrs = '') => `<label class="switch"><input type="checkbox" name="${name}" ${checked ? 'checked' : ''} ${attrs}><span></span></label>`;
  UI.waBubble = (text, time = '') => `<div class="wa-bubble">${esc(text)}<span class="wa-time">${time || App.time('18:30')} ✓✓</span></div>`;

  // ---------------- math: renders $…$ segments ----------------
  const mathify = (src) => {
    let s = esc(src);
    const grp = '\\{([^{}]*(?:\\{[^{}]*\\}[^{}]*)*)\\}';
    for (let i = 0; i < 3; i++) s = s.replace(new RegExp('\\\\frac' + grp + grp, 'g'), '<span class="frac"><span>$1</span><span>$2</span></span>');
    s = s.replace(new RegExp('\\\\sqrt' + grp, 'g'), '√<span style="border-top:1px solid currentColor">$1</span>')
      .replace(/\\lim_\{([^}]*)\}/g, 'lim<sub>$1</sub>')
      .replace(/\\int/g, '∫').replace(/\\to/g, '→').replace(/\\infty/g, '∞').replace(/\\pi/g, 'π').replace(/\\theta/g, 'θ').replace(/\\cdot/g, '·').replace(/\\times/g, '×').replace(/\\le/g, '≤').replace(/\\ge/g, '≥').replace(/\\ne/g, '≠').replace(/\\pm/g, '±')
      .replace(/\\(sin|cos|tan|ln|log)/g, '<span style="font-style:normal">$1</span>').replace(/\\,/g, '&thinsp;')
      .replace(new RegExp('\\^' + grp, 'g'), '<sup>$1</sup>').replace(/\^(\w)/g, '<sup>$1</sup>')
      .replace(new RegExp('_' + grp, 'g'), '<sub>$1</sub>').replace(/_(\w)/g, '<sub>$1</sub>')
      .replace(/\\left|\\right/g, '').replace(/\\/g, '');
    return s;
  };
  /** UI.math("text with $x^2$ inline") → HTML with math spans */
  UI.math = (text) => String(L(text)).split(/(\$[^$]+\$)/g).map(part => part.startsWith('$') && part.endsWith('$') && part.length > 1 ? `<span class="math">${mathify(part.slice(1, -1))}</span>` : esc(part)).join('');

  // ---------------- pseudo QR ----------------
  UI.qr = (seedStr = 'x', size = 132) => {
    let h = 0; for (const ch of seedStr) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const cells = []; const finder = (r, c) => { const inF = (r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7; for (const [r0, c0] of [[0, 0], [0, 14], [14, 0]]) if (inF(r0, c0)) { const rr = r - r0, cc = c - c0; return (rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4)) ? 1 : 0; } return -1; };
    for (let r = 0; r < 21; r++) for (let c = 0; c < 21; c++) { const f = finder(r, c); let on; if (f >= 0) on = f; else { h = (h * 1103515245 + 12345) >>> 0; on = (h >> 16) & 1; } cells.push(`<i class="${on ? '' : 'o'}"></i>`); }
    return `<div class="qr" style="width:${size}px;height:${size}px">${cells.join('')}</div>`;
  };

  // ---------------- theming ----------------
  /** returns attributes string for a themed wrapper from a theme object {preset, primary, secondary, font} */
  UI.themeAttrs = (th) => `data-theme="${th.preset}" data-font="${th.font || 'plex'}" style="--brand:${th.primary};--brand-2:${th.secondary}"`;
  UI.courseCover = (c, extra = '') => `<div class="course-cover" style="background:linear-gradient(135deg,${c.cover[0]},${c.cover[1]})"><span class="cc-ic">${UI.icon(c.icon || 'book')}</span><span style="position:relative;z-index:1;font-size:15px;line-height:1.35">${esc(L(c.title))}</span>${extra}</div>`;
  UI.idCard = (s, tch) => `<div class="id-card"><div class="idc-top" style="background:linear-gradient(135deg,${tch.theme.primary},${tch.theme.secondary})"><span class="avatar" style="background:rgba(255,255,255,.2)">${esc(tch.initials)}</span><div><b style="display:block">${esc(L(tch.platform))}</b><small style="opacity:.85">${tt('كارنيه الطالب', 'Student card')}</small></div></div>
    <div class="idc-body">${UI.qr(s.card, 104)}<div class="col gap-4">${UI.stuAvatar(s)}<b>${esc(L(s.name))}</b><span class="muted small">${esc(L(s.grade))}</span><span class="mono small">${s.card}</span>${s.groups[0] ? `<span class="small">${esc(L(DB.group(s.groups[0]).name))}</span>` : ''}</div></div></div>`;
  UI.receiptImage = (r) => { const s = DB.student(r.studentId); return `<div class="receipt-img"><div class="row between mb-12"><b style="color:${r.method === 'instapay' ? '#5B21B6' : '#C62828'}">${r.method === 'instapay' ? 'InstaPay' : 'Vodafone Cash'}</b><span class="badge b-success no-dot">${tt('تمت العملية', 'Successful')}</span></div>
    <div class="text-center" style="padding:10px 0"><div class="muted small">${tt('المبلغ المحوّل', 'Amount sent')}</div><div style="font-size:26px;font-weight:800" class="num">${App.num(r.amount)} EGP</div></div>
    <dl class="kv small"><dt>${tt('من', 'From')}</dt><dd class="ltr">${esc(r.sender)}</dd><dt>${tt('إلى', 'To')}</dt><dd class="ltr">mr.ahmed@instapay</dd><dt>${tt('المرجع', 'Ref')}</dt><dd class="mono">${r.ref}</dd><dt>${tt('التاريخ', 'Date')}</dt><dd>${App.datetime(r.date)}</dd></dl>
    <div class="muted small text-center mt-12">${tt('صورة إيصال مرفوعة من الطالب (محاكاة)', 'Receipt screenshot uploaded by student (simulated)')} · ${esc(L(s.name))}</div></div>`; };

  // ---------------- charts (single-series, hover tooltips via data-tip) ----------------
  /** UI.barChart([{label, value, tip}], { height:220, format:(v)=>.., color }) */
  UI.barChart = (pts, { height = 220, format = App.num, color } = {}) => {
    const W = 640, H = height, padL = 46, padB = 28, padT = 12; const max = Math.max(1, ...pts.map(p => p.value)) * 1.1;
    const n = pts.length, bw = (W - padL - 10) / n, barW = Math.min(44, bw * .58);
    const ticks = 4; let g = '';
    for (let i = 0; i <= ticks; i++) { const y = padT + (H - padT - padB) * (1 - i / ticks); g += `<line class="grid-line" x1="${padL}" x2="${W - 4}" y1="${y}" y2="${y}"/><text class="axis-label" x="${padL - 8}" y="${y + 4}" text-anchor="end">${compact(max * i / ticks)}</text>`; }
    const rtl = App.lang === 'ar';
    pts.forEach((p, i) => {
      const idx = rtl ? n - 1 - i : i; const x = padL + bw * idx + (bw - barW) / 2; const h = (H - padT - padB) * (p.value / max); const y = H - padB - h; const r = Math.min(4, h / 2);
      const tip = esc(p.tip || `${p.label}: ${format(p.value)}`);
      g += `<path class="bar" style="${color ? 'fill:' + color : ''}" d="M${x},${H - padB} V${y + r} Q${x},${y} ${x + r},${y} H${x + barW - r} Q${x + barW},${y} ${x + barW},${y + r} V${H - padB} Z"/>`;
      g += `<rect class="hit" x="${padL + bw * idx}" y="${padT}" width="${bw}" height="${H - padT - padB}" data-tip="${tip}"/>`;
      g += `<text class="axis-label" x="${x + barW / 2}" y="${H - 8}" text-anchor="middle">${esc(p.label)}</text>`;
    });
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px">${g}</svg>`;
  };
  /** UI.lineChart([{label, value, tip}], { height, format }) */
  UI.lineChart = (pts, { height = 220, format = App.num } = {}) => {
    const W = 640, H = height, padL = 40, padB = 28, padT = 14; const max = Math.max(1, ...pts.map(p => p.value)) * 1.15; const n = pts.length;
    const rtl = App.lang === 'ar';
    const X = (i) => { const idx = rtl ? n - 1 - i : i; return padL + 10 + (W - padL - 30) * (n === 1 ? .5 : idx / (n - 1)); };
    const Y = (v) => padT + (H - padT - padB) * (1 - v / max);
    let g = ''; for (let i = 0; i <= 4; i++) { const y = padT + (H - padT - padB) * (1 - i / 4); g += `<line class="grid-line" x1="${padL}" x2="${W - 4}" y1="${y}" y2="${y}"/><text class="axis-label" x="${padL - 8}" y="${y + 4}" text-anchor="end">${compact(max * i / 4)}</text>`; }
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i)},${Y(p.value)}`).join(' ');
    g += `<path class="area" d="${d} L${X(n - 1)},${H - padB} L${X(0)},${H - padB} Z"/><path class="line" d="${d}"/>`;
    pts.forEach((p, i) => { g += `<circle class="dot" cx="${X(i)}" cy="${Y(p.value)}" r="4"/><rect class="hit" x="${X(i) - 18}" y="${padT}" width="36" height="${H - padT - padB}" data-tip="${esc(p.tip || `${p.label}: ${format(p.value)}`)}"/>`; if (n <= 12 || i % 2 === 0) g += `<text class="axis-label" x="${X(i)}" y="${H - 8}" text-anchor="middle">${esc(p.label)}</text>`; });
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px">${g}</svg>`;
  };
  /** UI.hbars([{label, value, display, color}]) — horizontal bars as HTML */
  UI.hbars = (items) => { const max = Math.max(1, ...items.map(i => i.value)); return `<div class="hbars">${items.map(i => `<div class="hbar-row"><span>${i.label}</span><div class="hbar-track"><span style="width:${i.value / max * 100}%;${i.color ? 'background:' + i.color : ''}"></span></div><b>${i.display ?? App.num(i.value)}</b></div>`).join('')}</div>`; };
  function compact(v) { v = Math.round(v); return v >= 1000 ? (Math.round(v / 100) / 10) + 'k' : String(v); }
  UI.monthLabel = (ym) => new Date(ym + '-01T00:00:00').toLocaleDateString(App.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { month: 'short' });

  // ---------------- page states ----------------
  UI.skeletonPage = () => `<div class="col gap-16" style="padding:4px 0"><div class="skeleton" style="height:34px;width:260px"></div><div class="grid-4">${'<div class="skeleton" style="height:108px"></div>'.repeat(4)}</div><div class="skeleton" style="height:280px"></div><div class="skeleton" style="height:180px"></div></div>`;
  UI.notFound = () => `<div class="state-page"><div class="state-box"><div class="state-ic" style="background:var(--primary-50);color:var(--primary)">${UI.icon('map')}</div><h1>${tt('الصفحة مش موجودة', 'Page not found')}</h1><p>${tt('الرابط ده مش جزء من الـ Prototype.', 'This link is not part of the prototype.')}</p><a class="btn btn-primary" href="#/demo">${tt('مركز العرض', 'Demo hub')}</a></div></div>`;
  UI.errorState = (e) => `<div class="state-page"><div class="state-box"><div class="state-ic" style="background:var(--danger-bg);color:var(--danger)">${UI.icon('alert')}</div><h1>${tt('حصلت مشكلة', 'Something went wrong')}</h1><p>${tt('حاول تاني بعد شوية.', 'Please try again.')}</p><button class="btn btn-outline" data-action="go" data-href="#/demo">${tt('رجوع', 'Back')}</button><pre class="small muted" style="text-align:start;white-space:pre-wrap;margin-top:16px">${esc(e && e.message)}</pre></div></div>`;

  // =========================================================
  // LAYOUTS
  // =========================================================
  const demoFab = () => `<a class="demo-fab" href="#/demo">${UI.icon('rocket')}<span>${tt('مركز العرض', 'Demo hub')}</span></a>`;
  const langBtn = (cls = 'icon-btn lang-btn') => `<button class="${cls}" data-action="lang" title="Language">${App.lang === 'ar' ? 'EN' : 'ع'}</button>`;
  UI.langBtn = langBtn; UI.demoFab = demoFab;

  // ---- bare (auth, onboarding, full-screen states)
  App.layouts.bare = (out) => `${out.html}${out.noLang ? '' : `<div style="position:fixed;top:14px;inset-inline-end:14px;z-index:30">${langBtn('btn btn-outline btn-sm')}</div>`}${demoFab()}`;

  // ---- teacher / center app shell
  const sbLink = (key, href, icon, label, active, badge, soft) => `<a class="sb-link ${active === key ? 'active' : ''}" href="${href}">${UI.icon(icon)}<span>${label}</span>${badge ? `<span class="sb-badge ${soft ? 'soft' : ''}">${badge}</span>` : ''}</a>`;
  const notifDropdown = () => {
    const items = App.state.notifications.slice(0, 6);
    return `<div class="dropdown hidden" id="dd-notif" style="width:360px;max-width:calc(100vw - 24px)"><div class="dd-head row between"><b>${tt('الإشعارات', 'Notifications')}</b><button class="link-btn small" data-action="mark-all-read">${tt('تحديد الكل كمقروء', 'Mark all read')}</button></div>
      ${items.map(n => `<button class="dd-item" data-action="open-notif" data-id="${n.id}" data-href="${n.link}" style="align-items:flex-start">${n.read ? '' : '<span style="width:8px;height:8px;border-radius:50%;background:var(--primary);flex:none;margin-top:8px"></span>'}<span style="${n.read ? 'color:var(--muted)' : ''}">${esc(L(n.text))}<small class="muted" style="display:block">${App.ago(n.at)}</small></span></button>`).join('')}
      <div class="dd-sep"></div><a href="#/t/notifications" class="text-center" style="justify-content:center;color:var(--primary);font-weight:600">${tt('كل الإشعارات', 'All notifications')}</a></div>`;
  };
  const wsDropdown = (current) => `<div class="dropdown hidden" id="dd-ws" style="min-width:280px">
      <div class="dd-head"><small class="muted">${tt('بدّل المساحة / الدور (للعرض)', 'Switch workspace / role (demo)')}</small></div>
      <a href="#/t/dashboard">${UI.icon('graduation')}<span class="grow">${esc(L(DB.me().platform))}<small class="muted" style="display:block">${tt('لوحة المدرس', 'Teacher dashboard')}</small></span>${current === 'teacher' ? UI.icon('check') : ''}</a>
      <a href="#/c/dashboard">${UI.icon('building')}<span class="grow">${esc(L(DB.center('c1').name))}<small class="muted" style="display:block">${tt('لوحة صاحب السنتر', 'Center owner dashboard')}</small></span>${current === 'center' ? UI.icon('check') : ''}</a>
      <a href="#/t/assistant">${UI.icon('scan')}<span class="grow">${tt('وضع المساعد (كريم)', 'Assistant mode (Karim)')}<small class="muted" style="display:block">${tt('موبايل — حضور وتحصيل', 'Mobile — attendance & cash')}</small></span></a>
      <a href="#/s/dashboard">${UI.icon('user')}<span class="grow">${tt('تجربة الطالب', 'Student experience')}<small class="muted" style="display:block">${esc(L(DB.currentStudent().name))}</small></span></a>
    </div>`;
  const topbar = (kind) => {
    const me = DB.me(); const unread = DB.unreadCount();
    const who = kind === 'center' ? { name: L(DB.center('c1').owner), sub: tt('صاحب السنتر', 'Center owner'), color: DB.center('c1').color } : { name: L(me.name), sub: tt('مالك المنصة', 'Owner'), color: me.theme.primary };
    return `<header class="topbar">
      <button class="icon-btn menu-toggle" data-action="toggle-sidebar" aria-label="menu">${UI.icon('menu')}</button>
      <div class="search">${UI.icon('search')}<input class="input" placeholder="${tt('ابحث عن طالب، كورس، عملية…', 'Search students, courses, transactions…')}" data-enter="global-search"></div>
      <div class="topbar-actions">
        <div style="position:relative"><button class="ws-switch" data-action="dd" data-dd="dd-ws">${UI.icon(kind === 'center' ? 'building' : 'graduation')}<span class="ws-label">${kind === 'center' ? esc(L(DB.center('c1').name)) : esc(L(me.platform))}</span>${UI.icon('chevron-down')}</button>${wsDropdown(kind)}</div>
        ${langBtn()}
        ${kind === 'teacher' ? `<div style="position:relative"><button class="icon-btn" data-action="dd" data-dd="dd-notif" aria-label="notifications">${UI.icon('bell')}${unread ? `<span class="dot">${unread}</span>` : ''}</button>${notifDropdown()}</div>` : ''}
        <div style="position:relative"><button class="profile-btn" data-action="dd" data-dd="dd-profile"><span class="avatar sm" style="background:${who.color}">${esc(App.initials(who.name))}</span><span class="pb-text"><b>${esc(who.name)}</b><small>${who.sub}</small></span></button>
          <div class="dropdown hidden" id="dd-profile">
            ${kind === 'teacher' ? `<a href="#/t/settings?tab=profile">${UI.icon('user')}${tt('الملف الشخصي', 'Profile')}</a><a href="#/t/settings?tab=plan">${UI.icon('card')}${tt('الخطة والفواتير', 'Plan & billing')}</a><a href="#/site/${me.slug}" target="_blank">${UI.icon('external')}${tt('موقعي العام', 'My public site')}</a>` : `<a href="#/center/alnour" target="_blank">${UI.icon('external')}${tt('موقع السنتر', 'Center website')}</a>`}
            <div class="dd-sep"></div><a href="#/">${UI.icon('logout')}${tt('تسجيل الخروج', 'Log out')}</a>
          </div></div>
      </div></header>`;
  };
  App.layouts.teacher = (out) => {
    const a = out.nav; const me = DB.me(); const pend = DB.pendingReceipts().length; const unread = DB.unreadCount();
    return `<div class="shell"><div class="sb-overlay" data-action="toggle-sidebar"></div><aside class="sidebar">
      <div class="sb-brand"><span class="logo" style="background:${me.theme.primary}">${esc(me.initials)}</span><div style="min-width:0"><b>${esc(L(me.platform))}</b><small class="ltr">${DB.siteUrl(me)}</small></div></div>
      <nav class="sb-nav">
        <div class="sb-group">${sbLink('dashboard', '#/t/dashboard', 'home', tt('الرئيسية', 'Dashboard'), a)}</div>
        <div class="sb-group"><div class="sb-group-title">${tt('التعليم', 'Teaching')}</div>
          ${sbLink('courses', '#/t/courses', 'book', tt('الكورسات', 'Courses'), a)}
          ${sbLink('exams', '#/t/exams', 'clipboard', tt('الامتحانات والواجبات', 'Exams & assignments'), a)}
          ${sbLink('questions', '#/t/questions', 'sigma', tt('بنك الأسئلة', 'Question bank'), a)}</div>
        <div class="sb-group"><div class="sb-group-title">${tt('الطلاب والمجموعات', 'Students & groups')}</div>
          ${sbLink('students', '#/t/students', 'users', tt('الطلاب', 'Students'), a, App.state.students.length, true)}
          ${sbLink('groups', '#/t/groups', 'calendar', tt('المجموعات والجدول', 'Groups & schedule'), a)}
          ${sbLink('attendance', '#/t/attendance', 'check-square', tt('الحضور', 'Attendance'), a)}
          ${sbLink('assistant', '#/t/assistant', 'scan', tt('وضع المساعد', 'Assistant mode'), a)}</div>
        <div class="sb-group"><div class="sb-group-title">${tt('الماليات', 'Money')}</div>
          ${sbLink('payments', '#/t/payments', 'wallet', tt('المدفوعات والأكواد', 'Payments & codes'), a, pend)}
          ${sbLink('reports', '#/t/reports', 'chart', tt('التقارير', 'Reports'), a)}</div>
        <div class="sb-group"><div class="sb-group-title">${tt('التواصل', 'Communication')}</div>
          ${sbLink('whatsapp', '#/t/whatsapp', 'whatsapp', tt('واتساب', 'WhatsApp'), a)}
          ${sbLink('notifications', '#/t/notifications', 'bell', tt('الإشعارات', 'Notifications'), a, unread, true)}</div>
        <div class="sb-group">${sbLink('settings', '#/t/settings', 'settings', tt('الإعدادات', 'Settings'), a)}
          <a class="sb-link" href="#/site/${me.slug}">${UI.icon('external')}<span>${tt('معاينة موقعي', 'View my site')}</span></a></div>
      </nav>
      <div class="sb-foot"><div class="plan-card"><b>${tt('الخطة الاحترافية — تجربة', 'Pro plan — trial')}</b>${tt(`باقي ${me.plan.trialDaysLeft} أيام`, `${me.plan.trialDaysLeft} days left`)}${UI.progress(100 - me.plan.trialDaysLeft / 14 * 100)}<a href="#/t/settings?tab=plan" style="color:#fff;font-weight:600;text-decoration:underline">${tt('اختر خطة', 'Choose a plan')}</a></div></div>
    </aside><div class="main">${topbar('teacher')}<main class="content">${out.html}</main></div></div>${demoFab()}`;
  };
  App.layouts.center = (out) => {
    const a = out.nav; const c = DB.center('c1'); const pendingShifts = App.state.shifts.filter(s => s.status === 'submitted' && s.place === 'c1').length;
    return `<div class="shell"><div class="sb-overlay" data-action="toggle-sidebar"></div><aside class="sidebar">
      <div class="sb-brand"><span class="logo" style="background:${c.color}">${UI.icon('building').replace('<svg', '<svg style="width:18px;height:18px"')}</span><div style="min-width:0"><b>${esc(L(c.name))}</b><small>${esc(L(c.area))}</small></div></div>
      <nav class="sb-nav">
        <div class="sb-group">${sbLink('c-dashboard', '#/c/dashboard', 'home', tt('الرئيسية', 'Dashboard'), a)}</div>
        <div class="sb-group"><div class="sb-group-title">${tt('الإدارة', 'Manage')}</div>
          ${sbLink('c-teachers', '#/c/teachers', 'graduation', tt('المدرسين', 'Teachers'), a, c.links.filter(l => l.status === 'pending').length || '', false)}
          ${sbLink('c-schedule', '#/c/schedule', 'calendar', tt('جدول القاعات', 'Rooms schedule'), a)}
          ${sbLink('c-attendance', '#/c/attendance', 'check-square', tt('الحضور اليوم', 'Today’s attendance'), a)}
          ${sbLink('c-staff', '#/c/staff', 'users', tt('الموظفين', 'Staff'), a)}</div>
        <div class="sb-group"><div class="sb-group-title">${tt('الماليات', 'Money')}</div>
          ${sbLink('c-settlement', '#/c/settlement', 'cash', tt('التحصيل والتسوية', 'Collections & settlement'), a, pendingShifts || '')}
          ${sbLink('c-codes', '#/c/codes', 'ticket', tt('الأكواد', 'Codes'), a)}</div>
        <div class="sb-group">${sbLink('c-site', '#/c/site', 'palette', tt('موقع السنتر', 'Center website'), a)}
          <a class="sb-link" href="#/center/${c.slug}">${UI.icon('external')}<span>${tt('معاينة موقع السنتر', 'View center site')}</span></a></div>
      </nav>
      <div class="sb-foot">${UI.alert('neutral', tt('حدود الرؤية', 'Visibility limits'), `<span class="small">${tt('السنتر يرى فقط مجموعات وطلاب وتحصيل ما يتم داخله.', 'The center only sees groups, students and payments that happen inside it.')}</span>`)}</div>
    </aside><div class="main">${topbar('center')}<main class="content">${out.html}</main></div></div>${demoFab()}`;
  };

  // ---- marketing
  App.layouts.marketing = (out) => `<header class="mk-header"><div class="inner">
      <a class="mk-logo" href="#/"><span class="mark">ف</span>${L(App.state.platform.name)}</a>
      <nav class="mk-nav"><a href="#/" data-action="scroll" data-to="features">${tt('المميزات', 'Features')}</a><a href="#/" data-action="scroll" data-to="how">${tt('إزاي بتشتغل', 'How it works')}</a><a href="#/" data-action="scroll" data-to="centers">${tt('للسناتر', 'For centers')}</a><a href="#/" data-action="scroll" data-to="pricing">${tt('الأسعار', 'Pricing')}</a><a href="#/" data-action="scroll" data-to="faq">${tt('أسئلة شائعة', 'FAQ')}</a></nav>
      <div class="row" style="margin-inline-start:auto">${langBtn()}<a class="btn btn-ghost" href="#/login">${tt('دخول', 'Log in')}</a><a class="btn btn-primary" href="#/signup">${tt('ابدأ مجانًا', 'Start free')}</a></div>
    </div></header><main>${out.html}</main>
    <footer class="mk-footer"><div class="mk-container"><div class="grid-4"><div><a class="mk-logo" href="#/" style="color:#fff"><span class="mark">ف</span>${L(App.state.platform.name)}</a><p class="mt-12 small">${tt('منصتك التعليمية باسمك — للمدرسين والسناتر في مصر.', 'Your teaching platform, under your name — for teachers and centers in Egypt.')}</p></div>
      <div class="col gap-6 small"><b style="color:#fff">${tt('المنتج', 'Product')}</b><a href="#/" data-action="scroll" data-to="features">${tt('المميزات', 'Features')}</a><a href="#/" data-action="scroll" data-to="pricing">${tt('الأسعار', 'Pricing')}</a><a href="#/demo">${tt('جرّب العرض', 'Try the demo')}</a></div>
      <div class="col gap-6 small"><b style="color:#fff">${tt('أمثلة', 'Examples')}</b><a href="#/site/ahmed">${tt('موقع أستاذ أحمد', 'Mr. Ahmed’s site')}</a><a href="#/center/alnour">${tt('موقع سنتر النور', 'Al-Nour Center site')}</a></div>
      <div class="col gap-6 small"><b style="color:#fff">${tt('تواصل', 'Contact')}</b><span>hello@fasl.demo</span><span class="ltr">0100 000 0000</span></div></div>
      <hr style="border-color:#1E293B"><p class="small mb-0">${tt('© 2026 فَصْل — Prototype للعرض فقط. كل البيانات وهمية.', '© 2026 Fasl — demo prototype. All data is fictional.')}</p></div></footer>${demoFab()}`;
  App.action('scroll', (el) => { if (!document.getElementById(el.dataset.to)) { App.go('#/'); setTimeout(() => { const t2 = document.getElementById(el.dataset.to); t2 && t2.scrollIntoView({ behavior: 'smooth' }); }, 400); return; } const target = document.getElementById(el.dataset.to); target && target.scrollIntoView({ behavior: 'smooth' }); });

  // ---- themed public site (teacher / center)
  /** out: { html, site:{ theme, name, sub, initials, home, links:[{key,href,label}], active, badge(html), cta:{href,label} } } */
  App.layouts.site = (out) => {
    const s = out.site;
    return `<div class="themed" ${UI.themeAttrs(s.theme)}>
      <header class="s-header"><div class="inner">
        <a class="s-logo" href="${s.home}"><span class="s-mark">${esc(s.initials)}</span><span class="s-logo-text">${esc(s.name)}${s.sub ? `<small>${s.sub}</small>` : ''}</span></a>
        ${s.badge || ''}
        <nav class="s-nav">${(s.links || []).map(l => `<a class="s-nav-link ${l.key === s.active ? 'active' : ''}" href="${l.href}">${l.label}</a>`).join('')}</nav>
        <div class="row" style="margin-inline-start:auto">${langBtn()}${s.cta ? `<a class="btn btn-brand" href="${s.cta.href}">${s.cta.label}</a>` : ''}</div>
      </div></header>
      ${out.html}
      <footer class="s-footer"><div class="s-container row between wrap"><span>© 2026 ${esc(s.name)}</span><span>${tt('مدعوم بواسطة', 'Powered by')} <a href="#/"><b>${L(App.state.platform.name)}</b></a></span></div></footer>
    </div>${demoFab()}`;
  };

  // ---- student app (themed with the student's teacher)
  App.layouts.student = (out) => {
    const tch = DB.teacher('t1'); const st = DB.currentStudent(); const a = out.nav;
    const links = [['s-dashboard', '#/s/dashboard', 'home', tt('الرئيسية', 'Home')], ['s-courses', '#/s/courses', 'book', tt('كورساتي', 'My courses')], ['s-exams', '#/s/exams', 'clipboard', tt('الامتحانات', 'Exams')], ['s-schedule', '#/s/schedule', 'calendar', tt('الجدول', 'Schedule')], ['s-payments', '#/s/payments', 'wallet', tt('المدفوعات', 'Payments')]];
    const unreadS = App.stUnread ? App.stUnread(st) : 0;
    return `<div class="themed" ${UI.themeAttrs(tch.theme)}>
      <header class="s-header"><div class="inner">
        <a class="s-logo" href="#/s/dashboard"><span class="s-mark">${esc(tch.initials)}</span><span class="s-logo-text">${esc(L(tch.platform))}</span></a>
        <nav class="s-nav">${links.map(l => `<a class="s-nav-link ${a === l[0] ? 'active' : ''}" href="${l[1]}">${UI.icon(l[2])}${l[3]}</a>`).join('')}</nav>
        <div class="row gap-6" style="margin-inline-start:auto">${langBtn()}
          <a class="icon-btn" href="#/s/notifications" aria-label="notifications">${UI.icon('bell')}${unreadS ? `<span class="dot">${unreadS}</span>` : ''}</a>
          <a href="#/s/profile" class="row gap-6" style="text-decoration:none;color:inherit"><span class="avatar sm" style="background:${st.color}">${esc(App.initials(st.name))}</span></a></div>
      </div></header>
      <main class="s-main"><div class="s-container">${out.html}</div></main>
      <nav class="s-bottom-nav">${links.map(l => `<a class="${a === l[0] ? 'active' : ''}" href="${l[1]}">${UI.icon(l[2])}${l[3]}</a>`).join('')}</nav>
    </div>${demoFab()}`;
  };
})();
