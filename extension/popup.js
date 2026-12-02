(function () {
  'use strict';

  const i18n = {
    ar: {
      ext_sub: 'تحويل الصفحة الحالية فوراً',
      url_label: 'رابط الصفحة / النص',
      grab_tab: 'استخدام رابط التبويب الحالي',
      fg_color: 'الرمز',
      bg_color: 'الخلفية',
      transparent: 'شفاف',
      frame: 'إطار',
      dots_style: 'النمط:',
      s_square: 'مربع',
      s_dots: 'دوائر',
      s_rounded: 'ناعم',
      s_classy: 'عصري',
      copy_btn: 'نسخ',
      open_full: 'فتح الاستوديو الكامل ↗',
      copied: 'تم النسخ!',
      saved: 'تم التحميل!'
    },
    en: {
      ext_sub: 'Instant QR for current tab',
      url_label: 'Page URL / Text',
      grab_tab: 'Grab active tab URL',
      fg_color: 'Code',
      bg_color: 'BG',
      transparent: 'Clear',
      frame: 'Frame',
      dots_style: 'Style:',
      s_square: 'Square',
      s_dots: 'Dots',
      s_rounded: 'Round',
      s_classy: 'Classy',
      copy_btn: 'Copy',
      open_full: 'Open Full Studio ↗',
      copied: 'Copied!',
      saved: 'Downloaded!'
    }
  };

  const state = {
    lang: 'ar',
    theme: 'dark',
    url: 'https://github.com/AMK500/Create_a-QR_code',
    fgColor: '#0f172a',
    bgColor: '#ffffff',
    transparent: false,
    frame: true,
    dotsType: 'square'
  };

  let qrInstance = null;

  const el = {
    langBtn: document.getElementById('extLangBtn'),
    themeBtn: document.getElementById('extThemeBtn'),
    urlInput: document.getElementById('extUrlInput'),
    grabTabBtn: document.getElementById('extCurrentTabBtn'),
    qrFrame: document.getElementById('extQrFrame'),
    qrContainer: document.getElementById('extQrContainer'),
    fgColor: document.getElementById('extFgColor'),
    bgColor: document.getElementById('extBgColor'),
    bgWrap: document.getElementById('extBgColorWrap'),
    transparent: document.getElementById('extTransparent'),
    frameToggle: document.getElementById('extFrameToggle'),
    dotsGroup: document.getElementById('extDotsGroup'),
    pngBtn: document.getElementById('extPngBtn'),
    svgBtn: document.getElementById('extSvgBtn'),
    copyBtn: document.getElementById('extCopyBtn'),
    toast: document.getElementById('extToast')
  };

  function showToast(msg) {
    el.toast.textContent = msg;
    setTimeout(() => {
      if (el.toast.textContent === msg) el.toast.textContent = '';
    }, 2200);
  }

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    el.langBtn.textContent = lang === 'ar' ? 'EN' : 'AR';
    const t = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const k = node.getAttribute('data-i18n');
      if (t[k]) node.textContent = t[k];
    });
    savePrefs();
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.body.classList.toggle('theme-light', theme === 'light');
    document.body.classList.toggle('theme-dark', theme !== 'light');
    el.themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
    savePrefs();
  }

  function savePrefs() {
    const prefs = {
      lang: state.lang,
      theme: state.theme,
      fgColor: state.fgColor,
      bgColor: state.bgColor,
      transparent: state.transparent,
      frame: state.frame,
      dotsType: state.dotsType
    };
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ qr_ext_prefs: prefs });
    } else {
      localStorage.setItem('qr_ext_prefs', JSON.stringify(prefs));
    }
  }

  function loadPrefs(cb) {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(['qr_ext_prefs'], (res) => {
        if (res && res.qr_ext_prefs) Object.assign(state, res.qr_ext_prefs);
        cb();
      });
    } else {
      try {
        const raw = localStorage.getItem('qr_ext_prefs');
        if (raw) Object.assign(state, JSON.parse(raw));
      } catch (_) {}
      cb();
    }
  }

  function buildOptions(size = 190, type = 'canvas') {
    return {
      width: size,
      height: size,
      type,
      data: state.url.trim() || 'https://github.com/AMK500/Create_a-QR_code',
      margin: 6,
      qrOptions: { errorCorrectionLevel: 'Q' },
      dotsOptions: { color: state.fgColor, type: state.dotsType },
      backgroundOptions: {
        color: state.transparent ? 'rgba(0,0,0,0)' : state.bgColor
      },
      cornersSquareOptions: { color: state.fgColor, type: 'square' },
      cornersDotOptions: { color: state.fgColor, type: 'square' }
    };
  }

  function renderQR() {
    el.qrFrame.classList.toggle('no-frame', !state.frame);
    el.qrFrame.classList.toggle('is-transparent', state.transparent);
    if (!state.transparent) {
      el.qrFrame.style.backgroundColor = state.bgColor;
    }
    el.bgWrap.style.opacity = state.transparent ? '0.4' : '1';
    el.bgWrap.style.pointerEvents = state.transparent ? 'none' : 'auto';

    if (typeof QRCodeStyling === 'undefined') return;
    const opts = buildOptions(190, 'canvas');
    if (!qrInstance) {
      qrInstance = new QRCodeStyling(opts);
      el.qrContainer.innerHTML = '';
      qrInstance.append(el.qrContainer);
    } else {
      qrInstance.update(opts);
    }
  }

  async function buildFramedCanvas(size = 900) {
    const qr = new QRCodeStyling(buildOptions(size, 'canvas'));
    const blob = await qr.getRawData('png');
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = URL.createObjectURL(blob);
    });

    const pad = state.frame ? Math.round(size * 0.08) : 0;
    const borderW = state.frame ? Math.round(size * 0.01) : 0;
    const total = size + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = total;
    canvas.height = total;
    const ctx = canvas.getContext('2d');

    if (!state.transparent) {
      ctx.fillStyle = state.bgColor;
      ctx.fillRect(0, 0, total, total);
    }
    if (state.frame && borderW > 0) {
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = borderW;
      ctx.strokeRect(borderW / 2, borderW / 2, total - borderW, total - borderW);
    }
    ctx.drawImage(img, pad, pad, size, size);
    return canvas;
  }

  function grabActiveTabUrl() {
    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.query) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs[0] && tabs[0].url && !tabs[0].url.startsWith('chrome://')) {
          state.url = tabs[0].url;
          el.urlInput.value = state.url;
          renderQR();
        }
      });
    }
  }

  function bindEvents() {
    el.langBtn.addEventListener('click', () => applyLang(state.lang === 'ar' ? 'en' : 'ar'));
    el.themeBtn.addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));

    el.urlInput.addEventListener('input', (e) => {
      state.url = e.target.value;
      renderQR();
    });

    el.grabTabBtn.addEventListener('click', grabActiveTabUrl);

    el.fgColor.addEventListener('input', (e) => {
      state.fgColor = e.target.value;
      savePrefs();
      renderQR();
    });

    el.bgColor.addEventListener('input', (e) => {
      state.bgColor = e.target.value;
      savePrefs();
      renderQR();
    });

    el.transparent.addEventListener('change', (e) => {
      state.transparent = e.target.checked;
      savePrefs();
      renderQR();
    });

    el.frameToggle.addEventListener('change', (e) => {
      state.frame = e.target.checked;
      savePrefs();
      renderQR();
    });

    el.dotsGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.dot-pill');
      if (!btn) return;
      el.dotsGroup.querySelectorAll('.dot-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.dotsType = btn.dataset.val;
      savePrefs();
      renderQR();
    });

    el.pngBtn.addEventListener('click', async () => {
      const canvas = await buildFramedCanvas(1000);
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `qr-${Date.now()}.png`;
      a.click();
      showToast(i18n[state.lang].saved);
    });

    el.svgBtn.addEventListener('click', async () => {
      const svgQr = new QRCodeStyling(buildOptions(1000, 'svg'));
      await svgQr.download({ name: `qr-${Date.now()}`, extension: 'svg' });
      showToast(i18n[state.lang].saved);
    });

    el.copyBtn.addEventListener('click', async () => {
      try {
        const canvas = await buildFramedCanvas(800);
        const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast(i18n[state.lang].copied);
      } catch (err) {
        console.error(err);
      }
    });
  }

  loadPrefs(() => {
    el.fgColor.value = state.fgColor;
    el.bgColor.value = state.bgColor;
    el.transparent.checked = state.transparent;
    el.frameToggle.checked = state.frame;
    el.dotsGroup.querySelectorAll('.dot-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.val === state.dotsType);
    });
    el.urlInput.value = state.url;

    applyLang(state.lang);
    applyTheme(state.theme);
    bindEvents();
    renderQR();
    grabActiveTabUrl();
  });
})();
