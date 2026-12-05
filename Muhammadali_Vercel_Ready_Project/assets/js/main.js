(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- 1. Bilingual dictionary (EN default in HTML, UZ here) ----------
  const UZ = {
    skip: 'Asosiy mazmunga o‘tish',
    'logo.sub': 'Dasturchi & Integrator',
    'nav.about': 'Men haqimda',
    'nav.skills': 'Ko‘nikmalar',
    'nav.services': 'Xizmatlar',
    'nav.projects': 'Loyihalar',
    'nav.bot': 'Bot & CRM',
    'nav.experience': 'Tajriba',
    'nav.contact': 'Bog‘lanish',
    'nav.cta': 'Bog‘lanish',
    'nav.menu': 'Menyuni ochish',

    'hero.status': 'Frilans loyihalar va stajirovka uchun ochiqman',
    'hero.role1': 'Frontend Dasturchi',
    'hero.role2': 'Telegram Bot / CRM Integrator',
    'hero.intro': 'Tezkor va moslashuvchan <strong>veb-saytlar</strong> yarataman hamda ularni biznes ishlatadigan vositalarga — <strong>Telegram botlar</strong>, <strong>CRM tizimlari</strong> va qo‘l mehnatini kamaytiruvchi avtomatlashtirishlarga ulayman.',
    'hero.cta.projects': 'Loyihalarni ko‘rish',
    'hero.cta.cv': 'CV yuklab olish',
    'hero.cta.contact': 'Bog‘lanish',
    'hero.meta1.v': '4-kurs',
    'hero.meta1.l': 'Software Engineering',
    'hero.meta2.l': 'PDP University GPA',
    'hero.meta3.v': '2023-yildan',
    'hero.meta3.l': 'Veb-dasturlashda',
    'hero.alt': 'Muhammadali Adhamov portreti',

    'about.eyebrow': 'Men haqimda',
    'about.title': 'Biznesga haqiqatan foyda beradigan mahsulotlar yaratishni yoqtiradigan talaba.',
    'about.lead': 'Men PDP University Software Engineering yo‘nalishi talabasiman. <em>Meni eng ko‘p qiziqtiradigan nuqta — qulay interfeys va amaliy avtomatlashtirish kesishmasi:</em> ariza yig‘adigan sayt, uni qayta ishlaydigan bot va tartibga soladigan CRM.',
    'about.p1': '2023-yilda <strong>HTML, CSS va JavaScript</strong>dan boshladim, so‘ngra frontendda <strong>React.js</strong>, backendda esa <strong>Node.js / Express</strong> hamda PostgreSQL va MySQL bilan ishlashga o‘tdim.',
    'about.p2': 'O‘qish bilan birga real loyihalarda qatnashaman: biznes saytlar, texnik SEO auditlar va <strong>CRM jarayonlariga ulangan Telegram botlar</strong>. Toza kod, ochiq muloqot va ishlaydigan natijaga e’tibor beraman.',
    'about.p3': 'Karyeramning boshlang‘ich bosqichidaman va buni ochiq aytaman — tez o‘rganaman, to‘g‘ri savollar beraman va topshirgan ishim uchun mas’uliyat olaman.',
    'about.f1.k': 'Ta’lim',
    'about.f1.v': 'PDP University — Software Engineering',
    'about.f2.k': 'Yo‘nalish',
    'about.f2.v': 'Frontend · Botlar · CRM integratsiya',
    'about.f3.k': 'Tillar',
    'about.f3.v': 'O‘zbek (ona tili) · Ingliz (B1)',
    'about.f4.k': 'Hamkorlik',
    'about.f4.v': 'Frilans · Stajirovka · Junior lavozimlar',

    'skills.eyebrow': 'Texnik ko‘nikmalar',
    'skills.title': 'Men ishlaydigan texnologiyalar.',
    'skills.sub': 'Interfeysdan tortib ma’lumotlar bazasi va integratsiyalargacha.',
    'skills.fe': 'Moslashuvchan va qulay interfeyslar — oddiy landing sahifalardan komponentli React ilovalargacha.',
    'skills.int.t': 'Integratsiyalar',
    'skills.int': 'Ma’lumotlar qo‘lda ko‘chirilmasligi uchun saytlar, botlar va biznes tizimlarini o‘zaro bog‘lash.',
    'skills.be': 'Veb-ilovalar va botlar uchun REST API hamda server mantiqi.',
    'skills.db.t': 'Ma’lumotlar bazasi',
    'skills.db': 'Relyatsion ma’lumotlar modeli va SQL so‘rovlari.',
    'skills.tools.t': 'Vositalar',
    'skills.tools': 'Versiya nazorati, serverlar va joylashtirish (deployment).',

    'services.eyebrow': 'Xizmatlar',
    'services.title': 'Nimalarda yordam bera olaman.',
    'services.sub': 'Kichik bizneslar, startaplar va shaxsiy brendlar uchun amaliy yechimlar.',
    'sv.1.t': 'Landing sahifalar',
    'sv.1.d': 'Taklifni aniq tushuntiradigan va ariza yig‘adigan tezkor, mobilga mos bir sahifali saytlar.',
    'sv.2.t': 'Biznes veb-saytlar',
    'sv.2.d': 'Tushunarli tuzilma, aloqa formasi va qulay yangilanadigan ko‘p bo‘limli kompaniya saytlari.',
    'sv.3.t': 'Telegram bot yaratish',
    'sv.3.d': 'Telegram Bot API asosida buyurtma, ariza, bildirishnoma va savol-javob botlari.',
    'sv.4.t': 'CRM va biznes avtomatlashtirish',
    'sv.4.d': 'Sayt va botlardan kelgan lidlarni webhook va API orqali CRMga uzatish hamda jamoani darhol xabardor qilish.',
    'sv.5.t': 'Admin panellar',
    'sv.5.d': 'Buyurtmalar, mijozlar va arizalarni bir joyda ko‘rish uchun sodda ichki boshqaruv panellari.',
    'sv.6.t': 'Texnik SEO va optimizatsiya',
    'sv.6.d': 'Asosiy texnik audit: meta ma’lumotlar, indekslash, tuzilma, rasm hajmi va yuklanish tezligi.',

    'projects.eyebrow': 'Tanlangan loyihalar',
    'projects.title': 'Ishlar va konsepsiyalar.',
    'projects.sub': 'Har bir loyiha holati aniq ko‘rsatilgan: yakunlangan ish, jarayonda yoki loyihalanayotgan konsepsiya.',
    'projects.filter': 'Loyihalarni filtrlash',
    'f.all': 'Barchasi',
    'f.done': 'Yakunlangan',
    'f.progress': 'Jarayonda',
    'f.concept': 'Konsepsiya',
    'st.done': 'Yakunlangan',
    'st.progress': 'Jarayonda',
    'st.concept': 'Konsepsiya',

    'p1.type': 'Veb-sayt · Texnik SEO audit',
    'p1.d': 'Veb-sayt ishlari va texnik SEO audit — meta teglar, indekslash, sahifa tuzilmasi, rasm hajmi va tezlikni tekshirish hamda tuzatishlar ro‘yxati.',
    'p2.type': 'Biznes · Brend',
    'p2.d': 'Biznes va brend loyihasi — ADKHAMOV TEA brendi va uning raqamli ko‘rinishini shakllantirish, nomlashdan tortib onlayn taqdimotgacha.',
    'p3.type': 'Platforma konsepsiyasi',
    'p3.d': 'Talabalar fan, narx va sharhlar bo‘yicha repetitorlarni topishi, solishtirishi va bog‘lanishi mumkin bo‘lgan platforma konsepsiyasi.',
    'p4.type': 'Bron qilish konsepsiyasi',
    'p4.d': 'Xizmatni tanlash, bo‘sh vaqtni belgilash va bir necha bosishda bron qilish uchun platforma konsepsiyasi.',
    'p5.type': 'Telegram bot konsepsiyasi',
    'p5.d': 'O‘zbek so‘miga nisbatan valyuta kurslarini ko‘rsatadigan va so‘rov bo‘yicha summani hisoblaydigan Telegram bot konsepsiyasi.',

    'bot.eyebrow': 'Telegram bot & CRM',
    'bot.title': 'Bot va CRM birgalikda qanday ishlaydi.',
    'bot.sub': 'Men quradigan odatiy oqim: mijoz bot bilan gaplashadi, biznes esa tarqoq chat o‘rniga tartibli lid oladi.',
    'bot.s1.t': 'Mijoz botga yozadi',
    'bot.s1.d': 'Telegram ichida katalogni ko‘radi yoki ariza qoldiradi.',
    'bot.s2.t': 'Ma’lumot CRMga tushadi',
    'bot.s2.d': 'Webhook aloqa ma’lumotlari va buyurtma bilan yangi lid yaratadi.',
    'bot.s3.t': 'Jamoa xabardor bo‘ladi',
    'bot.s3.d': 'Menejer darhol xabar oladi va mijoz bilan bog‘lanadi.',
    'bot.note': 'O‘ng tomondagi telefon — namunaviy ma’lumotlar bilan ishlaydigan <strong>interaktiv demo</strong>. U brauzeringizda ishlaydi va real CRMga ulanmagan.',
    'bot.phone': 'Interaktiv Telegram bot demosi',
    'bot.online': 'simulyatsiya · faol',
    'bot.demo': 'Demo',
    'bot.b1': '🛍️ Katalog',
    'bot.b2': '📦 Buyurtma',
    'bot.b3': '📊 CRM lid',
    'bot.b4': '↺ Qayta boshlash',

    'exp.eyebrow': 'Tajriba va ta’lim',
    'exp.title': 'Hozirgacha bo‘lgan yo‘lim.',
    'exp.now': 'Hozirgacha',
    'exp.1.kind': 'Loyihalar',
    'exp.1.t': 'Frontend Dasturchi & Telegram Bot / CRM Integrator',
    'exp.1.org': 'Bizneslar uchun mustaqil loyihalar',
    'exp.1.l1': 'React.js yordamida veb-katalog va do‘kon interfeyslarini yaratish.',
    'exp.1.l2': 'Telegram Bot API orqali mijozlar buyurtma va arizalarini qabul qiluvchi botlar ishlab chiqish.',
    'exp.1.l3': 'Qo‘l mehnatini kamaytirish uchun buyurtma oqimini CRM tizimlari va PostgreSQL bilan bog‘lash.',
    'exp.1.l4': 'Kevurasizlar.uz uchun veb-sayt ishlari va texnik SEO audit.',
    'exp.2.kind': 'Dasturlash',
    'exp.2.t': 'Frontend Dasturlash & Server Boshqaruvi',
    'exp.2.org': 'Veb-ilovalar, API va deployment',
    'exp.2.l1': 'JavaScript (ES6+) va React.js bilan dinamik, modulli veb-ilovalar yaratish.',
    'exp.2.l2': 'Node.js va Express.js da REST API hamda JWT autentifikatsiyasini loyihalash.',
    'exp.2.l3': 'Ubuntu VPS serverlarida ilovalarni sozlash, domen/DNS ulash va zaxira nusxalarini yo‘lga qo‘yish.',
    'exp.3.kind': 'Ta’lim',
    'exp.3.t': 'Bakalavr — Software Engineering',
    'exp.3.l1': 'Hozirda 4-kurs talabasi, akademik ko‘rsatkich (GPA) 4.0+.',
    'exp.3.l2': 'HTML5, CSS3 va JavaScript bo‘yicha poydevor qurib, ilk amaliy loyihalarni yaratish.',

    'contact.eyebrow': 'Bog‘lanish',
    'contact.title': 'Foydali biror narsa <span class="grad-text">yarataylik.</span>',
    'contact.lead': 'Veb-sayt, bot yoki avtomatlashtirish g‘oyangiz haqida yozing. Forma xabaringizni to‘g‘ridan-to‘g‘ri Telegramimga yuboradi, odatda bir kun ichida javob beraman.',
    'contact.phone': 'Telefon',

    'form.title': 'Xabar yuborish',
    'form.via': 'Telegram orqali yetkaziladi',
    'form.name': 'Ismingiz',
    'form.name.ph': 'Masalan: Sardor',
    'form.phone': 'Telefon yoki Telegram',
    'form.msg': 'Loyiha tafsilotlari',
    'form.msg.ph': 'Menga landing sahifa / Telegram bot kerak…',
    'form.send': 'Telegramga yuborish',
    'form.sending': 'Yuborilmoqda…',
    'form.ok': 'Rahmat! Xabaringiz Telegramimga yetkazildi. Tez orada javob beraman.',
    'form.fallback': 'Shuningdek, to‘g‘ridan-to‘g‘ri <a href="https://t.me/AdhamovMuhammadali" target="_blank" rel="noopener noreferrer">Telegram</a> orqali yozishingiz mumkin.',
    'form.privacy': 'Ma’lumotlaringiz faqat xabaringizga javob berish uchun ishlatiladi.',
    'err.name': 'Kamida 2 ta harfdan iborat ismingizni kiriting.',
    'err.phone': 'Telefon raqami yoki @username kiriting.',

    'footer.rights': 'Barcha huquqlar himoyalangan.',
    'footer.top': 'Yuqoriga'
  };

  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    EN[el.dataset.i18n] = el.innerHTML;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    EN[el.dataset.i18nPlaceholder] = el.getAttribute('placeholder') || '';
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    EN[el.dataset.i18nAlt] = el.getAttribute('alt') || '';
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    EN[el.dataset.i18nAriaLabel] = el.getAttribute('aria-label') || '';
  });
  EN['err.name'] = 'Please enter your name (at least 2 characters).';
  EN['err.phone'] = 'Please enter a phone number or Telegram @username.';
  EN['form.sending'] = 'Sending…';

  let currentLang = 'en';

  function setLang(lang) {
    currentLang = lang === 'uz' ? 'uz' : 'en';
    const dict = currentLang === 'uz' ? UZ : EN;
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('portfolio_lang', currentLang); } catch {}

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.dataset.i18nPlaceholder;
      if (dict[k] !== undefined) el.setAttribute('placeholder', dict[k]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const k = el.dataset.i18nAlt;
      if (dict[k] !== undefined) el.setAttribute('alt', dict[k]);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const k = el.dataset.i18nAriaLabel;
      if (dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
    });

    document.querySelectorAll('.lang-toggle button').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
    });

    resetBotChat();
  }

  document.querySelectorAll('.lang-toggle button').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  // ---------- 2. Header scroll state & mobile menu ----------
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menu-btn');

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function toggleMenu(force) {
    const open = force !== undefined ? force : !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    const use = menuBtn.querySelector('use');
    if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
  }
  menuBtn?.addEventListener('click', () => toggleMenu());
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav?.classList.contains('is-open')) toggleMenu(false);
  });

  // ---------- 3. Active nav highlight & Reveal-on-scroll ----------
  const sections = [...document.querySelectorAll('main > section[id]')];
  const navLinks = [...document.querySelectorAll('.nav__link')];
  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + id));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((s) => navObs.observe(s));

    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.03, rootMargin: '0px 0px -10px 0px' });
    document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
  }

  // ---------- 4. Pointer spotlight on cards & magnetic buttons ----------
  if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.16;
        const dy = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.setProperty('--bx', dx.toFixed(1) + 'px');
        btn.style.setProperty('--by', dy.toFixed(1) + 'px');
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.setProperty('--bx', '0px');
        btn.style.setProperty('--by', '0px');
      });
    });
  }

  // ---------- 5. Project filters + accurate counts ----------
  const projects = [...document.querySelectorAll('#project-list .project')];
  const filterBtns = [...document.querySelectorAll('.filter[data-filter]')];
  filterBtns.forEach((btn) => {
    const f = btn.dataset.filter;
    const n = f === 'all' ? projects.length : projects.filter((p) => p.dataset.status === f).length;
    const countEl = btn.querySelector('.count');
    if (countEl) countEl.textContent = String(n);
    if (n === 0) btn.hidden = true;

    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      projects.forEach((p) => p.classList.toggle('is-hidden', f !== 'all' && p.dataset.status !== f));
    });
  });

  // ---------- 6. Interactive Telegram Bot Demo (clearly simulated) ----------
  const chat = document.getElementById('chat');
  const chatActions = document.getElementById('chat-actions');
  let botTimer = null;

  const BOT_COPY = {
    en: {
      welcome: 'Hi! This is an <b>interactive demo bot</b>. Tap any button below to preview how orders and CRM leads flow.<small>simulated · sample data</small>',
      catalog: { user: '🛍️ Catalogue', bot: '<b>Sample categories:</b><br>• Classic blends (sample)<br>• Gift boxes (sample)<br>• Accessories (sample)<small>simulated · not live inventory</small>' },
      order: { user: '📦 Place order', bot: '<b>Sample order preview</b><br>Item: Demo item × 1<br>Status: Ready to send to CRM webhook<small>simulated · no real order created</small>' },
      crm: { user: '📊 CRM lead', bot: '<b>Sample CRM payload</b><br>Source: Telegram Bot<br>Payload: { name, contact, item }<br>Next step: Manager notification<small>simulated · not connected to a live CRM</small>' }
    },
    uz: {
      welcome: 'Assalomu alaykum! Bu <b>interaktiv demo bot</b>. Buyurtma va CRM oqimini ko‘rish uchun quyidagi tugmalardan birini bosing.<small>simulyatsiya · namunaviy ma’lumot</small>',
      catalog: { user: '🛍️ Katalog', bot: '<b>Namunaviy bo‘limlar:</b><br>• Klassik to‘plamlar (namuna)<br>• Sovg‘a qutilari (namuna)<br>• Aksessuarlar (namuna)<small>simulyatsiya · real ombor emas</small>' },
      order: { user: '📦 Buyurtma', bot: '<b>Namunaviy buyurtma</b><br>Mahsulot: Demo mahsulot × 1<br>Holat: CRM webhookga yuborishga tayyor<small>simulyatsiya · real buyurtma emas</small>' },
      crm: { user: '📊 CRM lid', bot: '<b>Namunaviy CRM so‘rovi</b><br>Manba: Telegram Bot<br>Ma’lumot: { ism, aloqa, mahsulot }<br>Keyingi qadam: Menejerga bildirishnoma<small>simulyatsiya · real CRMga ulanmagan</small>' }
    }
  };

  function appendMsg(html, me = false) {
    if (!chat) return null;
    const el = document.createElement('div');
    el.className = 'msg' + (me ? ' msg--me' : '');
    el.innerHTML = html;
    chat.appendChild(el);
    chat.scrollTop = chat.scrollHeight;
    return el;
  }

  function resetBotChat() {
    if (botTimer) { clearTimeout(botTimer); botTimer = null; }
    if (!chat) return;
    chat.innerHTML = '';
    appendMsg(BOT_COPY[currentLang].welcome, false);
    chatActions?.querySelectorAll('button').forEach((b) => { b.disabled = false; });
  }

  chatActions?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-bot]');
    if (!btn) return;
    const action = btn.dataset.bot;
    if (action === 'reset') { resetBotChat(); return; }
    const step = BOT_COPY[currentLang][action];
    if (!step) return;

    appendMsg(step.user, true);
    const buttons = [...chatActions.querySelectorAll('button:not(.reset)')];
    buttons.forEach((b) => { b.disabled = true; });

    const typing = appendMsg('<i></i><i></i><i></i>', false);
    typing?.classList.add('msg--typing');

    const delay = prefersReduced ? 40 : 420;
    botTimer = setTimeout(() => {
      typing?.remove();
      appendMsg(step.bot, false);
      buttons.forEach((b) => { b.disabled = false; });
      botTimer = null;
    }, delay);
  });

  // ---------- 7. Contact form validation + /api/send-telegram ----------
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('form-name');
  const phoneInput = document.getElementById('form-phone');
  const msgInput = document.getElementById('form-message');
  const hpInput = document.getElementById('form-website');
  const errName = document.getElementById('err-name');
  const errPhone = document.getElementById('err-phone');
  const msgCount = document.getElementById('msg-count');
  const submitBtn = document.getElementById('submit-btn');
  const alertOk = document.getElementById('form-success');
  const alertErr = document.getElementById('form-error');
  const alertErrText = document.getElementById('form-error-text');

  msgInput?.addEventListener('input', () => {
    if (msgCount) msgCount.textContent = `${msgInput.value.length} / 2000`;
  });

  function setFieldError(input, errEl, msg) {
    if (!input || !errEl) return;
    errEl.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validateForm() {
    const dict = currentLang === 'uz' ? UZ : EN;
    const n = nameInput.value.trim();
    const p = phoneInput.value.trim();
    let ok = true;

    if (n.length < 2) {
      setFieldError(nameInput, errName, dict['err.name']);
      ok = false;
    } else {
      setFieldError(nameInput, errName, '');
    }

    if (p.length < 3) {
      setFieldError(phoneInput, errPhone, dict['err.phone']);
      ok = false;
    } else {
      setFieldError(phoneInput, errPhone, '');
    }

    if (!ok) {
      (n.length < 2 ? nameInput : phoneInput).focus();
    }
    return ok;
  }

  nameInput?.addEventListener('input', () => { if (nameInput.getAttribute('aria-invalid') === 'true') validateForm(); });
  phoneInput?.addEventListener('input', () => { if (phoneInput.getAttribute('aria-invalid') === 'true') validateForm(); });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertOk.hidden = true;
    alertErr.hidden = true;
    if (!validateForm()) return;

    const dict = currentLang === 'uz' ? UZ : EN;
    const origHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>${dict['form.sending']}</span>`;

    try {
      const res = await fetch('/api/send-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          message: msgInput.value.trim(),
          website: hpInput?.value || ''
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || data.error || `HTTP ${res.status}`);
      }
      alertOk.hidden = false;
      form.reset();
      if (msgCount) msgCount.textContent = '0 / 2000';
      setFieldError(nameInput, errName, '');
      setFieldError(phoneInput, errPhone, '');
    } catch (err) {
      alertErrText.textContent = err.message + '.';
      alertErr.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origHTML;
    }
  });

  // ---------- 8. Year & initial language ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));

  // Check CV PDF on click so missing file doesn't trigger a 404 on page load
  const cvLink = document.getElementById('cv-link');
  if (cvLink) {
    cvLink.addEventListener('click', async (e) => {
      const href = cvLink.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      e.preventDefault();
      try {
        const r = await fetch(href, { method: 'HEAD' });
        if (r.ok) {
          const a = document.createElement('a');
          a.href = href;
          a.download = '';
          document.body.appendChild(a);
          a.click();
          a.remove();
          return;
        }
      } catch {}
      document.getElementById('contact')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  let savedLang = 'en';
  try {
    const stored = localStorage.getItem('portfolio_lang');
    if (stored === 'uz' || stored === 'en') savedLang = stored;
  } catch {}
  setLang(savedLang);
})();
