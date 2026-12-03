(() => {
  const T = {
    id: {
      nav_home: 'Beranda', nav_about: 'Tentang Saya', nav_skills: 'Keahlian', nav_portfolio: 'Portofolio', nav_experience: 'Pengalaman', nav_contact: 'Kontak',
      hero_greet: 'Halo, saya', btn_portfolio: 'Lihat Portfolio', btn_contact: 'Hubungi Saya',
      hero_desc: 'Saya desainer grafis yang senang mengubah ide menjadi visual yang bermakna. Ketertarikan saya berfokus pada branding, komunikasi visual, dan kreativitas digital.',
      about_title: 'Tentang Saya',
      about_p1: 'Saya memiliki ketertarikan besar terhadap desain grafis, branding, visual communication, dan digital creativity.',
      about_p2: 'Saya senang mengeksplorasi ide, mengembangkan konsep visual, serta mengubah gagasan menjadi desain yang memiliki karakter dan tujuan.',
      skills_title: 'Keahlian', grp_tools: 'Software Desain', grp_design: 'Keahlian Desain', grp_media: 'Media Kreatif', grp_soft: 'Soft Skills',
      portfolio_title: 'Portofolio', filter_all: 'Semua', view_detail: 'Lihat Detail',
      cat_graphic: 'Graphic Design', cat_logo: 'Logo Design', cat_poster: 'Poster Design', cat_branding: 'Branding', cat_photo: 'Photography', cat_digital: 'Digital Artwork',
      exp_title: 'Pengalaman & Pencapaian', tag_org: 'Organisasi', tag_ach: 'Pencapaian', tag_exp: 'Pengalaman', tag_ongoing: 'Sedang Berjalan',
      exp1: 'Anggota English Club', exp2: 'Anggota Desain Grafis', exp3: 'Juara 4 Lomba Desain Logo Tingkat Sekolah',
      exp4: 'Membuat Desain Elektronik Sesuai Kebutuhan', exp5: 'Mengembangkan Karya Poster Tingkat Kabupaten',
      cert_title: 'Sertifikasi', cert_issued: 'Diterbitkan 26 November 2026', cert_view: 'Lihat Sertifikat',
      contact_title: 'Kontak', contact_lead: 'Tertarik berkolaborasi atau berdiskusi tentang proyek desain? Silakan hubungi saya.',
      go_email: 'Kirim Email', go_social: 'Kunjungi', footer_rights: 'Hak cipta dilindungi.'
    },
    en: {
      nav_home: 'Home', nav_about: 'About', nav_skills: 'Skills', nav_portfolio: 'Portfolio', nav_experience: 'Experience', nav_contact: 'Contact',
      hero_greet: "Hello, I'm", btn_portfolio: 'View Portfolio', btn_contact: 'Contact Me',
      hero_desc: 'I am a graphic designer who enjoys turning ideas into meaningful visuals. My focus is on branding, visual communication, and digital creativity.',
      about_title: 'About Me',
      about_p1: 'I have a strong interest in graphic design, branding, visual communication, and digital creativity.',
      about_p2: 'I enjoy exploring ideas, developing visual concepts, and transforming them into designs with character and purpose.',
      skills_title: 'Skills', grp_tools: 'Design Software', grp_design: 'Design Expertise', grp_media: 'Creative Media', grp_soft: 'Soft Skills',
      portfolio_title: 'Portfolio', filter_all: 'All', view_detail: 'View Details',
      cat_graphic: 'Graphic Design', cat_logo: 'Logo Design', cat_poster: 'Poster Design', cat_branding: 'Branding', cat_photo: 'Photography', cat_digital: 'Digital Artwork',
      exp_title: 'Experience & Achievements', tag_org: 'Organization', tag_ach: 'Achievement', tag_exp: 'Experience', tag_ongoing: 'In Progress',
      exp1: 'Member, English Club', exp2: 'Member, Graphic Design', exp3: '4th Place, School-Level Logo Design Competition',
      exp4: 'Creating Custom Digital Designs', exp5: 'Developing Poster Artwork for the District Level',
      cert_title: 'Certifications', cert_issued: 'Issued 26 November 2026', cert_view: 'View Certificate',
      contact_title: 'Contact', contact_lead: 'Interested in collaborating or discussing a design project? Feel free to reach out.',
      go_email: 'Send Email', go_social: 'Visit', footer_rights: 'All rights reserved.'
    }
  };

  // Data keahlian (ubah sesuai kebutuhan)
  const SKILLS = [
    { n: 'Adobe Photoshop', a: 'Ps', g: 'tools' }, { n: 'Adobe Illustrator', a: 'Ai', g: 'tools' }, { n: 'Canva', a: 'Cv', g: 'tools' },
    { n: 'Graphic Design', a: 'GD', g: 'design' }, { n: 'Logo Design', a: 'LG', g: 'design' }, { n: 'Poster Design', a: 'PD', g: 'design' },
    { n: 'Video Editing', a: 'VE', g: 'media' }, { n: 'Photography', a: 'Ph', g: 'media' }, { n: 'Videography', a: 'Vg', g: 'media' }, { n: 'Photo Editing', a: 'PE', g: 'media' },
    { n: 'Communication', a: 'Co', g: 'soft' }, { n: 'Teamwork', a: 'Tw', g: 'soft' }
  ];
  const GROUPS = { tools: 'grp_tools', design: 'grp_design', media: 'grp_media', soft: 'grp_soft' };

  // Data karya (ganti img dengan file karya asli di assets/portfolio/)
  const CATS = ['graphic', 'logo', 'poster', 'branding', 'photo', 'digital'];
  const WORKS = [
    { id: 'w1', img: 'assets/portfolio/project-1.jpg', cat: 'poster', title: { id: 'Poster Pameran Seni', en: 'Art Exhibition Poster' }, desc: { id: 'Poster promosi pameran seni dengan tipografi tegas dan palet warna yang kontras.', en: 'Promotional poster for an art exhibition, featuring bold typography and a contrasting palette.' } },
    { id: 'w2', img: 'assets/portfolio/project-2.jpg', cat: 'logo', title: { id: 'Logo Kopi Senja', en: 'Senja Coffee Logo' }, desc: { id: 'Identitas logo minimalis untuk brand kopi lokal yang menonjolkan kehangatan.', en: 'A minimalist logo identity for a local coffee brand that highlights warmth.' } },
    { id: 'w3', img: 'assets/portfolio/project-3.jpg', cat: 'branding', title: { id: 'Identitas Visual Brand Lokal', en: 'Local Brand Visual Identity' }, desc: { id: 'Panduan identitas visual mencakup warna, tipografi, dan penerapan di berbagai media.', en: 'A visual identity guide covering color, typography, and media applications.' } },
    { id: 'w4', img: 'assets/portfolio/project-4.jpg', cat: 'digital', title: { id: 'Ilustrasi Digital Alam', en: 'Nature Digital Illustration' }, desc: { id: 'Ilustrasi bertema alam dengan gaya flat dan sentuhan tekstur lembut.', en: 'A nature-themed illustration blending a flat style with soft textures.' } },
    { id: 'w5', img: 'assets/portfolio/project-5.jpg', cat: 'graphic', title: { id: 'Layout Majalah Sekolah', en: 'School Magazine Layout' }, desc: { id: 'Tata letak majalah sekolah yang rapi dan mudah dibaca dengan hierarki visual jelas.', en: 'A clean, readable school magazine layout with a clear visual hierarchy.' } },
    { id: 'w6', img: 'assets/portfolio/project-6.jpg', cat: 'photo', title: { id: 'Fotografi Produk', en: 'Product Photography' }, desc: { id: 'Foto produk dengan pencahayaan lembut dan komposisi bersih untuk promosi.', en: 'Product photography with soft lighting and clean composition for promotion.' } },
    { id: 'w7', img: 'assets/portfolio/project-7.jpg', cat: 'logo', title: { id: 'Logo Komunitas Desain', en: 'Design Community Logo' }, desc: { id: 'Logo komunitas kreatif yang dinamis, mudah diingat, dan fleksibel di berbagai media.', en: 'A dynamic, memorable community logo that adapts well across media.' } },
    { id: 'w8', img: 'assets/portfolio/project-8.jpg', cat: 'graphic', title: { id: 'Kampanye Media Sosial', en: 'Social Media Campaign' }, desc: { id: 'Rangkaian visual media sosial dengan gaya dan pesan yang konsisten.', en: 'A set of social media visuals with a consistent style and clear message.' } }
  ];

  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const store = {
    get: (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* abaikan */ } }
  };
  const state = { lang: 'id', theme: 'dark', filter: 'all' };
  const t = k => T[state.lang][k];

  // Render
  function renderSkills() {
    $('#skillsGrid').innerHTML = SKILLS.map(s => `
      <article class="card skill-card reveal">
        <span class="skill-abbr">${s.a}</span>
        <div><h3 class="skill-name">${s.n}</h3><p class="skill-group">${t(GROUPS[s.g])}</p></div>
      </article>`).join('');
  }

  function renderFilters() {
    $('#filters').innerHTML = ['all', ...CATS].map(c => `
      <button class="filter-btn${state.filter === c ? ' active' : ''}" data-filter="${c}">${c === 'all' ? t('filter_all') : t('cat_' + c)}</button>`).join('');
  }

  function renderWorks() {
    const list = WORKS.filter(w => state.filter === 'all' || w.cat === state.filter);
    $('#portfolioGrid').innerHTML = list.map(w => `
      <article class="card work-card reveal">
        <div class="work-img"><img src="${w.img}" alt="${w.title[state.lang]}" loading="lazy" onerror="this.style.display='none'"></div>
        <div class="work-body">
          <span class="work-cat">${t('cat_' + w.cat)}</span>
          <h3 class="work-title">${w.title[state.lang]}</h3>
          <p class="work-desc">${w.desc[state.lang]}</p>
          <button class="work-btn" data-id="${w.id}">${t('view_detail')}</button>
        </div>
      </article>`).join('');
  }

  // Bahasa & tema
  function applyLang(lang) {
    state.lang = lang;
    root.lang = lang;
    store.set('fzp-lang', lang);
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-lang-opt]').forEach(el => el.classList.toggle('active', el.dataset.langOpt === lang));
    renderFilters(); renderSkills(); renderWorks(); observeReveal();
  }

  function applyTheme(theme) {
    state.theme = theme;
    root.dataset.theme = theme;
    store.set('fzp-theme', theme);
  }

  // Menu mobile
  const menuBtn = $('#menuToggle'), navMenu = $('#navMenu');
  function setMenu(open) {
    navMenu.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }

  // Modal detail karya
  const modal = $('#projectModal');
  function openModal(w) {
    const img = $('#modalImg');
    img.style.display = '';
    img.src = w.img;
    img.alt = w.title[state.lang];
    $('#modalCat').textContent = t('cat_' + w.cat);
    $('#modalTitle').textContent = w.title[state.lang];
    $('#modalDesc').textContent = w.desc[state.lang];
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Animasi saat scroll
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  function observeReveal() { $$('.reveal:not(.visible)').forEach(el => revealIO.observe(el)); }

  // Menyorot menu sesuai bagian yang sedang dilihat
  const navIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      $$('.nav-link').forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => navIO.observe(s));

  // Navbar & tombol kembali ke atas
  const navbar = $('#navbar'), backTop = $('#backToTop');
  function onScroll() {
    navbar.classList.toggle('scrolled', scrollY > 10);
    backTop.classList.toggle('show', scrollY > 600);
  }
  addEventListener('scroll', onScroll, { passive: true });
  backTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // Event
  $('#themeToggle').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
  $('#langToggle').addEventListener('click', () => applyLang(state.lang === 'id' ? 'en' : 'id'));
  menuBtn.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
  navMenu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    state.filter = b.dataset.filter;
    renderFilters(); renderWorks(); observeReveal();
  });
  $('#portfolioGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-id]');
    if (b) openModal(WORKS.find(w => w.id === b.dataset.id));
  });
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); setMenu(false); } });

  // Inisialisasi
  applyTheme(store.get('fzp-theme', 'dark'));
  applyLang(store.get('fzp-lang', 'id'));
  onScroll();
})();
        
