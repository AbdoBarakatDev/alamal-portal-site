/* Alamal Portal landing page: language (AR/EN), theme, gallery and viewer. */
(function () {
  'use strict';

  // Screens shown in the gallery, in order. Images: assets/screens/ar/<id>.webp
  // (the app's Arabic screens on both page languages; captions are translated).
  var SCREENS = [
    { id: 'home', ar: ['الرئيسية', 'ما يحتاج انتباهك وملخص منح أسرتك في نظرة واحدة.'], en: ['Dashboard', 'What needs your attention and your family’s grants at a glance.'] },
    { id: 'grants', ar: ['المنح', 'كل منحة نقدية أو عينية بتاريخها وقيمتها، مع التصفية.'], en: ['Grants', 'Every cash or in-kind grant with its date and value, with filters.'] },
    { id: 'family', ar: ['ملف العائلة', 'بيانات الأسرة والوالدين والأبناء والهواتف والدخل.'], en: ['Family profile', 'Family, parents, children, phones and income in one place.'] },
    { id: 'issues', ar: ['بيانات تحتاج إلى تصحيح', 'كل معلومة ناقصة أو خاطئة، مع سهم يفتح تصحيحها مباشرة.'], en: ['Information to correct', 'Every missing or wrong detail, each with a direct fix.'] },
    { id: 'fix', ar: ['تصحيح البيانات', 'صحّح عدة مشكلات وأرسلها معًا في طلب واحد.'], en: ['Correct your data', 'Fix several problems and send them together in one request.'] },
    { id: 'request', ar: ['تفاصيل الطلب', 'قرار الجمعية في كل تعديل، مع ملاحظة المراجع.'], en: ['Request details', 'The association’s decision on each change, with the reviewer’s note.'] },
    { id: 'notifications', ar: ['الإشعارات', 'منحة جديدة أو مراجعة طلب؟ يصلك إشعار فورًا.'], en: ['Notifications', 'A new grant or a reviewed request? You hear about it right away.'] },
    { id: 'settings', ar: ['الإعدادات', 'المظهر واللغة والأجهزة المسجّل دخولها بحسابك.'], en: ['Settings', 'Appearance, language and the phones signed in to your account.'] },
    { id: 'login', ar: ['تسجيل الدخول', 'بالرقم القومي ورقم العائلة المسجّلين لدى الجمعية.'], en: ['Sign in', 'With the national ID and family number registered with the association.'] },
    { id: 'home-dark', ar: ['الوضع الداكن', 'مريح للعين ليلًا، ويتبع إعدادات هاتفك.'], en: ['Dark mode', 'Easy on the eyes at night, and follows your phone’s setting.'] }
  ];

  var EN = {
    pageTitle: 'Alamal Portal — the family app',
    pageDescription: 'Alamal Portal: follow your family’s grants, correct your data in one request and get the association’s notifications — in Arabic and English.',
    skip: 'Skip to content',
    brand: 'Alamal Portal',
    navLabel: 'Sections',
    navFeatures: 'Features',
    navScreens: 'Screens',
    navHow: 'How it works',
    navPrivacy: 'Privacy',
    navDownload: 'Download',
    themeToggle: 'Toggle theme',
    eyebrow: 'The app for families registered with the association',
    heroTitle: 'Your family’s file with the association, in your pocket',
    heroLead: 'Follow your family’s grants, see what in your data needs correcting, and send all your changes in one request for the association to review — in Arabic or English.',
    ctaDownload: 'Download for Android',
    ctaScreens: 'Browse the screens',
    howInstall: 'How to install',
    chipsLabel: 'Highlights',
    chip1: 'Arabic & English',
    chip2: 'Light & dark',
    chip3: 'Direct download for Android',
    featEyebrow: 'Features',
    featTitle: 'Everything your family needs, in one place',
    f1Title: 'Your family’s grants',
    f1Body: 'The total your family has received, and every cash or in-kind grant with its date and value, filtered by type and association.',
    f2Title: 'Family profile',
    f2Body: 'Your family, parents, children, phones and income sources exactly as the association has them on file.',
    f3Title: 'Information to correct',
    f3Body: 'The app lists every missing or wrong detail, and one tap opens the right person and field to fix it.',
    f4Title: 'One change request',
    f4Body: 'Correct what you need and send everything together, with ID-card photos straight from the camera. The association reviews each change before it is applied.',
    f5Title: 'Association notifications',
    f5Body: 'Know as soon as a new grant is added or your request is reviewed, with a count of what you haven’t read.',
    f6Title: 'Your devices, your control',
    f6Body: 'See every phone signed in to your account, and sign out any device you don’t recognise from Settings.',
    scrEyebrow: 'Screens',
    scrTitle: 'A tour of the app',
    scrHint: 'Tap any screen to see it full size.',
    prev: 'Previous',
    next: 'Next',
    close: 'Close',
    sampleNote: 'Screens show sample data for a fictional family, not a real one.',
    fixEyebrow: 'Correcting your data',
    fixTitle: 'Fix everything, send it once',
    fix1: 'An arrow beside each problem opens the exact field to correct.',
    fix2: 'Photograph the ID card (front and back) or choose it from your photos.',
    fix3: 'Your changes are saved on your phone as you go, until you send them.',
    fix4: 'Send what is ready now; the rest stays saved for a later request.',
    fix5: 'Follow the association’s decision on every change: approved or rejected, with its note.',
    altFix: 'The correct-your-data screen',
    howEyebrow: 'How it works',
    howTitle: 'Three simple steps',
    s1Title: 'Sign in',
    s1Body: 'With the national ID and family number registered with the association. No new password needed.',
    s2Title: 'Review your file',
    s2Body: 'Your grants, your family’s data and what needs correcting, on the home screen.',
    s3Title: 'Send your changes',
    s3Body: 'The association reviews them and applies the approved ones, and you are notified of the result.',
    prvEyebrow: 'Privacy & security',
    prvTitle: 'Your data stays between you and your association',
    p1Title: 'Encrypted connection',
    p1Body: 'Every connection to the association’s server uses HTTPS, and your sign-in is kept in the phone’s secure storage.',
    p2Title: 'Drafts stay on your phone',
    p2Body: 'Nothing reaches the association until you tap “Send”, and drafts are deleted when you sign out.',
    p3Title: 'No change without review',
    p3Body: 'Your family’s data only changes after the association approves each change.',
    dlTitle: 'Download Alamal Portal',
    dlBody: 'For families registered with the association: sign in with your national ID and family number.',
    ctaDownloadShort: 'Download for Android',
    installTitle: 'How to install',
    dl1: 'Tap \u201cDownload\u201d and wait for the file to finish downloading.',
    dl2: 'Open the file from your notifications or the Downloads folder.',
    dl3: 'If asked, allow installing apps from this source, then tap \u201cInstall\u201d.',
    iosNote: 'The iPhone version isn\u2019t available for direct download yet.',
    dlMeta: 'Version {0} \u00b7 {1} MB \u00b7 Android 7.0 or newer',
    footNote: 'Screens shown use sample data.',
    viewerCount: '{0} of {1}'
  };

  var AR_EXTRA = {
    pageTitle: document.title,
    pageDescription: document.querySelector('meta[name="description"]').content,
    viewerCount: '{0} من {1}',
    dlMeta: 'الإصدار {0} · {1} ميجابايت · Android 7.0 أو أحدث'
  };

  // The newest APK on GitHub Releases. The download buttons link to
  // releases/latest/download/alamal-portal.apk, so they always fetch the
  // newest build; this only fills in the version and size shown beside them.
  var RELEASE_API = 'https://api.github.com/repos/AbdoBarakatDev/alamal-portal-site/releases/latest';
  var release = { version: '1.0.0', sizeMb: 57 };

  function renderRelease() {
    document.querySelectorAll('[data-dl-meta]').forEach(function (el) {
      el.textContent = t('dlMeta')
        .replace('{0}', release.version)
        .replace('{1}', String(release.sizeMb));
    });
  }

  var root = document.documentElement;
  var langBtn = document.getElementById('langToggle');
  var themeBtn = document.getElementById('themeToggle');
  var gallery = document.getElementById('gallery');
  var viewer = document.getElementById('viewer');
  var viewerImg = document.getElementById('viewerImg');
  var viewerTitle = document.getElementById('viewerTitle');
  var viewerBody = document.getElementById('viewerBody');
  var viewerCount = document.getElementById('viewerCount');

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  function recall(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  // The Arabic text lives in the HTML; remember it so English can be undone.
  var AR = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    AR[el.dataset.i18n] = el.textContent;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    AR[el.dataset.i18nAria] = el.getAttribute('aria-label');
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
    AR[el.dataset.i18nAlt] = el.getAttribute('alt') || '';
  });
  Object.keys(AR_EXTRA).forEach(function (k) { AR[k] = AR_EXTRA[k]; });

  var lang = 'ar';

  function t(key) {
    var dict = lang === 'en' ? EN : AR;
    return dict[key] != null ? dict[key] : (AR[key] || key);
  }

  function screenSrc(id) {
    return 'assets/screens/ar/' + id + '.webp';
  }

  function applyLanguage(next) {
    lang = next === 'en' ? 'en' : 'ar';
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');
    document.querySelector('meta[name="description"]').content = t('pageDescription');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t(el.dataset.i18nAlt));
    });
    document.querySelectorAll('img[data-screen]').forEach(function (img) {
      img.src = screenSrc(img.dataset.screen);
    });

    langBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
    langBtn.lang = lang === 'ar' ? 'en' : 'ar';
    renderGallery();
    renderRelease();
    if (viewer.open) showShot(current);
  }

  // ── Gallery ──────────────────────────────────────────

  function renderGallery() {
    gallery.textContent = '';
    SCREENS.forEach(function (screen, index) {
      var copy = screen[lang];
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'shot';
      button.setAttribute('aria-label', copy[0] + ' — ' + copy[1]);
      button.innerHTML =
        '<figure class="phone"><img alt="" width="1179" height="2556" loading="lazy" decoding="async"></figure>' +
        '<h3></h3><p></p>';
      var img = button.querySelector('img');
      img.src = screenSrc(screen.id);
      img.alt = copy[0];
      button.querySelector('h3').textContent = copy[0];
      button.querySelector('p').textContent = copy[1];
      button.addEventListener('click', function () { openViewer(index); });
      gallery.appendChild(button);
    });
  }

  document.querySelectorAll('[data-scroll]').forEach(function (button) {
    button.addEventListener('click', function () {
      var step = Number(button.dataset.scroll);
      // In RTL the gallery scrolls toward negative x.
      var direction = root.dir === 'rtl' ? -1 : 1;
      var card = gallery.querySelector('.shot');
      var amount = card ? card.getBoundingClientRect().width + 28 : 280;
      gallery.scrollBy({ left: step * direction * amount * 2, behavior: 'smooth' });
    });
  });

  // ── Viewer ───────────────────────────────────────────

  var current = 0;
  var opener = null;

  function showShot(index) {
    current = (index + SCREENS.length) % SCREENS.length;
    var screen = SCREENS[current];
    var copy = screen[lang];
    viewerImg.src = screenSrc(screen.id);
    viewerImg.alt = copy[0];
    viewerTitle.textContent = copy[0];
    viewerBody.textContent = copy[1];
    viewerCount.textContent = t('viewerCount')
      .replace('{0}', String(current + 1))
      .replace('{1}', String(SCREENS.length));
    // Warm the neighbours so arrows feel instant.
    [current + 1, current - 1].forEach(function (i) {
      var id = SCREENS[(i + SCREENS.length) % SCREENS.length].id;
      var pre = new Image();
      pre.src = screenSrc(id);
    });
  }

  function openViewer(index) {
    opener = document.activeElement;
    showShot(index);
    if (typeof viewer.showModal === 'function') viewer.showModal();
    else viewer.setAttribute('open', '');
    document.getElementById('viewerClose').focus();
  }

  function closeViewer() {
    if (viewer.open) viewer.close();
  }

  viewer.addEventListener('close', function () {
    if (opener && opener.focus) opener.focus();
  });
  document.getElementById('viewerClose').addEventListener('click', closeViewer);
  document.getElementById('viewerPrev').addEventListener('click', function () { showShot(current - 1); });
  document.getElementById('viewerNext').addEventListener('click', function () { showShot(current + 1); });
  viewer.addEventListener('click', function (event) {
    if (event.target === viewer || event.target.classList.contains('viewer__stage')) closeViewer();
  });
  viewer.addEventListener('keydown', function (event) {
    var rtl = root.dir === 'rtl';
    if (event.key === 'ArrowLeft') showShot(current + (rtl ? 1 : -1));
    else if (event.key === 'ArrowRight') showShot(current + (rtl ? -1 : 1));
  });

  var touchX = null;
  viewer.addEventListener('touchstart', function (event) {
    touchX = event.touches[0].clientX;
  }, { passive: true });
  viewer.addEventListener('touchend', function (event) {
    if (touchX == null) return;
    var dx = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 50) return;
    // Swiping toward the reading direction goes forward.
    var forward = root.dir === 'rtl' ? dx > 0 : dx < 0;
    showShot(current + (forward ? 1 : -1));
  });

  // ── Theme & language toggles ─────────────────────────

  themeBtn.addEventListener('click', function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    store('theme', root.dataset.theme);
  });

  langBtn.addEventListener('click', function () {
    var next = lang === 'ar' ? 'en' : 'ar';
    store('lang', next);
    applyLanguage(next);
    var url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    history.replaceState(null, '', url);
  });

  document.getElementById('year').textContent = String(new Date().getFullYear());

  var requested = new URLSearchParams(window.location.search).get('lang') || recall('lang');
  applyLanguage(requested === 'en' ? 'en' : 'ar');

  if (window.fetch) {
    fetch(RELEASE_API, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) {
        if (!data) return;
        var version = String(data.tag_name || '').replace(/^v/, '');
        if (version) release.version = version;
        (data.assets || []).forEach(function (asset) {
          if (asset.name === 'alamal-portal.apk') release.sizeMb = Math.round(asset.size / 1048576);
        });
        renderRelease();
      })
      .catch(function () {});
  }
})();
