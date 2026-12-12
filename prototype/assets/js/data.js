/* =========================================================
   Fasl prototype — MOCK DATA (all fictional, demo only)
   "Today" in the prototype is fixed: Saturday 2026-12-12.
   Every number on every screen is computed from this data
   (via DB helpers at the bottom) so screens never contradict.
   ========================================================= */
(function () {
  const TODAY = '2026-12-12';

  // ---- deterministic PRNG so data is identical on every load
  let seed = 20261212;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const pad = (n, l = 2) => String(n).padStart(l, '0');
  const addDays = (iso, d) => { const x = new Date(iso + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + d); return x.toISOString().slice(0, 10); };
  const DOW = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

  const AV_COLORS = ['#3B3FD8', '#0E9F9A', '#D9480F', '#7C3AED', '#0369A1', '#BE185D', '#15803D', '#B45309', '#4338CA', '#0F766E'];

  // ======================= PLATFORM / TENANTS =======================
  const teachers = [
    {
      id: 't1', slug: 'ahmed', initials: 'أ',
      name: { ar: 'أستاذ أحمد حسن', en: 'Mr. Ahmed Hassan' },
      short: { ar: 'أ. أحمد', en: 'Mr. Ahmed' },
      subject: { ar: 'رياضيات', en: 'Mathematics' },
      platform: { ar: 'أكاديمية أستاذ أحمد', en: "Mr. Ahmed's Academy" },
      tagline: { ar: 'الرياضيات مش صعبة… لما تتشرح صح', en: 'Math is easy — when it is explained right' },
      bio: { ar: 'مدرس رياضيات للمرحلة الثانوية بخبرة 12 سنة. بشرح بأسلوب بسيط يعتمد على الفهم مش الحفظ، ومعايا أكتر من 1,800 طالب من القاهرة والجيزة.', en: 'High-school math teacher with 12 years of experience. I teach for understanding, not memorization — 1,800+ students across Cairo and Giza.' },
      phone: '01000000101', email: 'ahmed@demo.fasl', years: 12,
      theme: { preset: 'modern', primary: '#3B3FD8', secondary: '#0E9F9A', font: 'plex', sections: ['hero', 'courses', 'about', 'top', 'groups', 'reviews', 'faq', 'contact'] },
      places: ['online', 'c1', 'c2'],
      social: { facebook: 'fb.com/mr.ahmed.math', youtube: 'youtube.com/@mrahmedmath', whatsapp: '01000000101' },
      plan: { id: 'pro', trialDaysLeft: 9, students: 60, limit: 500 },
    },
    {
      id: 't2', slug: 'mona', initials: 'م',
      name: { ar: 'أستاذة منى إبراهيم', en: 'Ms. Mona Ibrahim' },
      short: { ar: 'أ. منى', en: 'Ms. Mona' },
      subject: { ar: 'كيمياء', en: 'Chemistry' },
      platform: { ar: 'كيمياء مع منى', en: 'Chemistry with Mona' },
      tagline: { ar: 'الكيمياء تجارب… مش معادلات وبس', en: 'Chemistry is experiments, not just equations' },
      bio: { ar: 'مدرسة كيمياء للصف الثاني والثالث الثانوي في سنتر النور.', en: 'Chemistry teacher for grades 11–12 at Al-Nour Center.' },
      phone: '01000000202', email: 'mona@demo.fasl', years: 8,
      theme: { preset: 'vivid', primary: '#059669', secondary: '#7C3AED', font: 'cairo', sections: ['hero', 'courses', 'about', 'groups', 'reviews', 'contact'] },
      places: ['c1'],
    },
    {
      id: 't3', slug: 'tarek', initials: 'ط',
      name: { ar: 'أستاذ طارق سليم', en: 'Mr. Tarek Selim' },
      short: { ar: 'أ. طارق', en: 'Mr. Tarek' },
      subject: { ar: 'فيزياء', en: 'Physics' },
      platform: { ar: 'فيزياء طارق سليم', en: 'Tarek Selim Physics' },
      tagline: { ar: 'افهم الفيزياء من الحياة', en: 'Physics, from everyday life' },
      bio: { ar: 'مدرس فيزياء للثانوية العامة.', en: 'Physics teacher for Thanaweya Amma.' },
      phone: '01000000303', email: 'tarek@demo.fasl', years: 15,
      theme: { preset: 'formal', primary: '#1E3A5F', secondary: '#C08A2E', font: 'tajawal', sections: ['hero', 'courses', 'about', 'contact'] },
      places: ['c1'],
    },
    {
      id: 't4', slug: 'nada', initials: 'ن',
      name: { ar: 'أستاذة ندى رمزي', en: 'Ms. Nada Ramzy' },
      short: { ar: 'أ. ندى', en: 'Ms. Nada' },
      subject: { ar: 'لغة إنجليزية', en: 'English' },
      platform: { ar: 'English with Nada', en: 'English with Nada' },
      tagline: { ar: 'Speak it, don\'t memorize it', en: "Speak it, don't memorize it" },
      bio: { ar: 'مدرسة لغة إنجليزية.', en: 'English teacher.' },
      phone: '01000000404', email: 'nada@demo.fasl', years: 6,
      theme: { preset: 'dark', primary: '#E11D48', secondary: '#F59E0B', font: 'plex', sections: ['hero', 'courses', 'contact'] },
      places: [],
    },
  ];

  const centers = [
    {
      id: 'c1', slug: 'alnour', color: '#D9480F', initials: 'ن',
      name: { ar: 'سنتر النور', en: 'Al-Nour Center' },
      area: { ar: 'مدينة نصر', en: 'Nasr City' },
      address: { ar: '15 شارع عباس العقاد، مدينة نصر، القاهرة', en: '15 Abbas El-Akkad St, Nasr City, Cairo' },
      owner: { ar: 'أ. سامح فؤاد', en: 'Mr. Sameh Fouad' },
      phone: '01000000900',
      rooms: [
        { id: 'r1', name: { ar: 'قاعة 1', en: 'Hall 1' }, cap: 60 },
        { id: 'r2', name: { ar: 'قاعة 2', en: 'Hall 2' }, cap: 40 },
        { id: 'r3', name: { ar: 'قاعة 3', en: 'Hall 3' }, cap: 25 },
      ],
      theme: { preset: 'formal', primary: '#B45309', secondary: '#1F2937', font: 'tajawal' },
      links: [
        { teacherId: 't1', status: 'active', since: '2025-09-01', deal: { type: 'percent', value: 20 }, collector: 'center' },
        { teacherId: 't2', status: 'active', since: '2024-09-01', deal: { type: 'percent', value: 25 }, collector: 'center' },
        { teacherId: 't3', status: 'active', since: '2023-09-01', deal: { type: 'rent', value: 900 }, collector: 'teacher' },
        { teacherId: 't4', status: 'pending', since: '2026-12-10', deal: { type: 'percent', value: 20 }, collector: 'center' },
      ],
    },
    {
      id: 'c2', slug: 'alawael', color: '#7C3AED', initials: 'أ',
      name: { ar: 'سنتر الأوائل', en: 'Al-Awael Center' },
      area: { ar: 'المعادي', en: 'Maadi' },
      address: { ar: '8 شارع 9، المعادي، القاهرة', en: '8 Road 9, Maadi, Cairo' },
      owner: { ar: 'أ. هشام عبد الله', en: 'Mr. Hesham Abdallah' },
      phone: '01000000901',
      rooms: [{ id: 'r1', name: { ar: 'القاعة الكبرى', en: 'Main Hall' }, cap: 50 }, { id: 'r2', name: { ar: 'قاعة ب', en: 'Hall B' }, cap: 30 }],
      theme: { preset: 'modern', primary: '#7C3AED', secondary: '#DB2777', font: 'plex' },
      links: [{ teacherId: 't1', status: 'active', since: '2026-02-01', deal: { type: 'perStudent', value: 50 }, collector: 'teacher' }],
    },
  ];

  const places = {
    online: { id: 'online', name: { ar: 'أونلاين', en: 'Online' }, color: '#0E9F9A' },
    c1: { id: 'c1', name: { ar: 'سنتر النور', en: 'Al-Nour Center' }, color: '#D9480F' },
    c2: { id: 'c2', name: { ar: 'سنتر الأوائل', en: 'Al-Awael Center' }, color: '#7C3AED' },
    lib: { id: 'lib', name: { ar: 'مكتبة الفجر', en: 'Al-Fajr Bookshop' }, color: '#64748B' },
  };

  // ======================= COURSES =======================
  const L = (ar, en) => ({ ar, en });
  const courses = [
    {
      id: 'co1', teacherId: 't1', status: 'published', created: '2026-08-20', saleType: 'full', price: 1200,
      title: L('رياضيات الصف الثالث الثانوي', 'Grade 12 Mathematics'),
      grade: L('الصف الثالث الثانوي', 'Grade 12'), subject: L('رياضيات', 'Mathematics'),
      desc: L('الكورس الكامل لمنهج الرياضيات البحتة للصف الثالث الثانوي: تفاضل، تكامل، وهندسة فراغية، مع امتحانات أسبوعية وملزمة لكل وحدة.', 'The full Grade 12 pure-math curriculum: calculus, integration and solid geometry, with weekly quizzes and a booklet per unit.'),
      cover: ['#3B3FD8', '#0E9F9A'], icon: 'sigma', availability: { start: '2026-09-01', end: '2027-06-30' }, hidden: false,
      modules: [
        { id: 'm1', title: L('الوحدة الأولى: التفاضل', 'Unit 1: Differentiation'), lessons: [
          { id: 'l1', type: 'video', title: L('مقدمة في النهايات', 'Introduction to limits'), dur: '24:10', free: true },
          { id: 'l2', type: 'video', title: L('قواعد الاشتقاق', 'Differentiation rules'), dur: '31:45' },
          { id: 'l3', type: 'video', title: L('مشتقة الدوال المثلثية', 'Derivatives of trig functions'), dur: '28:20' },
          { id: 'l4', type: 'pdf', title: L('ملزمة الوحدة الأولى', 'Unit 1 booklet'), size: '3.2 MB' },
          { id: 'l5', type: 'quiz', title: L('امتحان على الوحدة الأولى', 'Unit 1 exam'), examId: 'e1' },
        ] },
        { id: 'm2', title: L('الوحدة الثانية: التكامل', 'Unit 2: Integration'), lessons: [
          { id: 'l6', type: 'video', title: L('التكامل غير المحدد', 'Indefinite integrals'), dur: '35:02' },
          { id: 'l7', type: 'video', title: L('التكامل بالتعويض', 'Integration by substitution'), dur: '29:40' },
          { id: 'l8', type: 'live', title: L('حصة لايف: حل مسائل التكامل', 'Live: integration problem solving'), date: '2026-12-16T20:00' },
          { id: 'l9', type: 'assignment', title: L('واجب التكامل 1', 'Integration homework 1'), assignmentId: 'as1' },
          { id: 'l10', type: 'quiz', title: L('اختبار أسبوعي', 'Weekly quiz'), examId: 'e3' },
        ] },
        { id: 'm3', title: L('الوحدة الثالثة: الهندسة الفراغية', 'Unit 3: Solid geometry'), lessons: [
          { id: 'l11', type: 'video', title: L('المستقيمات والمستويات', 'Lines and planes'), dur: '26:30' },
          { id: 'l12', type: 'video', title: L('الزوايا الزوجية', 'Dihedral angles'), dur: '22:15' },
          { id: 'l13', type: 'pdf', title: L('ملزمة الهندسة الفراغية', 'Solid geometry booklet'), size: '2.4 MB' },
        ] },
      ],
    },
    {
      id: 'co2', teacherId: 't1', status: 'published', created: '2026-10-15', saleType: 'perLecture', price: 450, lecturePrice: 80,
      title: L('مراجعة التفاضل', 'Calculus Revision'),
      grade: L('الصف الثالث الثانوي', 'Grade 12'), subject: L('رياضيات', 'Mathematics'),
      desc: L('مراجعة مكثفة على التفاضل في 6 محاضرات. اشتري المراجعة كاملة أو كل محاضرة لوحدها.', 'Intensive calculus revision in 6 lectures — buy the full pack or single lectures.'),
      cover: ['#7C3AED', '#DB2777'], icon: 'zap', availability: { start: '2026-11-01', end: '2027-01-31' }, hidden: false,
      modules: [
        { id: 'm4', title: L('محاضرات المراجعة', 'Revision lectures'), lessons: [
          { id: 'l20', type: 'video', title: L('المحاضرة 1: النهايات والاتصال', 'Lecture 1: limits & continuity'), dur: '48:00', free: true, price: 80 },
          { id: 'l21', type: 'video', title: L('المحاضرة 2: الاشتقاق الضمني', 'Lecture 2: implicit differentiation'), dur: '52:10', price: 80 },
          { id: 'l22', type: 'video', title: L('المحاضرة 3: المعدلات الزمنية', 'Lecture 3: related rates'), dur: '45:30', price: 80 },
          { id: 'l23', type: 'video', title: L('المحاضرة 4: القيم العظمى والصغرى', 'Lecture 4: maxima & minima'), dur: '50:05', price: 80 },
          { id: 'l24', type: 'video', title: L('المحاضرة 5: رسم المنحنيات', 'Lecture 5: curve sketching'), dur: '47:40', price: 80 },
          { id: 'l25', type: 'quiz', title: L('امتحان مراجعة التفاضل', 'Calculus revision exam'), examId: 'e2' },
        ] },
      ],
    },
    {
      id: 'co3', teacherId: 't1', status: 'published', created: '2026-09-05', saleType: 'monthly', price: 300,
      title: L('تأسيس رياضيات', 'Math Foundations'),
      grade: L('الصف الأول الثانوي', 'Grade 10'), subject: L('رياضيات', 'Mathematics'),
      desc: L('اشتراك شهري لتأسيس الجبر وحساب المثلثات لطلاب أولى ثانوي.', 'Monthly subscription covering algebra and trigonometry foundations for Grade 10.'),
      cover: ['#0E9F9A', '#15803D'], icon: 'layers', availability: { start: '2026-09-01', end: '2027-06-30' }, hidden: false,
      modules: [
        { id: 'm5', title: L('شهر ديسمبر', 'December'), lessons: [
          { id: 'l30', type: 'video', title: L('المعادلات من الدرجة الثانية', 'Quadratic equations'), dur: '30:00', free: true },
          { id: 'l31', type: 'video', title: L('حساب المثلثات: الأساسيات', 'Trigonometry basics'), dur: '27:30' },
          { id: 'l32', type: 'pdf', title: L('تمارين ديسمبر', 'December exercises'), size: '1.1 MB' },
        ] },
      ],
    },
    {
      id: 'co4', teacherId: 't1', status: 'draft', created: '2026-12-08', saleType: 'full', price: 350,
      title: L('الهندسة الفراغية — مراجعة نهائية', 'Solid Geometry — Final Revision'),
      grade: L('الصف الثالث الثانوي', 'Grade 12'), subject: L('رياضيات', 'Mathematics'),
      desc: L('مسودة: مراجعة نهائية قبل امتحانات آخر السنة.', 'Draft: final revision before end-of-year exams.'),
      cover: ['#B45309', '#DC2626'], icon: 'box', availability: { start: '2027-04-01', end: '2027-06-30' }, hidden: true,
      modules: [{ id: 'm6', title: L('الوحدة الأولى', 'Unit 1'), lessons: [{ id: 'l40', type: 'video', title: L('مقدمة', 'Introduction'), dur: '10:00' }] }],
    },
    {
      id: 'co5', teacherId: 't1', status: 'archived', created: '2025-09-01', saleType: 'full', price: 900,
      title: L('رياضيات 2 ث — الترم الأول 2025', 'Grade 11 Math — Term 1 2025'),
      grade: L('الصف الثاني الثانوي', 'Grade 11'), subject: L('رياضيات', 'Mathematics'),
      desc: L('كورس العام الماضي (مؤرشف).', "Last year's course (archived)."),
      cover: ['#475569', '#94A3B8'], icon: 'archive', availability: { start: '2025-09-01', end: '2026-01-31' }, hidden: true,
      modules: [],
    },
  ];

  // ======================= TEAM =======================
  const team = [
    { id: 'a1', name: L('كريم سعيد', 'Karim Saeed'), phone: '01000000111', role: 'assistant', scope: 'teacher', teacherId: 't1', places: ['c1', 'c2'], status: 'active',
      perms: { attendance: true, cash: true, receipts: true, codes: true, addStudents: true, grades: false, whatsapp: true, finance: false } },
    { id: 'a2', name: L('هالة مصطفى', 'Hala Mostafa'), phone: '01000000112', role: 'centerStaff', scope: 'center', centerId: 'c1', places: ['c1'], status: 'active',
      perms: { attendance: true, cash: true, receipts: false, codes: true, addStudents: true, grades: false, whatsapp: false, finance: false } },
    { id: 'a3', name: L('مروان عادل', 'Marwan Adel'), phone: '01000000113', role: 'assistant', scope: 'teacher', teacherId: 't1', places: ['online'], status: 'invited',
      perms: { attendance: false, cash: false, receipts: true, codes: false, addStudents: true, grades: true, whatsapp: true, finance: false } },
  ];

  // ======================= GROUPS =======================
  const groups = [
    { id: 'g1', teacherId: 't1', courseId: 'co1', place: 'c1', roomId: 'r1', name: L('مجموعة السبت 4 م', 'Saturday 4 PM'), slots: [{ day: 'sat', time: '16:00', dur: 120 }, { day: 'tue', time: '18:00', dur: 120 }], capacity: 60, assistantId: 'a1' },
    { id: 'g2', teacherId: 't1', courseId: 'co1', place: 'c2', roomId: 'r1', name: L('مجموعة الإثنين 6 م', 'Monday 6 PM'), slots: [{ day: 'mon', time: '18:00', dur: 120 }], capacity: 50, assistantId: 'a1' },
    { id: 'g3', teacherId: 't1', courseId: 'co2', place: 'online', roomId: null, name: L('لايف الأربعاء 8 م', 'Wednesday live 8 PM'), slots: [{ day: 'wed', time: '20:00', dur: 90 }], capacity: 200, assistantId: 'a3' },
    { id: 'g4', teacherId: 't1', courseId: 'co3', place: 'c1', roomId: 'r3', name: L('تأسيس — الأحد 2 م', 'Foundations — Sunday 2 PM'), slots: [{ day: 'sun', time: '14:00', dur: 90 }], capacity: 25, assistantId: 'a1' },
    // other teachers at Al-Nour (visible only in center views)
    { id: 'g5', teacherId: 't2', courseId: null, place: 'c1', roomId: 'r2', name: L('كيمياء 3 ث — السبت 4 م', 'Chemistry G12 — Sat 4 PM'), slots: [{ day: 'sat', time: '16:00', dur: 120 }, { day: 'wed', time: '16:00', dur: 120 }], capacity: 40, extStudents: 34 },
    { id: 'g6', teacherId: 't3', courseId: null, place: 'c1', roomId: 'r1', name: L('فيزياء 3 ث — الأحد 6 م', 'Physics G12 — Sun 6 PM'), slots: [{ day: 'sun', time: '18:00', dur: 120 }, { day: 'thu', time: '18:00', dur: 120 }], capacity: 60, extStudents: 52 },
    { id: 'g7', teacherId: 't2', courseId: null, place: 'c1', roomId: 'r1', name: L('كيمياء 2 ث — الثلاثاء 6 م', 'Chemistry G11 — Tue 6 PM'), slots: [{ day: 'tue', time: '18:00', dur: 90 }], capacity: 40, extStudents: 21 },
  ];
  // note: g7 deliberately conflicts with g1's Tuesday slot in Hall 1 → shows the conflict warning in center schedule.

  // ======================= STUDENTS =======================
  const fixedStudents = [
    { id: 's1', name: L('محمد علي', 'Mohamed Ali'), g: 'm', phone: '01012345671', place: 'c1', groups: ['g1'], enr: [['co1', 'code'], ['co2', 'paid']], progress: [68, 40], joined: '2026-09-03', parent: L('الأب', 'Father') },
    { id: 's2', name: L('سارة محمود', 'Sara Mahmoud'), g: 'f', phone: '01012345672', place: 'online', groups: [], enr: [['co1', 'pendingReceipt']], progress: [12], joined: '2026-12-09', parent: L('الأم', 'Mother') },
    { id: 's3', name: L('يوسف أحمد', 'Youssef Ahmed'), g: 'm', phone: '01012345673', place: 'c1', groups: ['g1'], enr: [['co1', 'partial']], progress: [55], joined: '2026-09-05', parent: L('الأب', 'Father') },
    { id: 's4', name: L('منة خالد', 'Menna Khaled'), g: 'f', phone: '01012345674', place: 'online', groups: [], enr: [['co2', 'refunded']], progress: [5], joined: '2026-11-02', parent: L('الأم', 'Mother') },
    { id: 's5', name: L('عمر طارق', 'Omar Tarek'), g: 'm', phone: '01012345675', place: 'c2', groups: ['g2'], enr: [['co1', 'paid']], progress: [81], joined: '2026-09-07', parent: L('الأب', 'Father') },
    { id: 's6', name: L('نور الهدى سامي', 'Nour El-Hoda Samy'), g: 'f', phone: '01012345676', place: 'online', groups: ['g3'], enr: [['co2', 'paid'], ['co1', 'paid']], progress: [92, 74], joined: '2026-09-10', parent: L('الأم', 'Mother') },
    { id: 's7', name: L('عبد الرحمن مصطفى', 'Abdelrahman Mostafa'), g: 'm', phone: '01012345677', place: 'online', groups: ['g3'], enr: [['co2', 'pendingReceiptMismatch']], progress: [20], joined: '2026-12-01', parent: L('الأب', 'Father') },
    { id: 's8', name: L('مريم حسام', 'Mariam Hossam'), g: 'f', phone: '01012345678', place: 'c1', groups: ['g4'], enr: [['co3', 'paid']], progress: [60], joined: '2026-09-12', parent: L('الأم', 'Mother') },
    { id: 's9', name: L('زياد شريف', 'Ziad Sherif'), g: 'm', phone: '01012345679', place: 'c1', groups: ['g4'], enr: [['co3', 'pendingReceiptDup']], progress: [33], joined: '2026-10-01', parent: L('الأب', 'Father') },
    { id: 's10', name: L('حبيبة عادل', 'Habiba Adel'), g: 'f', phone: '01012345680', place: 'c2', groups: ['g2'], enr: [['co1', 'unpaid']], progress: [18], joined: '2026-11-20', parent: L('الأم', 'Mother'), status: 'suspended' },
  ];
  const firstM = ['أحمد', 'محمود', 'مصطفى', 'إياد', 'آدم', 'مالك', 'سيف', 'حمزة', 'علي', 'كريم', 'يحيى', 'عمرو', 'خالد', 'بلال', 'أنس', 'مازن'];
  const firstMen = ['Ahmed', 'Mahmoud', 'Mostafa', 'Eyad', 'Adam', 'Malek', 'Seif', 'Hamza', 'Ali', 'Karim', 'Yehia', 'Amr', 'Khaled', 'Belal', 'Anas', 'Mazen'];
  const firstF = ['فرح', 'لينا', 'جنى', 'ملك', 'روان', 'سلمى', 'هنا', 'رحمة', 'ندى', 'شهد', 'تسنيم', 'آية', 'دينا', 'ياسمين'];
  const firstFen = ['Farah', 'Lina', 'Jana', 'Malak', 'Rawan', 'Salma', 'Hana', 'Rahma', 'Nada', 'Shahd', 'Tasneem', 'Aya', 'Dina', 'Yasmin'];
  const lastN = ['إبراهيم', 'حسن', 'عبد العزيز', 'فتحي', 'رضا', 'سعيد', 'منصور', 'جمال', 'نبيل', 'الشافعي', 'عثمان', 'فوزي', 'كمال', 'السيد'];
  const lastNen = ['Ibrahim', 'Hassan', 'Abdelaziz', 'Fathy', 'Reda', 'Saeed', 'Mansour', 'Gamal', 'Nabil', 'El-Shafei', 'Osman', 'Fawzy', 'Kamal', 'El-Sayed'];

  const genStudents = [];
  for (let i = 11; i <= 60; i++) {
    const g = rnd() < 0.5 ? 'm' : 'f';
    const fi = Math.floor(rnd() * (g === 'm' ? firstM.length : firstF.length));
    const li = Math.floor(rnd() * lastN.length);
    const r = rnd();
    let place, groupsArr, enr;
    if (r < 0.36) { place = 'c1'; groupsArr = ['g1']; enr = [['co1', null]]; }
    else if (r < 0.52) { place = 'c2'; groupsArr = ['g2']; enr = [['co1', null]]; }
    else if (r < 0.62) { place = 'c1'; groupsArr = ['g4']; enr = [['co3', null]]; }
    else if (r < 0.82) { place = 'online'; groupsArr = rnd() < 0.5 ? ['g3'] : []; enr = [['co2', null]]; }
    else { place = 'online'; groupsArr = []; enr = [['co1', null]]; if (rnd() < 0.4) enr.push(['co2', null]); }
    enr = enr.map(([c]) => { const x = rnd(); return [c, x < 0.74 ? (place === 'online' ? 'paid' : (rnd() < .5 ? 'code' : 'cash')) : x < 0.86 ? 'partial' : x < 0.95 ? 'unpaid' : 'paid']; });
    const joinOffset = Math.floor(rnd() * 100);
    genStudents.push({
      id: 's' + i,
      name: { ar: (g === 'm' ? firstM[fi] : firstF[fi]) + ' ' + lastN[li], en: (g === 'm' ? firstMen[fi] : firstFen[fi]) + ' ' + lastNen[li] },
      g, phone: '0101234' + pad(5600 + i, 4), place, groups: groupsArr, enr,
      progress: enr.map(() => Math.floor(10 + rnd() * 85)),
      joined: addDays('2026-09-01', joinOffset), parent: g === 'm' ? L('الأب', 'Father') : L('الأم', 'Mother'),
      status: rnd() < 0.05 ? 'suspended' : 'active',
    });
  }

  const allSeeds = fixedStudents.concat(genStudents);
  const coursesById = Object.fromEntries(courses.map(c => [c.id, c]));
  const students = [];
  const transactions = [];
  const receipts = [];
  let txn = 10100;
  const methodFor = (place, kind) => {
    if (kind === 'code') return 'code';
    if (kind === 'cash') return 'cash';
    if (place === 'online') return pick(['card', 'fawry', 'instapay', 'vodafone', 'wallet', 'card']);
    return pick(['cash', 'cash', 'instapay', 'code']);
  };
  const byFor = (place, method) => (method === 'cash' || method === 'code') && place !== 'online' ? (place === 'c1' && rnd() < .3 ? 'a2' : 'a1') : (method === 'instapay' || method === 'vodafone') ? 'a1' : 'system';
  const time = () => pad(10 + Math.floor(rnd() * 11)) + ':' + pad(Math.floor(rnd() * 60));

  allSeeds.forEach((s, idx) => {
    const enrollments = s.enr.map(([courseId], k) => {
      const c = coursesById[courseId];
      const since = s.joined > c.availability.start ? s.joined : c.availability.start;
      const expires = c.saleType === 'monthly' ? '2026-12-31' : c.availability.end;
      const lessonsAll = c.modules.flatMap(m => m.lessons);
      const doneN = Math.round(lessonsAll.length * (s.progress[k] || 0) / 100);
      return { courseId, since, expires, progress: s.progress[k] || 0, done: lessonsAll.slice(0, doneN).map(l => l.id), lastLesson: (lessonsAll[Math.max(0, doneN - 1)] || {}).id };
    });
    const lastActiveDaysAgo = s.status === 'suspended' ? 24 : idx < 10 ? Math.floor(rnd() * 3) : Math.floor(rnd() * 20);
    students.push({
      id: s.id, name: s.name, gender: s.g, phone: s.phone,
      email: s.name.en.toLowerCase().replace(/[^a-z]+/g, '.').replace(/\.$/, '') + '@mail.demo',
      parent: { phone: '0122' + s.phone.slice(4), relation: s.parent },
      grade: coursesById[s.enr[0][0]].grade, place: s.place, groups: s.groups, status: s.status || 'active',
      joined: s.joined, lastActive: addDays(TODAY, -lastActiveDaysAgo) + 'T' + time(),
      enrollments, color: AV_COLORS[idx % AV_COLORS.length],
      notes: [], wallet: 0, walletMoves: [],
      devices: [], card: 'FSL-' + (4100 + idx),
    });

    // ---- payments per enrollment
    s.enr.forEach(([courseId, kind], k) => {
      const c = coursesById[courseId];
      const price = c.saleType === 'monthly' ? c.price : c.price;
      const since = enrollments[k].since;
      const date = (d) => (d > TODAY ? TODAY : d) + 'T' + time();
      const mk = (o) => { const tx = Object.assign({ id: 'TX-' + (++txn), studentId: s.id, courseId, place: s.place, currency: 'EGP' }, o); transactions.push(tx); return tx; };
      if (kind === 'paid' || kind === 'code' || kind === 'cash') {
        const method = methodFor(s.place, kind);
        if (c.saleType === 'monthly') {
          // one payment per month since joined
          let m = since.slice(0, 7);
          while (m <= TODAY.slice(0, 7)) { mk({ amount: price, method, status: 'paid', date: date(m + '-0' + (1 + Math.floor(rnd() * 5))), by: byFor(s.place, method), period: m }); const d = new Date(m + '-01T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() + 1); m = d.toISOString().slice(0, 7); }
        } else {
          mk({ amount: price, method, status: 'paid', date: date(addDays(since, Math.floor(rnd() * 4))), by: byFor(s.place, method) });
        }
      } else if (kind === 'partial') {
        const method = s.place === 'online' ? 'instapay' : 'cash';
        const first = c.saleType === 'monthly' ? Math.round(price / 2) : Math.round(price / 2 / 50) * 50;
        mk({ amount: first, method, status: 'paid', date: date(addDays(since, 1)), by: byFor(s.place, method), note: L('دفعة أولى', 'First instalment') });
      } else if (kind === 'unpaid') {
        if (rnd() < 0.5 || s.id === 's10') mk({ amount: price, method: 'card', status: 'failed', date: date(addDays(since, 1)), by: 'system', note: L('رفض البطاقة من البنك', 'Card declined by bank') });
      } else if (kind === 'refunded') {
        mk({ amount: price, method: 'card', status: 'paid', date: '2026-11-02T19:12', by: 'system' });
        mk({ amount: price, method: 'card', status: 'refunded', date: '2026-11-06T12:30', by: 't1', note: L('استرداد خلال 7 أيام — الطالبة غيّرت المدرس', 'Refunded within 7 days — student changed teacher') });
      } else if (kind && kind.startsWith('pendingReceipt')) {
        if (kind === 'pendingReceiptDup') {
          mk({ amount: price, method: 'cash', status: 'paid', date: '2026-10-02T15:20', by: 'a1', period: '2026-10' });
          mk({ amount: price, method: 'instapay', status: 'paid', date: '2026-11-03T11:20', by: 'a1', period: '2026-11', receiptId: 'RC-296' });
        }
        const amt = kind === 'pendingReceiptMismatch' ? 400 : price;
        const method = kind === 'pendingReceiptMismatch' ? 'vodafone' : 'instapay';
        const tx = mk({ amount: amt, method, status: 'pending', date: kind === 'pendingReceipt' ? '2026-12-11T21:14' : kind === 'pendingReceiptDup' ? '2026-12-12T08:05' : '2026-12-10T16:48', by: 'student' });
        receipts.push({
          id: 'RC-' + (300 + receipts.length + 1), txId: tx.id, studentId: s.id, courseId, amount: amt, expected: price, method,
          sender: kind === 'pendingReceipt' ? 'SARA MAHMOUD M' : kind === 'pendingReceiptDup' ? 'SHERIF ZIAD' : '0101234 5677',
          ref: kind === 'pendingReceipt' ? 'IPN-88412093' : kind === 'pendingReceiptDup' ? 'IPN-77120456' : 'VC-55120931',
          date: tx.date, status: 'pending', duplicateOf: kind === 'pendingReceiptDup' ? 'RC-296' : null,
        });
      }
    });
  });
  // a couple of historical (already reviewed) receipts for the log
  receipts.push({ id: 'RC-296', txId: null, studentId: 's9', courseId: 'co3', amount: 300, expected: 300, method: 'instapay', sender: 'SHERIF ZIAD', ref: 'IPN-77120456', date: '2026-11-03T09:10', status: 'approved', reviewedBy: 'a1', reviewedAt: '2026-11-03T11:20' });
  receipts.push({ id: 'RC-291', txId: null, studentId: 's12', courseId: 'co2', amount: 300, expected: 450, method: 'vodafone', sender: '0101234 5612', ref: 'VC-44012112', date: '2026-10-28T13:02', status: 'rejected', reason: L('المبلغ أقل من المطلوب', 'Amount lower than required'), reviewedBy: 't1', reviewedAt: '2026-10-28T15:40' });

  transactions.sort((a, b) => b.date.localeCompare(a.date));

  // ---- the hero student s1 extras
  const s1 = students[0];
  s1.wallet = 150;
  s1.walletMoves = [
    { date: '2026-11-15T18:20', type: 'topup', amount: 200, method: 'code', ref: 'FSL-W7Q2-K9PD', note: L('شحن بكود — مكتبة الفجر', 'Top-up by code — Al-Fajr Bookshop') },
    { date: '2026-11-20T21:05', type: 'purchase', amount: -80, ref: 'l21', note: L('شراء المحاضرة 2 — مراجعة التفاضل', 'Bought lecture 2 — Calculus revision') },
    { date: '2026-12-01T10:00', type: 'topup', amount: 30, method: 'cash', note: L('شحن نقدي — سنتر النور', 'Cash top-up — Al-Nour Center') },
  ];
  s1.devices = [
    { id: 'd1', name: 'Samsung Galaxy A54', type: 'mobile', os: 'Android 14', browser: 'Chrome', city: L('القاهرة', 'Cairo'), last: TODAY + 'T09:40', current: true, since: '2026-09-03' },
    { id: 'd2', name: 'Lenovo IdeaPad', type: 'laptop', os: 'Windows 11', browser: 'Edge', city: L('القاهرة', 'Cairo'), last: '2026-12-10T22:15', current: false, since: '2026-09-20' },
  ];
  s1.notes = [
    { date: '2026-11-30', by: 't1', text: L('مستواه اتحسن جدًا في الاشتقاق. محتاج تركيز في مسائل المعدلات.', 'Big improvement in differentiation. Needs work on related-rates problems.') },
    { date: '2026-10-12', by: 'a1', text: L('ولي الأمر اتصل وطلب تقرير شهري.', 'Parent called asking for a monthly report.') },
  ];
  students.forEach(s => { if (!s.devices.length) s.devices = [{ id: 'd1', name: pick(['iPhone 13', 'Oppo A78', 'Xiaomi Redmi Note 12', 'Samsung Galaxy A34', 'Realme 11']), type: 'mobile', os: '', browser: 'Chrome', city: L('القاهرة', 'Cairo'), last: s.lastActive, current: true, since: s.joined }]; });
  students[2].devices.push({ id: 'd2', name: 'iPad 9', type: 'tablet', os: 'iPadOS 17', browser: 'Safari', city: L('الجيزة', 'Giza'), last: '2026-12-11T23:50', current: false, since: '2026-12-11', flagged: true });

  // ======================= SESSIONS & ATTENDANCE =======================
  const sessions = [];
  const START = '2026-11-14', END = '2026-12-31';
  const auditLog = [];
  for (let d = START; d <= END; d = addDays(d, 1)) {
    const dow = DOW[new Date(d + 'T00:00:00Z').getUTCDay()];
    groups.forEach(g => g.slots.forEach(sl => {
      if (sl.day !== dow) return;
      const id = 'ss-' + g.id + '-' + d;
      const isPast = d < TODAY;
      let status = isPast ? 'completed' : 'scheduled';
      if (g.id === 'g2' && d === '2026-11-30') status = 'cancelled';
      if (g.id === 'g4' && d === '2026-12-20') status = 'cancelled';
      const ses = { id, groupId: g.id, teacherId: g.teacherId, place: g.place, roomId: g.roomId, date: d, time: sl.time, dur: sl.dur, status, attendance: {}, topic: null };
      sessions.push(ses);
    }));
  }
  const topics = [L('مقدمة في النهايات', 'Intro to limits'), L('قواعد الاشتقاق', 'Differentiation rules'), L('مشتقة الدوال المثلثية', 'Trig derivatives'), L('مراجعة الوحدة الأولى', 'Unit 1 review'), L('التكامل غير المحدد', 'Indefinite integrals'), L('التكامل بالتعويض', 'Substitution'), L('حل امتحانات', 'Exam practice'), L('المستقيمات والمستويات', 'Lines & planes')];
  const groupStudents = (gid) => students.filter(s => s.groups.includes(gid));
  sessions.filter(s => s.teacherId === 't1').forEach((ses, i) => {
    ses.topic = topics[i % topics.length];
    if (ses.status !== 'completed') return;
    groupStudents(ses.groupId).forEach(st => {
      const x = rnd();
      const weak = st.id === 's10' || st.id === 's3' || (ses.groupId === 'g2' && ses.date >= '2026-12-05');
      ses.attendance[st.id] = weak ? (x < .55 ? 'present' : x < .8 ? 'absent' : 'late') : (x < .84 ? 'present' : x < .91 ? 'late' : x < .97 ? 'absent' : 'excused');
    });
    if (ses.attendance.s1) ses.attendance.s1 = i % 9 === 4 ? 'late' : 'present';
  });
  // one edited record for the audit trail
  const editSes = sessions.find(s => s.groupId === 'g1' && s.date === '2026-12-08');
  if (editSes) {
    editSes.attendance.s3 = 'excused';
    auditLog.push({ at: '2026-12-08T20:41', by: 'a1', sessionId: editSes.id, studentId: 's3', from: 'absent', to: 'excused', note: L('أحضر عذر طبي', 'Brought a medical note') });
  }
  auditLog.push({ at: '2026-12-09T18:05', by: 't1', sessionId: 'ss-g2-2026-12-07', studentId: 's5', from: 'absent', to: 'late', note: L('وصل بعد 25 دقيقة', 'Arrived 25 min late') });

  // ======================= QUESTION BANK & EXAMS =======================
  const qb = [
    { id: 'q1', unit: 'u1', type: 'mcq', diff: 'easy', marks: 2, text: L('إذا كانت $f(x)=x^3$ فإن $f\'(x)$ تساوي:', 'If $f(x)=x^3$, then $f\'(x)$ equals:'), options: ['$3x^2$', '$x^2$', '$3x$', '$x^3/3$'], correct: 0 },
    { id: 'q2', unit: 'u1', type: 'mcq', diff: 'medium', marks: 2, text: L('$\\lim_{x\\to0} \\frac{\\sin 3x}{x}$ تساوي:', '$\\lim_{x\\to0} \\frac{\\sin 3x}{x}$ equals:'), options: ['0', '1', '3', '$\\frac{1}{3}$'], correct: 2 },
    { id: 'q3', unit: 'u1', type: 'tf', diff: 'easy', marks: 1, text: L('مشتقة الدالة الثابتة تساوي صفر.', 'The derivative of a constant function is zero.'), correct: true },
    { id: 'q4', unit: 'u1', type: 'mcq', diff: 'hard', marks: 3, text: L('إذا كان $y=\\sin^2 x$ فإن $\\frac{dy}{dx}$ =', 'If $y=\\sin^2 x$ then $\\frac{dy}{dx}$ ='), options: ['$2\\sin x$', '$\\sin 2x$', '$2\\cos x$', '$\\cos^2 x$'], correct: 1 },
    { id: 'q5', unit: 'u1', type: 'short', diff: 'medium', marks: 2, text: L('أوجد ميل المماس للمنحنى $y=x^2+3x$ عند $x=1$', 'Find the slope of the tangent to $y=x^2+3x$ at $x=1$'), answer: '5' },
    { id: 'q6', unit: 'u1', type: 'essay', diff: 'hard', marks: 5, text: L('أثبت أن الدالة $f(x)=x^3-3x$ لها قيمة عظمى محلية عند $x=-1$ ووضح خطوات الحل.', 'Prove that $f(x)=x^3-3x$ has a local maximum at $x=-1$; show your steps.'), image: 'curve' },
    { id: 'q7', unit: 'u2', type: 'mcq', diff: 'easy', marks: 2, text: L('$\\int 2x\\,dx$ =', '$\\int 2x\\,dx$ ='), options: ['$x^2+c$', '$2x^2+c$', '$x+c$', '$2+c$'], correct: 0 },
    { id: 'q8', unit: 'u2', type: 'mcq', diff: 'medium', marks: 2, text: L('$\\int \\cos x\\,dx$ =', '$\\int \\cos x\\,dx$ ='), options: ['$-\\sin x+c$', '$\\sin x+c$', '$\\cos x+c$', '$-\\cos x+c$'], correct: 1 },
    { id: 'q9', unit: 'u2', type: 'tf', diff: 'medium', marks: 1, text: L('$\\int \\frac{1}{x}dx = \\ln|x| + c$', '$\\int \\frac{1}{x}dx = \\ln|x| + c$'), correct: true },
    { id: 'q10', unit: 'u2', type: 'essay', diff: 'hard', marks: 5, text: L('أوجد $\\int x\\sqrt{x^2+1}\\,dx$ بطريقة التعويض.', 'Evaluate $\\int x\\sqrt{x^2+1}\\,dx$ by substitution.') },
    { id: 'q11', unit: 'u3', type: 'mcq', diff: 'medium', marks: 2, text: L('عدد المستويات التي تمر بثلاث نقاط ليست على استقامة واحدة:', 'How many planes pass through three non-collinear points?'), options: ['0', '1', '2', L('عدد لا نهائي', 'Infinitely many')], correct: 1, image: 'planes' },
    { id: 'q12', unit: 'u1', type: 'mcq', diff: 'medium', marks: 2, text: L('إذا كان $y=e^{2x}$ فإن $y\'$ =', 'If $y=e^{2x}$ then $y\'$ ='), options: ['$e^{2x}$', '$2e^{2x}$', '$2xe^{x}$', '$e^{x}$'], correct: 1 },
  ];
  const units = { u1: L('التفاضل', 'Differentiation'), u2: L('التكامل', 'Integration'), u3: L('الهندسة الفراغية', 'Solid geometry') };

  const exams = [
    { id: 'e1', courseId: 'co1', groupIds: ['g1', 'g2'], title: L('امتحان على الوحدة الأولى', 'Unit 1 exam'), qIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q12'], duration: 45, attempts: 1, passPct: 50, shuffle: true, showResult: 'afterGrading', opens: '2026-11-28T10:00', closes: '2026-12-05T23:59', status: 'closed', mode: 'online' },
    { id: 'e2', courseId: 'co2', groupIds: ['g3'], title: L('امتحان مراجعة التفاضل', 'Calculus revision exam'), qIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q12'], duration: 30, attempts: 2, passPct: 60, shuffle: true, showResult: 'instant', opens: '2026-12-08T10:00', closes: '2026-12-20T23:59', status: 'open', mode: 'online' },
    { id: 'e3', courseId: 'co1', groupIds: ['g1', 'g2'], title: L('اختبار أسبوعي', 'Weekly quiz'), qIds: ['q7', 'q8', 'q9'], duration: 15, attempts: 1, passPct: 50, shuffle: false, showResult: 'instant', opens: '2026-12-19T10:00', closes: '2026-12-21T23:59', status: 'scheduled', mode: 'online' },
    { id: 'e4', courseId: 'co1', groupIds: ['g1'], title: L('امتحان التكامل (ورقي في السنتر)', 'Integration exam (paper, in-center)'), qIds: ['q7', 'q8', 'q9', 'q10'], duration: 60, attempts: 1, passPct: 50, shuffle: false, showResult: 'afterGrading', opens: '2026-12-06T16:00', closes: '2026-12-06T18:00', status: 'closed', mode: 'paper' },
    { id: 'e5', courseId: 'co1', groupIds: [], title: L('امتحان شامل — مسودة', 'Comprehensive exam — draft'), qIds: ['q1', 'q7', 'q11'], duration: 90, attempts: 1, passPct: 50, shuffle: true, showResult: 'afterGrading', opens: null, closes: null, status: 'draft', mode: 'online' },
  ];
  const qById = Object.fromEntries(qb.map(q => [q.id, q]));
  const examTotal = (e) => e.qIds.reduce((s, id) => s + qById[id].marks, 0);
  const results = [];
  const enrolledIn = (cid) => students.filter(s => s.enrollments.some(e => e.courseId === cid) && s.status === 'active');
  exams.forEach(e => {
    if (e.status === 'draft' || e.status === 'scheduled') return;
    const total = examTotal(e);
    let pool = enrolledIn(e.courseId);
    if (e.id === 'e2') pool = pool.filter(s => s.id !== 's1'); // Mohamed takes e2 live in the demo
    if (e.id === 'e4') pool = pool.filter(s => s.groups.includes('g1'));
    pool.forEach((s, i) => {
      if (e.status === 'open' && rnd() < 0.45) return;
      const ability = s.id === 's1' ? .86 : s.id === 's3' ? .52 : s.id === 's6' ? .96 : s.id === 's5' ? .9 : .45 + rnd() * .5;
      const essay = e.qIds.some(id => qById[id].type === 'essay');
      const needs = essay && e.id === 'e2' && (i % 3 === 0);
      const score = Math.min(total, Math.round(total * ability * 2) / 2);
      results.push({ id: 'res-' + e.id + '-' + s.id, examId: e.id, studentId: s.id, score: needs ? Math.round(score - 5) : score, total, status: needs ? 'needsGrading' : 'graded',
        submitted: e.id === 'e2' ? addDays('2026-12-08', Math.floor(rnd() * 4)) + 'T' + time() : e.id === 'e4' ? '2026-12-06T18:00' : addDays('2026-11-28', Math.floor(rnd() * 7)) + 'T' + time(),
        durationUsed: Math.round(e.duration * (.55 + rnd() * .4)), attempt: 1 });
    });
  });

  const assignments = [
    { id: 'as1', courseId: 'co1', title: L('واجب التكامل 1', 'Integration homework 1'), desc: L('حل التمارين من 1 إلى 12 صفحة 45 في الملزمة، وصوّر الحل بوضوح.', 'Solve exercises 1–12 on page 45 of the booklet and upload a clear photo.'), due: '2026-12-15T23:59', marks: 10, type: 'upload' },
    { id: 'as2', courseId: 'co1', title: L('بحث قصير: تطبيقات التفاضل', 'Short essay: applications of calculus'), desc: L('اكتب نصف صفحة عن تطبيق للتفاضل في الحياة اليومية.', 'Write half a page about an everyday application of calculus.'), due: '2026-12-05T23:59', marks: 10, type: 'text' },
  ];
  const submissions = [];
  enrolledIn('co1').forEach((s, i) => {
    if (rnd() < 0.62 || s.id === 's1') submissions.push({ assignmentId: 'as1', studentId: s.id, at: addDays('2026-12-10', Math.floor(rnd() * 3)) + 'T' + time(), status: rnd() < 0.5 && s.id !== 's1' ? 'graded' : 'submitted', grade: null, feedback: null });
    if (rnd() < 0.8) submissions.push({ assignmentId: 'as2', studentId: s.id, at: addDays('2026-12-01', Math.floor(rnd() * 5)) + 'T' + time(), status: 'graded', grade: 6 + Math.floor(rnd() * 5), feedback: L('ممتاز، حاول تضيف مثال.', 'Great — try adding an example.') });
  });
  submissions.forEach(x => { if (x.status === 'graded' && x.grade == null) { x.grade = 6 + Math.floor(rnd() * 5); x.feedback = L('حل منظم 👍', 'Well organised 👍'); } });
  // s1 has NOT submitted as1 yet in the student view
  const s1sub = submissions.find(x => x.studentId === 's1' && x.assignmentId === 'as1'); if (s1sub) submissions.splice(submissions.indexOf(s1sub), 1);

  // ======================= CODES =======================
  const codeChars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const mkCode = () => 'FSL-' + Array.from({ length: 4 }, () => codeChars[Math.floor(rnd() * codeChars.length)]).join('') + '-' + Array.from({ length: 4 }, () => codeChars[Math.floor(rnd() * codeChars.length)]).join('');
  const usedPool = students.filter(s => s.status === 'active');
  const mkBatch = (o, count, used, expiredAll) => {
    const codes = Array.from({ length: count }, (_, i) => {
      const u = i < used;
      const st = u ? usedPool[(i * 7 + count) % usedPool.length] : null;
      return { code: mkCode(), status: expiredAll && !u ? 'expired' : u ? 'used' : 'unused', usedBy: st ? st.id : null, usedAt: u ? addDays(o.created, 1 + (i % 20)) + 'T' + time() : null };
    });
    return Object.assign(o, { codes });
  };
  const codeBatches = [
    mkBatch({ id: 'B-12', name: L('ديسمبر — سنتر النور', 'December — Al-Nour Center'), target: { type: 'course', courseId: 'co2' }, value: 450, place: 'c1', created: '2026-12-01', expires: '2027-01-31', status: 'active', createdBy: 't1' }, 50, 32),
    mkBatch({ id: 'B-11', name: L('شحن محفظة — مكتبة الفجر', 'Wallet top-up — Al-Fajr Bookshop'), target: { type: 'wallet' }, value: 100, place: 'lib', created: '2026-11-01', expires: '2027-02-28', status: 'active', createdBy: 't1' }, 100, 81),
    mkBatch({ id: 'B-10', name: L('اشتراك نوفمبر — تأسيس', 'November subscription — Foundations'), target: { type: 'month', courseId: 'co3' }, value: 300, place: 'c1', created: '2026-10-25', expires: '2026-11-30', status: 'expired', createdBy: 'c1' }, 30, 26, true),
    mkBatch({ id: 'B-09', name: L('المحاضرة 3 — مراجعة التفاضل', 'Lecture 3 — Calculus revision'), target: { type: 'lecture', courseId: 'co2', lessonId: 'l22' }, value: 80, place: 'c2', created: '2026-11-18', expires: '2027-01-31', status: 'active', createdBy: 't1' }, 40, 12),
  ];
  // one disabled (leaked) code
  codeBatches[0].codes[45].status = 'disabled';
  // demo code the student can redeem live:
  codeBatches[0].codes[40].code = 'FSL-DEMO-2026';

  // ======================= SHIFTS (assistant cash handover) =======================
  const shifts = [
    { id: 'sh-1', staffId: 'a1', place: 'c1', date: '2026-12-08', cash: 4200, count: 7, status: 'confirmed', confirmedBy: 't1' },
    { id: 'sh-2', staffId: 'a1', place: 'c2', date: '2026-12-07', cash: 1800, count: 3, status: 'confirmed', confirmedBy: 't1' },
    { id: 'sh-3', staffId: 'a2', place: 'c1', date: '2026-12-10', cash: 2650, count: 5, status: 'submitted' },
    { id: 'sh-4', staffId: 'a1', place: 'c1', date: TODAY, cash: 0, count: 0, status: 'open' },
  ];

  // ======================= NOTIFICATIONS =======================
  const notifications = [
    { id: 'n1', type: 'receipt', at: '2026-12-12T08:05', read: false, text: L('زياد شريف رفع إيصال InstaPay بـ 300 ج.م — يحتاج مراجعة (احتمال تكرار)', 'Ziad Sherif uploaded an InstaPay receipt (EGP 300) — needs review (possible duplicate)'), link: '#/t/payments?tab=receipts' },
    { id: 'n2', type: 'receipt', at: '2026-12-11T21:14', read: false, text: L('سارة محمود رفعت إيصال InstaPay بـ 1,200 ج.م لكورس رياضيات 3 ث', 'Sara Mahmoud uploaded an InstaPay receipt (EGP 1,200) for Grade 12 Math'), link: '#/t/payments?tab=receipts' },
    { id: 'n3', type: 'exam', at: '2026-12-11T19:30', read: false, text: L('3 طلاب سلّموا امتحان مراجعة التفاضل — سؤال مقالي ينتظر التصحيح', '3 students submitted the Calculus revision exam — an essay question awaits grading'), link: '#/t/exams/e2/results' },
    { id: 'n4', type: 'code', at: '2026-12-11T17:02', read: false, text: L('تم استخدام 4 أكواد من دفعة «ديسمبر — سنتر النور» اليوم', '4 codes from batch “December — Al-Nour Center” were redeemed today'), link: '#/t/payments?tab=codes' },
    { id: 'n5', type: 'center', at: '2026-12-10T12:00', read: true, text: L('سنتر النور أرسل وردية هالة للتأكيد (2,650 ج.م)', 'Al-Nour Center sent Hala’s shift for confirmation (EGP 2,650)'), link: '#/t/assistant?tab=shifts' },
    { id: 'n6', type: 'attendance', at: '2026-12-10T21:00', read: true, text: L('نسبة الحضور في مجموعة الإثنين 6 م نزلت لـ 71% الأسبوع ده', 'Attendance in the Monday 6 PM group dropped to 71% this week'), link: '#/t/reports?tab=attendance' },
    { id: 'n7', type: 'student', at: '2026-12-09T14:22', read: true, text: L('طالبة جديدة: سارة محمود سجلت في المنصة', 'New student: Sara Mahmoud joined your platform'), link: '#/t/students/s2' },
    { id: 'n8', type: 'payment', at: '2026-12-09T11:10', read: true, text: L('دفعة ناجحة: نور الهدى سامي — 450 ج.م (فوري)', 'Payment received: Nour El-Hoda Samy — EGP 450 (Fawry)'), link: '#/t/payments?tab=transactions' },
    { id: 'n9', type: 'overdue', at: '2026-12-08T09:00', read: true, text: L('فيه طلاب عليهم مستحقات متأخرة — راجع صفحة المستحقات', 'Some students have overdue balances — check the dues page'), link: '#/t/payments?tab=dues' },
    { id: 'n10', type: 'expiry', at: '2026-12-07T09:00', read: true, text: L('اشتراك ديسمبر في «تأسيس رياضيات» هينتهي بعد 19 يوم لـ 10 طلاب', 'December “Math Foundations” subscription ends in 19 days for 10 students'), link: '#/t/courses/co3' },
    { id: 'n11', type: 'assignment', at: '2026-12-06T16:00', read: true, text: L('واجب جديد اتنشر: واجب التكامل 1', 'New assignment published: Integration homework 1'), link: '#/t/exams?tab=assignments' },
    { id: 'n12', type: 'center', at: '2026-12-01T10:00', read: true, text: L('سنتر الأوائل قبل طلب الربط — الاتفاق: 50 ج.م لكل طالب في الحصة', 'Al-Awael Center accepted the link — deal: EGP 50 per student per session'), link: '#/t/settings?tab=centers' },
  ];

  // ======================= WHATSAPP =======================
  const waTemplates = [
    { id: 'w1', key: 'dues', name: L('تذكير بالمستحقات', 'Payment reminder'), enabled: true, auto: true, when: L('كل يوم 1 و15 في الشهر', 'On the 1st and 15th monthly'),
      body: L('أهلًا {parent_relation} {student_name} 👋\nنفكركم إن المتبقي على {student_name} في كورس «{course}» هو {amount}.\nتقدروا تدفعوا في السنتر أو أونلاين من الرابط:\n{pay_link}\n— {teacher}', 'Hello, parent of {student_name} 👋\nA reminder that {student_name} has {amount} remaining for “{course}”.\nPay at the center or online here:\n{pay_link}\n— {teacher}') },
    { id: 'w2', key: 'paid', name: L('تأكيد استلام دفعة', 'Payment confirmation'), enabled: true, auto: true, when: L('فور تسجيل الدفعة', 'Right after a payment is recorded'),
      body: L('تم استلام {amount} من {student_name} ✅\nرقم الإيصال: {receipt_no}\nالمتبقي: {remaining}\nشكرًا لثقتكم — {teacher}', 'Received {amount} from {student_name} ✅\nReceipt no: {receipt_no}\nRemaining: {remaining}\nThank you — {teacher}') },
    { id: 'w3', key: 'result', name: L('نتيجة امتحان', 'Exam result'), enabled: true, auto: false, when: L('يدوي بعد التصحيح', 'Manual, after grading'),
      body: L('نتيجة {student_name} في «{exam}»: {score} من {total} ({percent}) 📊\nالترتيب: {rank}\n— {teacher}', '{student_name}’s result in “{exam}”: {score}/{total} ({percent}) 📊\nRank: {rank}\n— {teacher}') },
    { id: 'w4', key: 'absent', name: L('غياب عن المحاضرة', 'Absence alert'), enabled: true, auto: true, when: L('بعد حفظ الحضور بـ 30 دقيقة', '30 min after attendance is saved'),
      body: L('نحيطكم علمًا إن {student_name} لم يحضر محاضرة اليوم ({group}) في {place}.\nللاستفسار تواصلوا معنا. — {teacher}', 'Please note {student_name} did not attend today’s class ({group}) at {place}.\nContact us with any questions. — {teacher}') },
    { id: 'w5', key: 'session', name: L('تذكير / تغيير موعد', 'Class reminder / change'), enabled: false, auto: false, when: L('يدوي', 'Manual'),
      body: L('تذكير: محاضرة {group} يوم {date} الساعة {time} في {place}. لا تنسى الملزمة 📚', 'Reminder: {group} class on {date} at {time}, {place}. Bring your booklet 📚') },
    { id: 'w6', key: 'code', name: L('كود التفعيل', 'Activation code'), enabled: true, auto: true, when: L('بعد الشراء', 'After purchase'),
      body: L('كود تفعيل «{course}»: {code}\nفعّله من: {site}/redeem', 'Activation code for “{course}”: {code}\nRedeem at: {site}/redeem') },
    { id: 'w7', key: 'report', name: L('تقرير ولي الأمر', 'Parent report'), enabled: true, auto: false, when: L('أسبوعي — الجمعة 6 م', 'Weekly — Friday 6 PM'),
      body: L('📋 تقرير {student_name} — {period}\n• الحضور: {attendance}\n• آخر امتحان: {last_exam}\n• التقدم في الكورس: {progress}\n• المستحقات: {dues}\n— {teacher}', '📋 Report for {student_name} — {period}\n• Attendance: {attendance}\n• Last exam: {last_exam}\n• Course progress: {progress}\n• Balance due: {dues}\n— {teacher}') },
  ];
  const waLog = [
    { id: 'wl1', at: '2026-12-11T18:30', templateId: 'w7', to: 's1', status: 'read' },
    { id: 'wl2', at: '2026-12-10T21:31', templateId: 'w4', to: 's3', status: 'delivered' },
    { id: 'wl3', at: '2026-12-10T21:31', templateId: 'w4', to: 's10', status: 'failed', error: L('الرقم غير مسجل على واتساب', 'Number not on WhatsApp') },
    { id: 'wl4', at: '2026-12-08T10:00', templateId: 'w1', to: 's3', status: 'read' },
    { id: 'wl5', at: '2026-12-08T10:00', templateId: 'w1', to: 's10', status: 'sent' },
    { id: 'wl6', at: '2026-12-05T13:12', templateId: 'w2', to: 's5', status: 'read' },
  ];

  // ======================= REVIEWS / FAQ (public site) =======================
  const reviews = [
    { name: L('نور الهدى س.', 'Nour El-Hoda S.'), stars: 5, text: L('أول مرة أفهم التكامل بجد. الامتحانات الأسبوعية فرقت معايا جدًا.', 'First time I truly understood integration. The weekly quizzes made a big difference.'), grade: L('3 ث — 2026', 'G12 — 2026') },
    { name: L('عمر ط.', 'Omar T.'), stars: 5, text: L('الشرح بسيط والملازم منظمة، والمنصة سهلة من الموبايل.', 'Clear explanations, organised booklets, and the platform is easy on mobile.'), grade: L('3 ث — 2026', 'G12 — 2026') },
    { name: L('ولية أمر مريم', "Mariam's mother"), stars: 5, text: L('التقرير اللي بيوصلني كل أسبوع على واتساب مطمّني على بنتي.', 'The weekly WhatsApp report keeps me reassured about my daughter.'), grade: L('1 ث', 'G10') },
    { name: L('يوسف أ.', 'Youssef A.'), stars: 4, text: L('المراجعات النهائية ممتازة، نفسي يكون فيه لايف أكتر.', 'Great final revisions — I wish there were more live sessions.'), grade: L('3 ث', 'G12') },
  ];
  const faq = [
    { q: L('إزاي أشترك في الكورس؟', 'How do I enroll?'), a: L('سجل حساب، اختار الكورس، وادفع أونلاين أو بكود من السنتر أو بإيصال InstaPay.', 'Create an account, pick a course, and pay online, with a center code, or with an InstaPay receipt.') },
    { q: L('أقدر أتفرج من كام جهاز؟', 'How many devices can I use?'), a: L('حسابك يشتغل على جهازين بحد أقصى، وتقدر تغيّر جهاز من صفحة الأجهزة.', 'Your account works on up to 2 devices; you can swap a device from the Devices page.') },
    { q: L('هل فيه مجموعات في السنتر؟', 'Are there in-center groups?'), a: L('أيوه، في سنتر النور (مدينة نصر) وسنتر الأوائل (المعادي). شوف المواعيد تحت.', 'Yes — at Al-Nour (Nasr City) and Al-Awael (Maadi). See the schedule below.') },
    { q: L('لو الكود مش شغال أعمل إيه؟', 'What if my code does not work?'), a: L('تأكد إنه مكتوب صح ومش مستخدم قبل كده، ولو المشكلة مستمرة كلمنا واتساب.', 'Check it is typed correctly and not already used; if it still fails, message us on WhatsApp.') },
  ];

  // ======================= ANALYTICS (only things not derivable from records) =======================
  const analytics = {
    videoViews: [{ w: '2026-10-24', v: 1180 }, { w: '2026-10-31', v: 1320 }, { w: '2026-11-07', v: 1265 }, { w: '2026-11-14', v: 1490 }, { w: '2026-11-21', v: 1610 }, { w: '2026-11-28', v: 1580 }, { w: '2026-12-05', v: 1745 }, { w: '2026-12-12', v: 960 }],
  };

  window.MOCK = {
    version: 8, today: TODAY,
    session: { teacherId: 't1', studentId: 's1', centerId: 'c1', staffId: 'a1', role: 'teacher', placeFilter: 'all', onboarded: true, devicePolicySeen: false },
    platform: { name: L('فَصْل', 'Fasl'), domain: 'fasl.demo' },
    teachers, centers, places, courses, team, groups, students, transactions, receipts, sessions, auditLog,
    qb, units, exams, results, assignments, submissions, codeBatches, shifts, notifications, waTemplates, waLog, reviews, faq, analytics,
    coupons: [{ code: 'SAVE10', pct: 10, uses: 14, limit: 50, expires: '2026-12-31' }, { code: 'ELNOUR50', amount: 50, uses: 31, limit: 100, expires: '2027-01-15' }],
    devicePolicy: { maxDevices: 2, requireOtp: true, watermark: 'namePhone', unusualAlert: true },
    plans: [
      { id: 'basic', name: L('أساسي', 'Basic'), price: 499, students: 150 },
      { id: 'pro', name: L('احترافي', 'Pro'), price: 999, students: 500 },
      { id: 'center', name: L('سنتر', 'Center'), price: 2499, students: 2000 },
    ],
    invoices: [
      { id: 'INV-2026-11', date: '2026-11-01', amount: 0, status: 'trial', plan: 'pro' },
    ],
    whatsappNumber: '01000000101',
  };
})();

/* =========================================================
   DB — read/compute helpers over App.state (use these in views)
   ========================================================= */
window.DB = {
  get s() { return App.state; },
  today() { return App.state.today; },
  uid(p) { return p + '-' + Math.random().toString(36).slice(2, 7).toUpperCase(); },

  me() { return this.teacher(App.state.session.teacherId); },
  teacher(id) { return App.state.teachers.find(t => t.id === id); },
  teacherBySlug(slug) { return App.state.teachers.find(t => t.slug === slug); },
  center(id) { return App.state.centers.find(c => c.id === id); },
  centerBySlug(slug) { return App.state.centers.find(c => c.slug === slug); },
  place(id) { return App.state.places[id] || { id, name: { ar: id, en: id }, color: '#64748B' }; },
  placeName(id) { return L(this.place(id).name); },

  courses(teacherId = App.state.session.teacherId) { return App.state.courses.filter(c => c.teacherId === teacherId); },
  course(id) { return App.state.courses.find(c => c.id === id); },
  lessons(courseId) { const c = this.course(courseId); return c ? c.modules.flatMap(m => m.lessons) : []; },
  lesson(courseId, lessonId) { return this.lessons(courseId).find(l => l.id === lessonId); },
  courseStudents(courseId) { return App.state.students.filter(s => s.enrollments.some(e => e.courseId === courseId)); },
  courseRevenue(courseId) { return App.state.transactions.filter(t => t.courseId === courseId && t.status === 'paid').reduce((a, t) => a + t.amount, 0) - App.state.transactions.filter(t => t.courseId === courseId && t.status === 'refunded').reduce((a, t) => a + t.amount, 0); },

  students() { return App.state.students; },
  student(id) { return App.state.students.find(s => s.id === id); },
  currentStudent() { return this.student(App.state.session.studentId); },
  groups(teacherId = App.state.session.teacherId) { return App.state.groups.filter(g => g.teacherId === teacherId); },
  group(id) { return App.state.groups.find(g => g.id === id); },
  groupStudents(gid) { return App.state.students.filter(s => s.groups.includes(gid)); },
  staff(id) { return App.state.team.find(m => m.id === id); },
  /** who recorded something: 'system' | 'student' | teacher id | staff id */
  actorName(by) {
    if (!by || by === 'system') return t('common.system');
    if (by === 'student') return t('common.student');
    const tch = this.teacher(by); if (tch) return L(tch.short);
    const st = this.staff(by); if (st) return L(st.name);
    const c = this.center(by); if (c) return L(c.name);
    return by;
  },

  // ---------- money ----------
  priceFor(courseId) { const c = this.course(courseId); return c ? c.price : 0; },
  /** per-enrollment financial status. Pending is NEVER counted as paid. */
  dues(studentId) {
    const s = this.student(studentId); if (!s) return [];
    const tx = App.state.transactions.filter(t => t.studentId === studentId);
    return s.enrollments.map(e => {
      const c = this.course(e.courseId);
      const mine = tx.filter(t => t.courseId === e.courseId);
      const refunded = mine.filter(t => t.status === 'refunded').reduce((a, t) => a + t.amount, 0);
      const paidGross = mine.filter(t => t.status === 'paid').reduce((a, t) => a + t.amount, 0);
      const pending = mine.filter(t => t.status === 'pending').reduce((a, t) => a + t.amount, 0);
      let required = c.price;
      if (c.saleType === 'monthly') { const months = Math.max(1, this.monthsBetween(e.since, App.state.today)); required = c.price * months; }
      const paid = paidGross - refunded;
      let status;
      if (refunded > 0 && paid <= 0) status = 'refunded';
      else if (paid >= required) status = 'paid';
      else if (pending > 0) status = 'pending';
      else if (paid > 0) status = 'partial';
      else status = 'unpaid';
      const remaining = status === 'refunded' ? 0 : Math.max(0, required - paid);
      const last = mine.filter(t => t.status === 'paid').sort((a, b) => b.date.localeCompare(a.date))[0];
      return { courseId: e.courseId, course: c, required, paid, pending, refunded, remaining, status, lastPaid: last ? last.date : null };
    });
  },
  monthsBetween(a, b) { const [y1, m1] = a.split('-').map(Number); const [y2, m2] = b.split('-').map(Number); return (y2 - y1) * 12 + (m2 - m1) + 1; },
  totalDue(studentId) { return this.dues(studentId).reduce((a, d) => a + d.remaining, 0); },
  /** overall status for a student: worst-first */
  payStatus(studentId) {
    const d = this.dues(studentId); const order = ['unpaid', 'partial', 'pending', 'refunded', 'paid'];
    for (const st of order) if (d.some(x => x.status === st)) return st;
    return 'paid';
  },
  tx(filter = {}) {
    return App.state.transactions.filter(t => (!filter.studentId || t.studentId === filter.studentId) && (!filter.status || t.status === filter.status) && (!filter.place || filter.place === 'all' || t.place === filter.place));
  },
  sumPaid(list) { return list.filter(t => t.status === 'paid').reduce((a, t) => a + t.amount, 0); },
  sumRefunded(list) { return list.filter(t => t.status === 'refunded').reduce((a, t) => a + t.amount, 0); },
  revenueByMonth(place = 'all') {
    const months = ['2026-09', '2026-10', '2026-11', '2026-12'];
    return months.map(m => ({ m, v: this.tx({ place }).filter(t => t.date.startsWith(m)).reduce((a, t) => a + (t.status === 'paid' ? t.amount : t.status === 'refunded' ? -t.amount : 0), 0) }));
  },
  enrollmentsByWeek() {
    const out = []; const end = new Date(App.state.today + 'T00:00:00Z');
    for (let i = 9; i >= 0; i--) {
      const to = new Date(end); to.setUTCDate(to.getUTCDate() - i * 7); const from = new Date(to); from.setUTCDate(from.getUTCDate() - 6);
      const f = from.toISOString().slice(0, 10), tt = to.toISOString().slice(0, 10);
      out.push({ from: f, to: tt, v: App.state.students.filter(s => s.joined >= f && s.joined <= tt).length });
    }
    return out;
  },
  centerShare(centerId, teacherId, list) {
    const c = this.center(centerId); const link = c && c.links.find(l => l.teacherId === teacherId); if (!link) return 0;
    const collected = this.sumPaid(list);
    if (link.deal.type === 'percent') return Math.round(collected * link.deal.value / 100);
    if (link.deal.type === 'perStudent') {
      const ses = App.state.sessions.filter(s => s.place === centerId && s.teacherId === teacherId && s.status === 'completed');
      return ses.reduce((a, s) => a + Object.values(s.attendance).filter(v => v === 'present' || v === 'late').length * link.deal.value, 0);
    }
    if (link.deal.type === 'rent') return App.state.sessions.filter(s => s.place === centerId && s.teacherId === teacherId && s.status === 'completed').length * link.deal.value;
    return 0;
  },

  // ---------- attendance ----------
  sessions(filter = {}) {
    return App.state.sessions.filter(s => (!filter.teacherId || s.teacherId === filter.teacherId) && (!filter.groupId || s.groupId === filter.groupId) && (!filter.place || filter.place === 'all' || s.place === filter.place) && (!filter.from || s.date >= filter.from) && (!filter.to || s.date <= filter.to));
  },
  session(id) { return App.state.sessions.find(s => s.id === id); },
  attendanceRate(studentId) {
    const recs = App.state.sessions.filter(s => s.status === 'completed' && s.attendance[studentId]);
    if (!recs.length) return null;
    const ok = recs.filter(s => ['present', 'late', 'excused'].includes(s.attendance[studentId])).length;
    return Math.round(ok / recs.length * 100);
  },
  groupAttendanceRate(gid) {
    const ses = App.state.sessions.filter(s => s.groupId === gid && s.status === 'completed' && Object.keys(s.attendance).length);
    let tot = 0, ok = 0; ses.forEach(s => Object.values(s.attendance).forEach(v => { tot++; if (v !== 'absent') ok++; }));
    return tot ? Math.round(ok / tot * 100) : null;
  },
  overallAttendance(place = 'all') {
    let tot = 0, ok = 0; App.state.sessions.filter(s => s.teacherId === App.state.session.teacherId && s.status === 'completed' && (place === 'all' || s.place === place)).forEach(s => Object.values(s.attendance).forEach(v => { tot++; if (v !== 'absent') ok++; }));
    return tot ? Math.round(ok / tot * 100) : 0;
  },
  todaySessions(filter = {}) { return this.sessions(Object.assign({ from: App.state.today, to: App.state.today }, filter)).sort((a, b) => a.time.localeCompare(b.time)); },

  // ---------- exams ----------
  q(id) { return App.state.qb.find(q => q.id === id); },
  exam(id) { return App.state.exams.find(e => e.id === id); },
  examTotal(e) { return e.qIds.reduce((s, id) => s + (this.q(id) ? this.q(id).marks : 0), 0); },
  examResults(examId) { return App.state.results.filter(r => r.examId === examId).sort((a, b) => b.score - a.score); },
  studentResults(studentId) { return App.state.results.filter(r => r.studentId === studentId); },
  avgScorePct() { const r = App.state.results.filter(x => x.status === 'graded'); return r.length ? Math.round(r.reduce((a, x) => a + x.score / x.total, 0) / r.length * 100) : 0; },
  rank(examId, studentId) { const r = this.examResults(examId); const i = r.findIndex(x => x.studentId === studentId); return i < 0 ? null : i + 1; },
  assignment(id) { return App.state.assignments.find(a => a.id === id); },

  // ---------- misc ----------
  unreadCount() { return App.state.notifications.filter(n => !n.read).length; },
  pendingReceipts() { return App.state.receipts.filter(r => r.status === 'pending'); },
  activeStudents() { const cutoff = new Date(App.state.today + 'T00:00:00Z'); cutoff.setUTCDate(cutoff.getUTCDate() - 14); const c = cutoff.toISOString().slice(0, 10); return App.state.students.filter(s => s.status === 'active' && s.lastActive.slice(0, 10) >= c); },
  studentsAt(place) { return App.state.students.filter(s => place === 'all' || s.place === place); },
  siteUrl(t) { return t.slug + '.' + App.state.platform.domain; },
};
