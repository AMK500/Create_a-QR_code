/**
 * QR Code Studio - Main Application Logic
 * Supports real-time rendering, full bilingual (AR / EN) switching,
 * dark / light theme, custom colors, background transparency,
 * outer frame & background border styling, shapes, logo upload,
 * and multi-format download (PNG, SVG, PDF, WEBP).
 */

(function () {
    'use strict';

    // -------------------------------------------------------------
    // Translations Dictionary
    // -------------------------------------------------------------
    const translations = {
        ar: {
            page_title: 'QR Code Studio | صانع رموز QR الاحترافي',
            badge_pro: 'PRO',
            lang_label: 'English',
            hero_title: 'حوّل أي رابط إلى <span class="gradient-text">رمز QR</span> احترافي',
            hero_subtitle: 'خصص الألوان، الشفافية، الإطارات، والشعار، وحمّل الرمز بصيغ متعددة بجودة فائقة تناسب الطباعة والويب',
            
            // Tabs
            tab_url: 'رابط URL',
            tab_text: 'نص حر',
            tab_whatsapp: 'واتساب',
            tab_wifi: 'واي فاي',
            tab_email: 'بريد إلكتروني',
            tab_phone: 'هاتف',

            // Labels & Placeholders
            label_url: 'أدخل الرابط الإلكتروني (URL)',
            placeholder_url: 'https://example.com',
            label_text: 'أدخل النص المراد تحويله',
            placeholder_text: 'اكتب أي نص أو رسالة هنا...',
            label_wa_phone: 'رقم الهاتف (مع الرمز الدولي بدون +)',
            placeholder_wa_phone: '201012345678',
            label_wa_msg: 'رسالة أولية (اختياري)',
            placeholder_wa_msg: 'مرحباً، أود الاستفسار عن...',
            label_wifi_ssid: 'اسم الشبكة (SSID)',
            placeholder_wifi_ssid: 'MyHomeNetwork',
            label_wifi_type: 'نوع التشفير',
            wifi_nopass: 'بدون كلمة سر',
            label_wifi_pass: 'كلمة مرور الشبكة',
            placeholder_wifi_pass: '••••••••',
            label_email_to: 'البريد الإلكتروني المستلم',
            placeholder_email_to: 'name@example.com',
            label_email_sub: 'موضوع الرسالة',
            placeholder_email_sub: 'عنوان الاستفسار',
            label_email_body: 'نص الرسالة',
            placeholder_email_body: 'اكتب محتوى الرسالة هنا...',
            label_phone: 'رقم الهاتف للاتصال المباشر',
            placeholder_phone: '+20 10 1234 5678',

            // Colors
            sec_colors: 'الألوان والشفافية',
            label_fg_color: 'لون رمز QR',
            desc_fg_color: 'اللون الرئيسي للرمز ونقاطه',
            palette_presets: 'ألوان سريعة:',
            label_bg_transparent: 'خلفية شفافة (Transparent)',
            desc_bg_transparent: 'تفريغ الخلفية كلياً لدمج الرمز فوق أي تصميم',
            label_bg_color: 'لون الخلفية',
            desc_bg_color: 'لون المساحة المحيطة وخلفية الرمز',

            // Frame & Background Border (NEW)
            sec_frame: 'إطار وخلفية الرمز',
            label_frame_style: 'نمط الإطار المحيط',
            frame_card: 'كارت أنيق',
            frame_outline: 'خط خارجي',
            frame_badge: 'شارة (Scan Me)',
            frame_none: 'بدون إطار إضافي',
            label_frame_padding: 'سماكة إطار الخلفية حول الرمز',
            label_frame_border: 'سماكة خط الإطار الخارجي',
            label_frame_radius: 'انحناء زوايا الإطار (Border Radius)',
            label_frame_color: 'لون خط الإطار',
            desc_frame_color: 'لون الخط الفاصل المحيط بإطار الخلفية',
            label_badge_text: 'نص شارة الإطار',

            // Shapes & Style
            sec_style: 'الأشكال والأنماط',
            label_dots_style: 'شكل نقاط الرمز الداخلية',
            shape_square: 'مربعات',
            shape_dots: 'دوائر',
            shape_rounded: 'حواف ناعمة',
            shape_extra_rounded: 'دائرية كلياً',
            shape_classy: 'عصري',
            shape_classy_rounded: 'عصري ناعم',
            label_corners_square_style: 'شكل مربعات الزوايا الرئيسية',
            shape_circle: 'دائري',
            label_corners_dot_style: 'شكل نقطة مركز الزوايا',

            // Logo
            sec_logo: 'إضافة شعار بالمنتصف',
            upload_logo_text: 'اسحب وأفلت شعارك هنا أو اضغط للاختيار',
            upload_logo_hint: 'يدعم صيغ PNG, SVG, JPG (يفضل خلفية شفافة)',
            btn_remove_logo: 'إزالة الشعار',

            // Dimensions & Quality
            sec_dimensions: 'الدقة وتصحيح الأخطاء',
            label_size: 'دقة الصورة عند التحميل',
            label_margin: 'الهامش المحيط (Padding)',
            label_ecc: 'مستوى تصحيح الأخطاء (Error Correction)',
            desc_ecc: 'كلما زاد المستوى زادت إمكانية قراءة الرمز عند تلفه أو عند إضافة شعار',

            // Preview & Actions
            preview_badge: 'معاينة حية ومباشرة',
            btn_reset: 'إعادة ضبط',
            meta_type: 'النوع:',
            meta_status: 'الخلفية:',
            meta_transparent: 'شفافة',
            meta_opaque: 'معتم',
            export_title: 'تحميل الرمز بصيغ متعددة:',
            format_png_sub: 'دقة فائقة للصور',
            format_svg_sub: 'فيكتور غير محدود',
            format_pdf_sub: 'مستند للطباعة',
            format_webp_sub: 'حجم فائق الصغر',
            btn_copy_clipboard: 'نسخ صورة الرمز إلى الحافظة',
            footer_created: 'تم التطوير بكل شغف',

            // Toasts
            toast_copied: 'تم نسخ صورة الرمز المؤطر إلى الحافظة بنجاح!',
            toast_downloading: 'جاري تحضير ملف {ext}...',
            toast_download_done: 'تم تحميل ملف {ext} بنجاح!',
            toast_reset_done: 'تمت استعادة الإعدادات الافتراضية',
            toast_empty_input: 'يرجى إدخال رابط أو نص لإنشاء الرمز',
            toast_copy_failed: 'تعذر النسخ التلقائي، يمكنك تحميل الصورة بدلاً من ذلك',

            // Install & Extension Hub
            nav_install: 'تثبيت الإضافة / التطبيق',
            modal_title: 'تثبيت QR Code Studio على جهازك ومتصفحك',
            modal_subtitle: 'اختر الطريقة المناسبة للوصول السريع والعمل بدون إنترنت',
            tab_ext: 'إضافة للمتصفح (Extension)',
            tab_pwa: 'تطبيق مستقل على الجهاز (PWA)',
            ext_highlight: 'تحويل أي موقع تتصفحه إلى رمز QR بضغطة واحدة من شريط المتصفح!',
            ext_desc: 'تعمل الإضافة مباشرة على متصفحات Chrome و Microsoft Edge و Brave بدون إنترنت، وتلتقط رابط الصفحة المفتوحة تلقائياً مع دعم الألوان والشفافية والإطار والتحميل بصيغ PNG و SVG.',
            btn_download_ext: 'تحميل إضافة المتصفح (.zip)',
            ext_steps_title: 'خطوات التثبيت في المتصفح (أقل من دقيقة):',
            ext_step_1: 'قم بتحميل ملف <code>QR-Code-Studio-Extension.zip</code> وفك الضغط عنه في مجلد على جهازك.',
            ext_step_2: 'افتح صفحة الإضافات في متصفحك وفعّل <strong>وضع المطور (Developer mode)</strong>:',
            ext_step_3: 'اضغط على <strong>تحميل إضافة غير مضغوطة (Load unpacked)</strong> واختر المجلد الذي فككت الضغط إليه — وستظهر الأيقونة فوراً في شريط المتصفح!',
            copy_chip: 'نسخ',
            pwa_highlight: 'ثبّت الاستوديو الكامل كتطبيق على سطح المكتب أو الهاتف!',
            pwa_desc: 'يُثبّت مباشرة من المتصفح بنافذة مستقلة، ويعمل بالكامل بدون اتصال بالإنترنت (Offline) مع دعم PDF والشفافية والشعار.',
            btn_install_pwa: 'تثبيت التطبيق الآن بضغطة واحدة',
            pwa_steps_title: 'أو التثبيت اليدوي من المتصفح:',
            pwa_step_desktop: '<strong>الكمبيوتر (Chrome / Edge):</strong> اضغط على أيقونة التثبيت ⊕ في شريط العنوان بالأعلى.',
            pwa_step_mobile: '<strong>الموبايل (Android / iPhone):</strong> افتح قائمة المتصفح (أو زر المشاركة في Safari) واختر <strong>إضافة إلى الشاشة الرئيسية / Install App</strong>.',
            pwa_installed: 'التطبيق مثبت بالفعل على جهازك! يمكنك فتحه من سطح المكتب أو قائمة التطبيقات.',
            pwa_manual_note: 'اضغط على أيقونة التثبيت (⊕) في شريط عنوان المتصفح بالأعلى لإتمام التثبيت.',
            toast_ext_downloaded: 'تم بدء تحميل إضافة المتصفح! اتبع الخطوات لتفعيلها.',
            toast_url_copied: 'تم نسخ الرابط! الصقه في شريط العنوان بالمتصفح.'
        },
        en: {
            page_title: 'QR Code Studio | Professional QR Code Generator',
            badge_pro: 'PRO',
            lang_label: 'العربية',
            hero_title: 'Convert Any Link Into A <span class="gradient-text">Pro QR Code</span>',
            hero_subtitle: 'Customize colors, background transparency, outer frame borders, dot styles, center logo, and export in ultra-high resolution across multiple formats.',
            
            // Tabs
            tab_url: 'URL Link',
            tab_text: 'Plain Text',
            tab_whatsapp: 'WhatsApp',
            tab_wifi: 'Wi-Fi',
            tab_email: 'Email',
            tab_phone: 'Phone',

            // Labels & Placeholders
            label_url: 'Enter Website URL',
            placeholder_url: 'https://example.com',
            label_text: 'Enter Text Content',
            placeholder_text: 'Write any text or message here...',
            label_wa_phone: 'Phone Number (International, without +)',
            placeholder_wa_phone: '12025550123',
            label_wa_msg: 'Pre-filled Message (Optional)',
            placeholder_wa_msg: 'Hello, I would like to inquire about...',
            label_wifi_ssid: 'Network Name (SSID)',
            placeholder_wifi_ssid: 'MyHomeNetwork',
            label_wifi_type: 'Encryption Type',
            wifi_nopass: 'No Password',
            label_wifi_pass: 'Network Password',
            placeholder_wifi_pass: '••••••••',
            label_email_to: 'Recipient Email',
            placeholder_email_to: 'name@example.com',
            label_email_sub: 'Subject Line',
            placeholder_email_sub: 'Inquiry Subject',
            label_email_body: 'Message Body',
            placeholder_email_body: 'Write message details here...',
            label_phone: 'Phone Number for Direct Calling',
            placeholder_phone: '+1 202 555 0123',

            // Colors
            sec_colors: 'Colors & Transparency',
            label_fg_color: 'QR Code Color',
            desc_fg_color: 'Primary foreground color of patterns',
            palette_presets: 'Quick Colors:',
            label_bg_transparent: 'Transparent Background',
            desc_bg_transparent: 'Remove background completely for clean overlays',
            label_bg_color: 'Background Color',
            desc_bg_color: 'Color behind and surrounding the code',

            // Frame & Background Border (NEW)
            sec_frame: 'Frame & Background Border',
            label_frame_style: 'Surrounding Frame Style',
            frame_card: 'Rounded Card',
            frame_outline: 'Border Outline',
            frame_badge: 'Scan Me Badge',
            frame_none: 'No Extra Frame',
            label_frame_padding: 'Background Frame Padding',
            label_frame_border: 'Outer Border Width',
            label_frame_radius: 'Frame Corner Radius',
            label_frame_color: 'Frame Border Color',
            desc_frame_color: 'Color of the dividing outline around the frame',
            label_badge_text: 'Badge Label Text',

            // Shapes & Style
            sec_style: 'Shapes & Patterns',
            label_dots_style: 'Body Dots Pattern',
            shape_square: 'Squares',
            shape_dots: 'Dots',
            shape_rounded: 'Smooth Rounded',
            shape_extra_rounded: 'Full Rounded',
            shape_classy: 'Classy',
            shape_classy_rounded: 'Classy Rounded',
            label_corners_square_style: 'Corner Squares Style',
            shape_circle: 'Circle',
            label_corners_dot_style: 'Corner Center Dots Style',

            // Logo
            sec_logo: 'Add Center Logo',
            upload_logo_text: 'Drag & drop your logo here or click to browse',
            upload_logo_hint: 'Supports PNG, SVG, JPG (Transparent PNG recommended)',
            btn_remove_logo: 'Remove Logo',

            // Dimensions & Quality
            sec_dimensions: 'Resolution & Quality',
            label_size: 'Download Output Resolution',
            label_margin: 'Quiet Zone Margin (Padding)',
            label_ecc: 'Error Correction Level',
            desc_ecc: 'Higher levels allow scanning even if partially damaged or covered by a logo',

            // Preview & Actions
            preview_badge: 'Live Interactive Preview',
            btn_reset: 'Reset Defaults',
            meta_type: 'Type:',
            meta_status: 'Background:',
            meta_transparent: 'Transparent',
            meta_opaque: 'Opaque',
            export_title: 'Export in Multiple Formats:',
            format_png_sub: 'High-Res Raster',
            format_svg_sub: 'Scalable Vector',
            format_pdf_sub: 'Print Document',
            format_webp_sub: 'Web Optimized',
            btn_copy_clipboard: 'Copy QR Image to Clipboard',
            footer_created: 'Crafted with passion',

            // Toasts
            toast_copied: 'Framed QR image copied to clipboard successfully!',
            toast_downloading: 'Preparing {ext} download...',
            toast_download_done: '{ext} file downloaded successfully!',
            toast_reset_done: 'Settings restored to defaults',
            toast_empty_input: 'Please enter a valid link or text to generate QR',
            toast_copy_failed: 'Direct clipboard copy failed. Please use download instead.',

            // Install & Extension Hub
            nav_install: 'Install App / Extension',
            modal_title: 'Install QR Code Studio on Your Device & Browser',
            modal_subtitle: 'Choose your preferred way for 1-click access and full offline support',
            tab_ext: 'Browser Extension',
            tab_pwa: 'Desktop / Mobile App (PWA)',
            ext_highlight: 'Turn any webpage you visit into a custom QR code in 1 click from your toolbar!',
            ext_desc: 'Works offline on Chrome, Microsoft Edge, and Brave. Automatically captures the active tab URL with colors, transparency, frame, and PNG/SVG export.',
            btn_download_ext: 'Download Browser Extension (.zip)',
            ext_steps_title: 'Quick Browser Installation (under 1 minute):',
            ext_step_1: 'Download <code>QR-Code-Studio-Extension.zip</code> and extract it to a folder on your device.',
            ext_step_2: 'Open your browser extensions page and enable <strong>Developer mode</strong>:',
            ext_step_3: 'Click <strong>Load unpacked</strong> and select the extracted folder — the icon will appear in your browser toolbar right away!',
            copy_chip: 'Copy',
            pwa_highlight: 'Install the full studio as a standalone Desktop or Mobile App!',
            pwa_desc: 'Installs directly through your browser into its own window and works 100% offline with full PDF, transparency, and logo support.',
            btn_install_pwa: 'Install App Now (1-Click)',
            pwa_steps_title: 'Or install manually via browser menu:',
            pwa_step_desktop: '<strong>Desktop (Chrome / Edge):</strong> Click the Install icon (⊕) on the right side of the address bar.',
            pwa_step_mobile: '<strong>Mobile (Android / iPhone):</strong> Open the browser menu (or Share in Safari) and select <strong>Add to Home Screen / Install App</strong>.',
            pwa_installed: 'App is already installed on your device! Launch it from your Desktop or App Drawer.',
            pwa_manual_note: 'Click the Install icon (⊕) in your browser address bar above, or follow the manual steps below.',
            toast_ext_downloaded: 'Extension ZIP download started! Follow the 3 steps to enable it.',
            toast_url_copied: 'Address copied! Paste it into your browser address bar.'
        }
    };

    // -------------------------------------------------------------
    // Application State
    // -------------------------------------------------------------
    const state = {
        lang: localStorage.getItem('qr_lang') || 'ar',
        theme: localStorage.getItem('qr_theme') || 'dark',
        activeType: 'url',
        data: 'https://github.com/AMK500/Create_a-QR_code',
        fgColor: '#0f172a',
        bgColor: '#ffffff',
        isTransparent: false,

        // Frame properties
        frameStyle: 'card', // card, outline, badge, none
        framePadding: 20,
        frameBorderWidth: 2,
        frameBorderRadius: 16,
        frameColor: '#cbd5e1',
        badgeText: 'SCAN ME',

        // Shapes & Logo
        dotsStyle: 'square',
        cornersSquareStyle: 'square',
        cornersDotStyle: 'square',
        logoDataUrl: null,
        logoName: '',
        size: 1000,
        margin: 10,
        ecc: 'Q'
    };

    let qrCodeInstance = null;
    let renderDebounceTimer = null;

    // -------------------------------------------------------------
    // DOM Element References
    // -------------------------------------------------------------
    const elements = {
        langToggleBtn: document.getElementById('langToggleBtn'),
        langLabel: document.getElementById('langLabel'),
        themeToggleBtn: document.getElementById('themeToggleBtn'),
        themeIconSun: document.getElementById('themeIconSun'),
        themeIconMoon: document.getElementById('themeIconMoon'),
        typeTabs: document.querySelectorAll('.type-tab'),
        typeViews: document.querySelectorAll('.type-view'),
        
        // Inputs
        urlInput: document.getElementById('urlInput'),
        clearUrlBtn: document.getElementById('clearUrlBtn'),
        textInput: document.getElementById('textInput'),
        waPhone: document.getElementById('waPhone'),
        waMessage: document.getElementById('waMessage'),
        wifiSsid: document.getElementById('wifiSsid'),
        wifiType: document.getElementById('wifiType'),
        wifiPass: document.getElementById('wifiPass'),
        wifiPassGroup: document.getElementById('wifiPassGroup'),
        emailTo: document.getElementById('emailTo'),
        emailSub: document.getElementById('emailSub'),
        emailBody: document.getElementById('emailBody'),
        phoneInput: document.getElementById('phoneInput'),

        // Colors & Background
        fgColor: document.getElementById('fgColor'),
        fgColorHex: document.getElementById('fgColorHex'),
        bgColor: document.getElementById('bgColor'),
        bgColorHex: document.getElementById('bgColorHex'),
        bgColorRow: document.getElementById('bgColorRow'),
        bgTransparentToggle: document.getElementById('bgTransparentToggle'),
        paletteSwatches: document.querySelectorAll('.swatch'),

        // Frame & Border Controls (NEW)
        frameStyleGroup: document.getElementById('frameStyleGroup'),
        framePaddingSlider: document.getElementById('framePaddingSlider'),
        framePaddingVal: document.getElementById('framePaddingVal'),
        frameBorderSlider: document.getElementById('frameBorderSlider'),
        frameBorderVal: document.getElementById('frameBorderVal'),
        frameRadiusSlider: document.getElementById('frameRadiusSlider'),
        frameRadiusVal: document.getElementById('frameRadiusVal'),
        frameColor: document.getElementById('frameColor'),
        frameColorHex: document.getElementById('frameColorHex'),
        badgeTextGroup: document.getElementById('badgeTextGroup'),
        frameBadgeText: document.getElementById('frameBadgeText'),

        // Frame Elements in Preview
        qrFrameOuter: document.getElementById('qrFrameOuter'),
        qrBadgeTop: document.getElementById('qrBadgeTop'),
        qrBadgeBottom: document.getElementById('qrBadgeBottom'),

        // Shapes
        dotsStyleGroup: document.getElementById('dotsStyleGroup'),
        cornersSquareGroup: document.getElementById('cornersSquareGroup'),
        cornersDotGroup: document.getElementById('cornersDotGroup'),

        // Logo
        logoDropzone: document.getElementById('logoDropzone'),
        logoFileInput: document.getElementById('logoFileInput'),
        logoPreviewRow: document.getElementById('logoPreviewRow'),
        logoPreviewImg: document.getElementById('logoPreviewImg'),
        logoFileName: document.getElementById('logoFileName'),
        removeLogoBtn: document.getElementById('removeLogoBtn'),

        // Sliders & ECC
        sizeSlider: document.getElementById('sizeSlider'),
        sizeVal: document.getElementById('sizeVal'),
        marginSlider: document.getElementById('marginSlider'),
        marginVal: document.getElementById('marginVal'),
        eccGroup: document.getElementById('eccGroup'),

        // Accordion
        accordions: document.querySelectorAll('.accordion-item'),

        // QR Preview & Actions
        qrContainer: document.getElementById('qrCodeContainer'),
        qrSpinner: document.getElementById('qrLoadingSpinner'),
        metaTypeBadge: document.getElementById('metaTypeBadge'),
        metaTransparentBadge: document.getElementById('metaTransparentBadge'),
        resetBtn: document.getElementById('resetBtn'),

        // Download & Copy
        downloadPngBtn: document.getElementById('downloadPngBtn'),
        downloadSvgBtn: document.getElementById('downloadSvgBtn'),
        downloadPdfBtn: document.getElementById('downloadPdfBtn'),
        downloadWebpBtn: document.getElementById('downloadWebpBtn'),
        copyClipboardBtn: document.getElementById('copyClipboardBtn'),

        // Install Hub & PWA
        installHubBtn: document.getElementById('installHubBtn'),
        installModal: document.getElementById('installModal'),
        closeInstallModalBtn: document.getElementById('closeInstallModalBtn'),
        modalTabs: document.querySelectorAll('.modal-tab'),
        installPanelExtension: document.getElementById('installPanelExtension'),
        installPanelPwa: document.getElementById('installPanelPwa'),
        downloadExtZipBtn: document.getElementById('downloadExtZipBtn'),
        pwaInstallBtn: document.getElementById('pwaInstallBtn'),
        pwaStatusNote: document.getElementById('pwaStatusNote'),
        copyUrlChips: document.querySelectorAll('.copy-url-chip'),

        toastContainer: document.getElementById('toastContainer')
    };

    // -------------------------------------------------------------
    // Localization Engine
    // -------------------------------------------------------------
    function applyLanguage(lang) {
        state.lang = lang;
        localStorage.setItem('qr_lang', lang);
        const t = translations[lang];

        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
        document.title = t.page_title;

        // Update elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                el.innerHTML = t[key];
            }
        });

        // Update placeholders
        if (elements.urlInput) elements.urlInput.placeholder = t.placeholder_url;
        if (elements.textInput) elements.textInput.placeholder = t.placeholder_text;
        if (elements.waPhone) elements.waPhone.placeholder = t.placeholder_wa_phone;
        if (elements.waMessage) elements.waMessage.placeholder = t.placeholder_wa_msg;
        if (elements.wifiSsid) elements.wifiSsid.placeholder = t.placeholder_wifi_ssid;
        if (elements.wifiPass) elements.wifiPass.placeholder = t.placeholder_wifi_pass;
        if (elements.emailTo) elements.emailTo.placeholder = t.placeholder_email_to;
        if (elements.emailSub) elements.emailSub.placeholder = t.placeholder_email_sub;
        if (elements.emailBody) elements.emailBody.placeholder = t.placeholder_email_body;
        if (elements.phoneInput) elements.phoneInput.placeholder = t.placeholder_phone;

        // Button label
        elements.langLabel.textContent = t.lang_label;

        // Update meta badge
        updateMetaBadges();
    }

    function toggleLanguage() {
        const nextLang = (state.lang === 'ar') ? 'en' : 'ar';
        applyLanguage(nextLang);
    }

    // -------------------------------------------------------------
    // Theme Engine
    // -------------------------------------------------------------
    function applyTheme(theme) {
        state.theme = theme;
        localStorage.setItem('qr_theme', theme);
        if (theme === 'light') {
            document.body.classList.remove('theme-dark');
            document.body.classList.add('theme-light');
            elements.themeIconSun.classList.add('hidden');
            elements.themeIconMoon.classList.remove('hidden');
        } else {
            document.body.classList.remove('theme-light');
            document.body.classList.add('theme-dark');
            elements.themeIconSun.classList.remove('hidden');
            elements.themeIconMoon.classList.add('hidden');
        }
    }

    function toggleTheme() {
        const nextTheme = (state.theme === 'dark') ? 'light' : 'dark';
        applyTheme(nextTheme);
    }

    // -------------------------------------------------------------
    // Toast Notification System
    // -------------------------------------------------------------
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const iconSvg = type === 'success' 
            ? `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`
            : `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

        toast.innerHTML = `${iconSvg}<span>${message}</span>`;
        elements.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    }

    // -------------------------------------------------------------
    // Accordion Toggle
    // -------------------------------------------------------------
    function initAccordions() {
        elements.accordions.forEach(item => {
            const header = item.querySelector('.accordion-header');
            header.addEventListener('click', () => {
                item.classList.toggle('open');
            });
        });
    }

    // -------------------------------------------------------------
    // Content Payload Builder
    // -------------------------------------------------------------
    function computePayload() {
        switch (state.activeType) {
            case 'url':
                let url = elements.urlInput.value.trim();
                if (url && !url.match(/^[a-zA-Z]+:\/\//)) {
                    url = 'https://' + url;
                }
                return url || 'https://github.com/AMK500/Create_a-QR_code';
            
            case 'text':
                return elements.textInput.value.trim() || 'QR Code Studio';

            case 'whatsapp':
                const phone = elements.waPhone.value.replace(/[^0-9]/g, '');
                const msg = encodeURIComponent(elements.waMessage.value.trim());
                if (!phone) return 'https://wa.me/';
                return `https://wa.me/${phone}${msg ? `?text=${msg}` : ''}`;

            case 'wifi':
                const ssid = elements.wifiSsid.value.trim();
                const type = elements.wifiType.value;
                const pass = elements.wifiPass.value;
                if (!ssid) return 'WIFI:S:MyNetwork;;';
                if (type === 'nopass') {
                    return `WIFI:T:nopass;S:${ssid};;`;
                }
                return `WIFI:T:${type};S:${ssid};P:${pass};;`;

            case 'email':
                const to = elements.emailTo.value.trim();
                const sub = encodeURIComponent(elements.emailSub.value.trim());
                const body = encodeURIComponent(elements.emailBody.value.trim());
                if (!to) return 'mailto:';
                return `mailto:${to}?subject=${sub}&body=${body}`;

            case 'phone':
                const tel = elements.phoneInput.value.trim();
                return tel ? `tel:${tel}` : 'tel:';

            default:
                return 'https://github.com/AMK500/Create_a-QR_code';
        }
    }

    function updateMetaBadges() {
        const t = translations[state.lang];
        elements.metaTypeBadge.textContent = state.activeType.toUpperCase();
        elements.metaTransparentBadge.textContent = state.isTransparent ? t.meta_transparent : t.meta_opaque;
    }

    // -------------------------------------------------------------
    // Apply Live Outer Frame Styling
    // -------------------------------------------------------------
    function applyFrameStyling() {
        const outer = elements.qrFrameOuter;
        if (!outer) return;

        // Effective background color for frame
        const effectiveBgColor = state.isTransparent ? 'transparent' : state.bgColor;
        outer.style.backgroundColor = effectiveBgColor;

        if (state.isTransparent) {
            outer.classList.add('frame-transparent');
        } else {
            outer.classList.remove('frame-transparent');
        }

        // Apply Padding
        const paddingVal = (state.frameStyle === 'none') ? '0px' : `${state.framePadding}px`;
        outer.style.padding = paddingVal;

        // Apply Border
        if (state.frameStyle === 'none') {
            outer.style.border = 'none';
            outer.style.borderRadius = '0px';
            outer.style.boxShadow = 'none';
        } else if (state.frameStyle === 'outline') {
            outer.style.border = `${state.frameBorderWidth}px solid ${state.frameColor}`;
            outer.style.borderRadius = `${state.frameBorderRadius}px`;
            outer.style.boxShadow = 'none';
        } else {
            // Card or Badge
            outer.style.border = `${state.frameBorderWidth}px solid ${state.frameColor}`;
            outer.style.borderRadius = `${state.frameBorderRadius}px`;
            outer.style.boxShadow = '0 12px 35px -8px rgba(0, 0, 0, 0.35)';
        }

        // Badge Text Visibility
        const isBadge = state.frameStyle === 'badge';
        elements.badgeTextGroup.classList.toggle('hidden', !isBadge);
        elements.qrBadgeBottom.classList.toggle('hidden', !isBadge);
        elements.qrBadgeBottom.textContent = state.badgeText || 'SCAN ME';
        elements.qrBadgeBottom.style.background = state.fgColor;
        elements.qrBadgeBottom.style.color = state.isTransparent ? '#ffffff' : state.bgColor;
    }

    // -------------------------------------------------------------
    // QR Code Engine Initializer & Updater
    // -------------------------------------------------------------
    function buildQROptions(customWidth = null, customHeight = null) {
        const payload = computePayload();
        state.data = payload;

        const effectiveBgColor = state.isTransparent ? 'rgba(0, 0, 0, 0)' : state.bgColor;

        return {
            width: customWidth || 240,
            height: customHeight || 240,
            type: 'canvas',
            data: payload,
            image: state.logoDataUrl || undefined,
            margin: Number(state.margin),
            qrOptions: {
                typeNumber: 0,
                mode: 'Byte',
                errorCorrectionLevel: state.ecc
            },
            imageOptions: {
                hideBackgroundDots: true,
                imageSize: 0.35,
                margin: 4,
                crossOrigin: 'anonymous'
            },
            dotsOptions: {
                color: state.fgColor,
                type: state.dotsStyle
            },
            backgroundOptions: {
                color: effectiveBgColor
            },
            cornersSquareOptions: {
                color: state.fgColor,
                type: state.cornersSquareStyle
            },
            cornersDotOptions: {
                color: state.fgColor,
                type: state.cornersDotStyle
            }
        };
    }

    function renderQRCode() {
        applyFrameStyling();

        const options = buildQROptions(240, 240);

        if (typeof QRCodeStyling === 'undefined') {
            console.warn('QRCodeStyling library not loaded yet, retrying...');
            setTimeout(renderQRCode, 200);
            return;
        }

        if (!qrCodeInstance) {
            qrCodeInstance = new QRCodeStyling(options);
            elements.qrContainer.innerHTML = '';
            qrCodeInstance.append(elements.qrContainer);
        } else {
            qrCodeInstance.update(options);
        }

        updateMetaBadges();
    }

    function scheduleRender() {
        clearTimeout(renderDebounceTimer);
        renderDebounceTimer = setTimeout(() => {
            renderQRCode();
        }, 60);
    }

    // -------------------------------------------------------------
    // High-Resolution Framed Canvas Builder for Export
    // -------------------------------------------------------------
    async function createFramedExportCanvas(baseQrSize = 1000) {
        const options = buildQROptions(baseQrSize, baseQrSize);
        const tempQr = new QRCodeStyling(options);
        const rawBlob = await tempQr.getRawData('png');
        
        const qrImage = await new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = URL.createObjectURL(rawBlob);
        });

        // Scale frame padding and borders proportionately
        const scaleFactor = baseQrSize / 240;
        const pad = (state.frameStyle === 'none') ? 0 : Math.round(state.framePadding * scaleFactor);
        const borderW = (state.frameStyle === 'none') ? 0 : Math.round(state.frameBorderWidth * scaleFactor);
        const radius = (state.frameStyle === 'none') ? 0 : Math.round(state.frameBorderRadius * scaleFactor);
        
        // Extra height for Badge if active
        const hasBadge = (state.frameStyle === 'badge');
        const badgeHeight = hasBadge ? Math.round(50 * scaleFactor) : 0;
        const badgeGap = hasBadge ? Math.round(15 * scaleFactor) : 0;

        const totalWidth = baseQrSize + (pad * 2);
        const totalHeight = baseQrSize + (pad * 2) + (hasBadge ? (badgeHeight + badgeGap) : 0);

        const canvas = document.createElement('canvas');
        canvas.width = totalWidth;
        canvas.height = totalHeight;
        const ctx = canvas.getContext('2d');

        // Helper to draw rounded rectangle
        function roundRect(x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
        }

        // Draw Frame Background
        if (!state.isTransparent) {
            ctx.fillStyle = state.bgColor;
            if (radius > 0) {
                roundRect(borderW / 2, borderW / 2, totalWidth - borderW, totalHeight - borderW, radius);
                ctx.fill();
            } else {
                ctx.fillRect(0, 0, totalWidth, totalHeight);
            }
        }

        // Draw Frame Border
        if (borderW > 0 && state.frameStyle !== 'none') {
            ctx.strokeStyle = state.frameColor;
            ctx.lineWidth = borderW;
            if (radius > 0) {
                roundRect(borderW / 2, borderW / 2, totalWidth - borderW, totalHeight - borderW, radius);
                ctx.stroke();
            } else {
                ctx.strokeRect(borderW / 2, borderW / 2, totalWidth - borderW, totalHeight - borderW);
            }
        }

        // Draw QR Code
        const qrX = pad;
        const qrY = pad;
        ctx.drawImage(qrImage, qrX, qrY, baseQrSize, baseQrSize);

        // Draw Badge Label ("SCAN ME") if active
        if (hasBadge) {
            const bY = pad + baseQrSize + badgeGap;
            const bW = Math.round(totalWidth * 0.55);
            const bH = badgeHeight;
            const bX = (totalWidth - bW) / 2;
            const bRadius = bH / 2;

            ctx.fillStyle = state.fgColor;
            roundRect(bX, bY, bW, bH, bRadius);
            ctx.fill();

            ctx.fillStyle = state.isTransparent ? '#ffffff' : state.bgColor;
            ctx.font = `bold ${Math.round(20 * scaleFactor)}px ${state.lang === 'ar' ? 'Cairo' : 'Plus Jakarta Sans'}, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(state.badgeText || 'SCAN ME', totalWidth / 2, bY + (bH / 2));
        }

        return canvas;
    }

    // -------------------------------------------------------------
    // Download Formats Handlers
    // -------------------------------------------------------------
    async function downloadFile(extension) {
        const t = translations[state.lang];
        showToast(t.toast_downloading.replace('{ext}', extension.toUpperCase()), 'success');

        const exportSize = Number(state.size);

        try {
            if (extension === 'svg') {
                const svgExporter = new QRCodeStyling({
                    ...buildQROptions(exportSize, exportSize),
                    type: 'svg'
                });
                await svgExporter.download({
                    name: `qrcode-${Date.now()}`,
                    extension: 'svg'
                });
                showToast(t.toast_download_done.replace('{ext}', 'SVG'), 'success');
                return;
            }

            if (extension === 'pdf') {
                await exportToPdf();
                showToast(t.toast_download_done.replace('{ext}', 'PDF'), 'success');
                return;
            }

            // Framed Canvas for PNG / WEBP / JPEG
            const framedCanvas = await createFramedExportCanvas(exportSize);
            const mimeType = (extension === 'webp') ? 'image/webp' : 'image/png';
            const dataUrl = framedCanvas.toDataURL(mimeType, 0.98);

            const downloadLink = document.createElement('a');
            downloadLink.href = dataUrl;
            downloadLink.download = `qrcode-${Date.now()}.${extension}`;
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);

            showToast(t.toast_download_done.replace('{ext}', extension.toUpperCase()), 'success');

        } catch (err) {
            console.error('Download error:', err);
            showToast(err.message || 'Download failed', 'error');
        }
    }

    // High quality printable PDF generator using jsPDF
    async function exportToPdf() {
        const exportSize = 1000;
        const framedCanvas = await createFramedExportCanvas(exportSize);
        const imgDataUrl = framedCanvas.toDataURL('image/png');

        // Initialize jsPDF
        const { jsPDF } = window.jspdf || {};
        if (!jsPDF) {
            throw new Error('PDF library not ready');
        }

        const doc = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        // Background subtle accent banner
        doc.setFillColor(15, 23, 42); // Navy Dark
        doc.rect(0, 0, pageWidth, 28, 'F');

        // Header Title
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(16);
        doc.setTextColor(255, 255, 255);
        doc.text('QR Code Studio', 14, 18);

        doc.setFontSize(9);
        doc.setTextColor(148, 163, 184);
        doc.text('Generated High-Resolution Document', pageWidth - 14, 18, { align: 'right' });

        // Centered QR Code with Frame
        const qrDisplaySize = 135; // mm
        const qrX = (pageWidth - qrDisplaySize) / 2;
        const qrY = 46;

        // Add Framed QR Image
        doc.addImage(imgDataUrl, 'PNG', qrX, qrY, qrDisplaySize, qrDisplaySize);

        // Metadata box below QR
        const boxY = qrY + qrDisplaySize + 16;
        doc.setFillColor(248, 250, 252);
        doc.roundedRect(20, boxY, pageWidth - 40, 32, 3, 3, 'F');
        doc.setDrawColor(226, 232, 240);
        doc.roundedRect(20, boxY, pageWidth - 40, 32, 3, 3, 'S');

        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(30, 41, 59);
        doc.text('Target Payload / Link:', 26, boxY + 11);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        
        let displayData = state.data;
        if (displayData.length > 70) {
            displayData = displayData.substring(0, 67) + '...';
        }
        doc.text(displayData, 26, boxY + 22);

        // Footer info
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        const dateStr = new Date().toLocaleDateString();
        doc.text(`Created on: ${dateStr}  |  github.com/AMK500/Create_a-QR_code`, pageWidth / 2, pageHeight - 12, { align: 'center' });

        doc.save(`qrcode-${Date.now()}.pdf`);
    }

    // Direct Copy to Clipboard (Framed PNG Blob)
    async function copyToClipboard() {
        const t = translations[state.lang];
        try {
            if (!navigator.clipboard || !window.ClipboardItem) {
                throw new Error('Clipboard API not supported in current context');
            }

            const framedCanvas = await createFramedExportCanvas(800);
            const blob = await new Promise(resolve => framedCanvas.toBlob(resolve, 'image/png'));

            await navigator.clipboard.write([
                new ClipboardItem({ 'image/png': blob })
            ]);

            showToast(t.toast_copied, 'success');
        } catch (err) {
            console.error('Clipboard error:', err);
            showToast(t.toast_copy_failed, 'error');
        }
    }

    // -------------------------------------------------------------
    // Reset Settings
    // -------------------------------------------------------------
    function resetDefaults() {
        state.activeType = 'url';
        state.fgColor = '#0f172a';
        state.bgColor = '#ffffff';
        state.isTransparent = false;

        state.frameStyle = 'card';
        state.framePadding = 20;
        state.frameBorderWidth = 2;
        state.frameBorderRadius = 16;
        state.frameColor = '#cbd5e1';
        state.badgeText = 'SCAN ME';

        state.dotsStyle = 'square';
        state.cornersSquareStyle = 'square';
        state.cornersDotStyle = 'square';
        state.logoDataUrl = null;
        state.logoName = '';
        state.size = 1000;
        state.margin = 10;
        state.ecc = 'Q';

        // UI inputs
        elements.urlInput.value = 'https://github.com/AMK500/Create_a-QR_code';
        elements.fgColor.value = '#0f172a';
        elements.fgColorHex.value = '#0f172a';
        elements.bgColor.value = '#ffffff';
        elements.bgColorHex.value = '#ffffff';
        elements.bgTransparentToggle.checked = false;
        elements.bgColorRow.style.opacity = '1';
        elements.bgColorRow.style.pointerEvents = 'auto';

        // Frame UI
        elements.framePaddingSlider.value = 20;
        elements.framePaddingVal.textContent = '20 px';
        elements.frameBorderSlider.value = 2;
        elements.frameBorderVal.textContent = '2 px';
        elements.frameRadiusSlider.value = 16;
        elements.frameRadiusVal.textContent = '16 px';
        elements.frameColor.value = '#cbd5e1';
        elements.frameColorHex.value = '#cbd5e1';
        elements.frameBadgeText.value = 'SCAN ME';

        document.querySelectorAll('#frameStyleGroup .pill-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.value === 'card');
        });

        // Sliders
        elements.sizeSlider.value = 1000;
        elements.sizeVal.textContent = '1000 × 1000 px';
        elements.marginSlider.value = 10;
        elements.marginVal.textContent = '10 px';

        // Tabs
        elements.typeTabs.forEach(t => t.classList.toggle('active', t.dataset.type === 'url'));
        elements.typeViews.forEach(v => v.classList.toggle('active', v.id === 'view-url'));

        // Pill buttons
        document.querySelectorAll('#dotsStyleGroup .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.value === 'square'));
        document.querySelectorAll('#cornersSquareGroup .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.value === 'square'));
        document.querySelectorAll('#cornersDotGroup .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.value === 'square'));
        document.querySelectorAll('#eccGroup .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.value === 'Q'));

        // Swatches
        elements.paletteSwatches.forEach(s => s.classList.toggle('active', s.dataset.color === '#0f172a'));

        // Logo
        elements.logoFileInput.value = '';
        elements.logoPreviewRow.classList.add('hidden');
        elements.logoDropzone.classList.remove('hidden');

        scheduleRender();
        showToast(translations[state.lang].toast_reset_done, 'success');
    }

    // -------------------------------------------------------------
    // Event Listeners Binding
    // -------------------------------------------------------------
    function bindEvents() {
        // Language & Theme
        elements.langToggleBtn.addEventListener('click', toggleLanguage);
        elements.themeToggleBtn.addEventListener('click', toggleTheme);

        // Reset
        elements.resetBtn.addEventListener('click', resetDefaults);

        // Type Tabs
        elements.typeTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                elements.typeTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const targetType = tab.dataset.type;
                state.activeType = targetType;

                elements.typeViews.forEach(view => {
                    view.classList.toggle('active', view.id === `view-${targetType}`);
                });

                scheduleRender();
            });
        });

        // Clear URL button
        elements.clearUrlBtn.addEventListener('click', () => {
            elements.urlInput.value = '';
            elements.urlInput.focus();
            scheduleRender();
        });

        // Wi-Fi Type selection
        elements.wifiType.addEventListener('change', () => {
            const isNoPass = elements.wifiType.value === 'nopass';
            elements.wifiPassGroup.style.display = isNoPass ? 'none' : 'block';
            scheduleRender();
        });

        // Content Input changes (real-time debounced)
        const inputElements = [
            elements.urlInput, elements.textInput, elements.waPhone, elements.waMessage,
            elements.wifiSsid, elements.wifiPass, elements.emailTo, elements.emailSub,
            elements.emailBody, elements.phoneInput
        ];
        inputElements.forEach(inp => {
            if (inp) {
                inp.addEventListener('input', scheduleRender);
            }
        });

        // Colors
        elements.fgColor.addEventListener('input', (e) => {
            state.fgColor = e.target.value;
            elements.fgColorHex.value = e.target.value;
            elements.paletteSwatches.forEach(s => s.classList.toggle('active', s.dataset.color.toLowerCase() === state.fgColor.toLowerCase()));
            scheduleRender();
        });
        elements.fgColorHex.addEventListener('change', (e) => {
            let val = e.target.value.trim();
            if (!val.startsWith('#')) val = '#' + val;
            if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
                state.fgColor = val;
                elements.fgColor.value = val;
                scheduleRender();
            }
        });

        elements.bgColor.addEventListener('input', (e) => {
            state.bgColor = e.target.value;
            elements.bgColorHex.value = e.target.value;
            scheduleRender();
        });
        elements.bgColorHex.addEventListener('change', (e) => {
            let val = e.target.value.trim();
            if (!val.startsWith('#')) val = '#' + val;
            if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
                state.bgColor = val;
                elements.bgColor.value = val;
                scheduleRender();
            }
        });

        // Transparent Toggle
        elements.bgTransparentToggle.addEventListener('change', (e) => {
            state.isTransparent = e.target.checked;
            elements.bgColorRow.style.opacity = state.isTransparent ? '0.4' : '1';
            elements.bgColorRow.style.pointerEvents = state.isTransparent ? 'none' : 'auto';
            scheduleRender();
        });

        // Palette Swatches
        elements.paletteSwatches.forEach(swatch => {
            swatch.addEventListener('click', () => {
                elements.paletteSwatches.forEach(s => s.classList.remove('active'));
                swatch.classList.add('active');

                const chosenColor = swatch.dataset.color;
                state.fgColor = chosenColor;
                elements.fgColor.value = chosenColor;
                elements.fgColorHex.value = chosenColor;
                scheduleRender();
            });
        });

        // Frame Controls (NEW)
        elements.frameStyleGroup.addEventListener('click', (e) => {
            const btn = e.target.closest('.pill-btn');
            if (!btn) return;
            elements.frameStyleGroup.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.frameStyle = btn.dataset.value;
            scheduleRender();
        });

        elements.framePaddingSlider.addEventListener('input', (e) => {
            state.framePadding = Number(e.target.value);
            elements.framePaddingVal.textContent = `${e.target.value} px`;
            scheduleRender();
        });

        elements.frameBorderSlider.addEventListener('input', (e) => {
            state.frameBorderWidth = Number(e.target.value);
            elements.frameBorderVal.textContent = `${e.target.value} px`;
            scheduleRender();
        });

        elements.frameRadiusSlider.addEventListener('input', (e) => {
            state.frameBorderRadius = Number(e.target.value);
            elements.frameRadiusVal.textContent = `${e.target.value} px`;
            scheduleRender();
        });

        elements.frameColor.addEventListener('input', (e) => {
            state.frameColor = e.target.value;
            elements.frameColorHex.value = e.target.value;
            scheduleRender();
        });
        elements.frameColorHex.addEventListener('change', (e) => {
            let val = e.target.value.trim();
            if (!val.startsWith('#')) val = '#' + val;
            if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
                state.frameColor = val;
                elements.frameColor.value = val;
                scheduleRender();
            }
        });

        elements.frameBadgeText.addEventListener('input', (e) => {
            state.badgeText = e.target.value.trim() || 'SCAN ME';
            scheduleRender();
        });

        // Shape Pill Groups
        const setupPillGroup = (groupEl, stateProp) => {
            if (!groupEl) return;
            groupEl.addEventListener('click', (e) => {
                const btn = e.target.closest('.pill-btn');
                if (!btn) return;
                groupEl.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state[stateProp] = btn.dataset.value;
                scheduleRender();
            });
        };

        setupPillGroup(elements.dotsStyleGroup, 'dotsStyle');
        setupPillGroup(elements.cornersSquareGroup, 'cornersSquareStyle');
        setupPillGroup(elements.cornersDotGroup, 'cornersDotStyle');
        setupPillGroup(elements.eccGroup, 'ecc');

        // Logo Upload
        const handleLogoFile = (file) => {
            if (!file || !file.type.startsWith('image/')) {
                showToast('Please select a valid image file', 'error');
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                state.logoDataUrl = e.target.result;
                state.logoName = file.name;

                elements.logoPreviewImg.src = state.logoDataUrl;
                elements.logoFileName.textContent = file.name;
                elements.logoPreviewRow.classList.remove('hidden');
                elements.logoDropzone.classList.add('hidden');

                state.ecc = 'H';
                document.querySelectorAll('#eccGroup .pill-btn').forEach(b => {
                    b.classList.toggle('active', b.dataset.value === 'H');
                });

                scheduleRender();
            };
            reader.readAsDataURL(file);
        };

        elements.logoFileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                handleLogoFile(e.target.files[0]);
            }
        });

        elements.logoDropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
            elements.logoDropzone.classList.add('dragover');
        });
        elements.logoDropzone.addEventListener('dragleave', () => {
            elements.logoDropzone.classList.remove('dragover');
        });
        elements.logoDropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            elements.logoDropzone.classList.remove('dragover');
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleLogoFile(e.dataTransfer.files[0]);
            }
        });

        elements.removeLogoBtn.addEventListener('click', () => {
            state.logoDataUrl = null;
            state.logoName = '';
            elements.logoFileInput.value = '';
            elements.logoPreviewRow.classList.add('hidden');
            elements.logoDropzone.classList.remove('hidden');
            scheduleRender();
        });

        // Sliders
        elements.sizeSlider.addEventListener('input', (e) => {
            state.size = e.target.value;
            elements.sizeVal.textContent = `${e.target.value} × ${e.target.value} px`;
        });

        elements.marginSlider.addEventListener('input', (e) => {
            state.margin = e.target.value;
            elements.marginVal.textContent = `${e.target.value} px`;
            scheduleRender();
        });

        // Downloads
        elements.downloadPngBtn.addEventListener('click', () => downloadFile('png'));
        elements.downloadSvgBtn.addEventListener('click', () => downloadFile('svg'));
        elements.downloadPdfBtn.addEventListener('click', () => downloadFile('pdf'));
        elements.downloadWebpBtn.addEventListener('click', () => downloadFile('webp'));

        // Clipboard
        elements.copyClipboardBtn.addEventListener('click', copyToClipboard);

        // Install Hub Modal
        initInstallHub();
    }

    // -------------------------------------------------------------
    // PWA Service Worker & Install Hub Logic
    // -------------------------------------------------------------
    let deferredInstallPrompt = null;

    function initInstallHub() {
        // Register Service Worker for offline PWA support
        if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
            navigator.serviceWorker.register('./sw.js').catch((err) => {
                console.warn('ServiceWorker registration failed:', err);
            });
        }

        // Capture native browser install prompt
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredInstallPrompt = e;
            if (elements.pwaStatusNote) {
                elements.pwaStatusNote.classList.add('hidden');
            }
        });

        window.addEventListener('appinstalled', () => {
            deferredInstallPrompt = null;
            if (elements.pwaStatusNote) {
                elements.pwaStatusNote.textContent = translations[state.lang].pwa_installed;
                elements.pwaStatusNote.classList.remove('hidden');
            }
        });

        // Open / Close Modal
        const openModal = () => {
            elements.installModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        };
        const closeModal = () => {
            elements.installModal.classList.add('hidden');
            document.body.style.overflow = '';
        };

        elements.installHubBtn?.addEventListener('click', openModal);
        elements.closeInstallModalBtn?.addEventListener('click', closeModal);
        elements.installModal?.addEventListener('click', (e) => {
            if (e.target === elements.installModal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !elements.installModal.classList.contains('hidden')) {
                closeModal();
            }
        });

        // Modal Tabs (Extension vs PWA)
        elements.modalTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.installTab;
                elements.modalTabs.forEach((t) => t.classList.toggle('active', t === tab));
                elements.installPanelExtension.classList.toggle('active', target === 'extension');
                elements.installPanelPwa.classList.toggle('active', target === 'pwa');
            });
        });

        // Extension ZIP Download Toast
        elements.downloadExtZipBtn?.addEventListener('click', () => {
            showToast(translations[state.lang].toast_ext_downloaded, 'success');
        });

        // Copy chrome://extensions & edge://extensions chips
        elements.copyUrlChips.forEach((chip) => {
            chip.addEventListener('click', async () => {
                const url = chip.dataset.copyUrl;
                try {
                    await navigator.clipboard.writeText(url);
                    showToast(translations[state.lang].toast_url_copied, 'success');
                } catch (_) {
                    showToast(url, 'success');
                }
            });
        });

        // 1-Click PWA Install Button
        elements.pwaInstallBtn?.addEventListener('click', async () => {
            const t = translations[state.lang];
            if (window.matchMedia('(display-mode: standalone)').matches) {
                elements.pwaStatusNote.textContent = t.pwa_installed;
                elements.pwaStatusNote.classList.remove('hidden');
                return;
            }
            if (deferredInstallPrompt) {
                deferredInstallPrompt.prompt();
                const choice = await deferredInstallPrompt.userChoice;
                if (choice.outcome === 'accepted') {
                    deferredInstallPrompt = null;
                }
            } else {
                elements.pwaStatusNote.textContent = t.pwa_manual_note;
                elements.pwaStatusNote.classList.remove('hidden');
            }
        });
    }

    // -------------------------------------------------------------
    // Initialization
    // -------------------------------------------------------------
    function init() {
        applyLanguage(state.lang);
        applyTheme(state.theme);
        initAccordions();
        bindEvents();
        renderQRCode();
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
