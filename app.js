/**
 * QR Code Studio - Main Application Logic
 * Supports real-time rendering, full bilingual (AR / EN) switching,
 * dark / light theme, custom colors, background transparency,
 * shapes, logo upload, and multi-format download (PNG, SVG, PDF, WEBP).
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

            // Sections
            sec_colors: 'الألوان والشفافية',
            label_fg_color: 'لون رمز QR',
            desc_fg_color: 'اللون الرئيسي للرمز ونقاطه',
            palette_presets: 'ألوان سريعة:',
            label_bg_transparent: 'خلفية شفافة (Transparent)',
            desc_bg_transparent: 'تفريغ الخلفية كلياً لدمج الرمز فوق أي تصميم',
            label_bg_color: 'لون الخلفية',
            desc_bg_color: 'لون المساحة المحيطة وخلفية الرمز',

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

            sec_logo: 'إضافة شعار بالمنتصف',
            upload_logo_text: 'اسحب وأفلت شعارك هنا أو اضغط للاختيار',
            upload_logo_hint: 'يدعم صيغ PNG, SVG, JPG (يفضل خلفية شفافة)',
            btn_remove_logo: 'إزالة الشعار',

            sec_dimensions: 'الدقة وتصحيح الأخطاء',
            label_size: 'دقة الصورة عند التحميل',
            label_margin: 'الهامش المحيط (Padding)',
            label_ecc: 'مستوى تصحيح الأخطاء (Error Correction)',
            desc_ecc: 'كلما زاد المستوى زادت إمكانية قراءة الرمز عند تلفه أو عند إضافة شعار',

            // Preview & Actions
            preview_badge: 'معاينة حية ومباشرة',
            btn_reset: 'إعادة ضبط',
            meta_type: 'النوع:',
            meta_status: 'الشفافية:',
            meta_transparent: 'شفافة',
            meta_opaque: 'معتم',
            export_title: 'تحميل الرمز بصيغ متعددة:',
            format_png_sub: 'صورة قياسية عالية الدقة',
            format_svg_sub: 'فيكتور غير محدود الدقة',
            format_pdf_sub: 'مستند جاهز للطباعة',
            format_webp_sub: 'حجم فائق الصغر للويب',
            btn_copy_clipboard: 'نسخ صورة الرمز إلى الحافظة',
            footer_created: 'تم التطوير بكل شغف',

            // Toasts
            toast_copied: 'تم نسخ صورة الرمز إلى الحافظة بنجاح!',
            toast_downloading: 'جاري تحميل الملف بصيغة {ext}...',
            toast_download_done: 'تم تحميل ملف {ext} بنجاح!',
            toast_reset_done: 'تمت استعادة الإعدادات الافتراضية',
            toast_empty_input: 'يرجى إدخال رابط أو نص لإنشاء الرمز',
            toast_copy_failed: 'تعذر النسخ التلقائي، يمكنك تحميل الصورة بدلاً من ذلك'
        },
        en: {
            page_title: 'QR Code Studio | Professional QR Code Generator',
            badge_pro: 'PRO',
            lang_label: 'العربية',
            hero_title: 'Convert Any Link Into A <span class="gradient-text">Pro QR Code</span>',
            hero_subtitle: 'Customize colors, transparency, dot styles, frame shapes, center logo, and export in ultra-high resolution across multiple formats.',
            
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

            // Sections
            sec_colors: 'Colors & Transparency',
            label_fg_color: 'QR Code Color',
            desc_fg_color: 'Primary foreground color of patterns',
            palette_presets: 'Quick Colors:',
            label_bg_transparent: 'Transparent Background',
            desc_bg_transparent: 'Remove background completely for clean overlays',
            label_bg_color: 'Background Color',
            desc_bg_color: 'Color behind and surrounding the code',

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

            sec_logo: 'Add Center Logo',
            upload_logo_text: 'Drag & drop your logo here or click to browse',
            upload_logo_hint: 'Supports PNG, SVG, JPG (Transparent PNG recommended)',
            btn_remove_logo: 'Remove Logo',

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
            format_png_sub: 'Standard High-Resolution Image',
            format_svg_sub: 'Infinitely Scalable Vector',
            format_pdf_sub: 'Ready-to-Print Document',
            format_webp_sub: 'Ultra Lightweight for Web',
            btn_copy_clipboard: 'Copy QR Image to Clipboard',
            footer_created: 'Crafted with passion',

            // Toasts
            toast_copied: 'QR image copied to clipboard successfully!',
            toast_downloading: 'Preparing {ext} download...',
            toast_download_done: '{ext} file downloaded successfully!',
            toast_reset_done: 'Settings restored to defaults',
            toast_empty_input: 'Please enter a valid link or text to generate QR',
            toast_copy_failed: 'Direct clipboard copy failed. Please use download instead.'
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
        dotsStyle: 'square',
        cornersSquareStyle: 'square',
        cornersDotStyle: 'square',
        logoDataUrl: null,
        logoName: '',
        size: 1000,
        margin: 15,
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
    // QR Code Engine Initializer & Updater
    // -------------------------------------------------------------
    function buildQROptions(customWidth = null, customHeight = null) {
        const payload = computePayload();
        state.data = payload;

        const effectiveBgColor = state.isTransparent ? 'rgba(0, 0, 0, 0)' : state.bgColor;

        return {
            width: customWidth || 280,
            height: customHeight || 280,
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
        const options = buildQROptions(280, 280);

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
        }, 80);
    }

    // -------------------------------------------------------------
    // Download Formats Handlers
    // -------------------------------------------------------------
    async function downloadFile(extension) {
        const t = translations[state.lang];
        showToast(t.toast_downloading.replace('{ext}', extension.toUpperCase()), 'success');

        const exportSize = Number(state.size);
        const exportOptions = buildQROptions(exportSize, exportSize);

        try {
            if (extension === 'svg') {
                const svgExporter = new QRCodeStyling({
                    ...exportOptions,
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

            // PNG / WEBP / JPEG
            const rasterExporter = new QRCodeStyling({
                ...exportOptions,
                type: 'canvas'
            });

            await rasterExporter.download({
                name: `qrcode-${Date.now()}`,
                extension: extension === 'webp' ? 'png' : extension
            });
            showToast(t.toast_download_done.replace('{ext}', extension.toUpperCase()), 'success');

        } catch (err) {
            console.error('Download error:', err);
            showToast(err.message || 'Download failed', 'error');
        }
    }

    // High quality printable PDF generator using jsPDF
    async function exportToPdf() {
        const exportSize = 1000;
        const tempQr = new QRCodeStyling(buildQROptions(exportSize, exportSize));
        const rawBlob = await tempQr.getRawData('png');
        const imgDataUrl = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(rawBlob);
        });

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

        // Centered QR Code
        const qrDisplaySize = 130; // mm
        const qrX = (pageWidth - qrDisplaySize) / 2;
        const qrY = 48;

        // Border frame around QR
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.8);
        doc.roundedRect(qrX - 6, qrY - 6, qrDisplaySize + 12, qrDisplaySize + 12, 4, 4, 'S');

        // Add QR Image
        doc.addImage(imgDataUrl, 'PNG', qrX, qrY, qrDisplaySize, qrDisplaySize);

        // Metadata box below QR
        const boxY = qrY + qrDisplaySize + 14;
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
        
        // Truncate long URLs gracefully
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

    // Direct Copy to Clipboard (PNG Blob)
    async function copyToClipboard() {
        const t = translations[state.lang];
        try {
            if (!navigator.clipboard || !window.ClipboardItem) {
                throw new Error('Clipboard API not supported in current context');
            }

            const exportSize = 800;
            const tempQr = new QRCodeStyling(buildQROptions(exportSize, exportSize));
            const blob = await tempQr.getRawData('png');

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
        state.dotsStyle = 'square';
        state.cornersSquareStyle = 'square';
        state.cornersDotStyle = 'square';
        state.logoDataUrl = null;
        state.logoName = '';
        state.size = 1000;
        state.margin = 15;
        state.ecc = 'Q';

        // UI updates
        elements.urlInput.value = 'https://github.com/AMK500/Create_a-QR_code';
        elements.fgColor.value = '#0f172a';
        elements.fgColorHex.value = '#0f172a';
        elements.bgColor.value = '#ffffff';
        elements.bgColorHex.value = '#ffffff';
        elements.bgTransparentToggle.checked = false;
        elements.bgColorRow.style.opacity = '1';
        elements.bgColorRow.style.pointerEvents = 'auto';

        elements.sizeSlider.value = 1000;
        elements.sizeVal.textContent = '1000 × 1000 px';
        elements.marginSlider.value = 15;
        elements.marginVal.textContent = '15 px';

        // Reset tabs
        elements.typeTabs.forEach(t => t.classList.toggle('active', t.dataset.type === 'url'));
        elements.typeViews.forEach(v => v.classList.toggle('active', v.id === 'view-url'));

        // Reset pill buttons
        document.querySelectorAll('.pill-group .pill-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector('#dotsStyleGroup [data-value="square"]')?.classList.add('active');
        document.querySelector('#cornersSquareGroup [data-value="square"]')?.classList.add('active');
        document.querySelector('#cornersDotGroup [data-value="square"]')?.classList.add('active');
        document.querySelector('#eccGroup [data-value="Q"]')?.classList.add('active');

        // Reset Swatches
        elements.paletteSwatches.forEach(s => s.classList.toggle('active', s.dataset.color === '#0f172a'));

        // Reset Logo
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

                // If user uploads logo, recommend high error correction level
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
