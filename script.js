/* Ayman Rezk portfolio: language, theme, navigation, project filter + lightbox, brief form.
   Vanilla JS, no dependencies. English lives in the HTML; this file holds the Arabic strings. */
(function () {
    'use strict';

    var WA_NUMBER = '201279496786';
    var EMAIL = 'aymanrizk83@gmail.com';
    var doc = document.documentElement;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function $(s, r) { return (r || document).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
    function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; }

    /* ------------------------------------------------------------------
       Arabic strings (English is the text already in the HTML)
       ------------------------------------------------------------------ */
    var AR = {
        'skip': 'انتقل إلى الأعمال',
        'nav.work': 'الأعمال', 'nav.services': 'الخدمات', 'nav.reviews': 'التقييمات', 'nav.about': 'نبذة', 'nav.faq': 'أسئلة شائعة', 'nav.cta': 'ابدأ مشروعك',

        'hero.greeting': 'مرحبًا، أنا أيمن رزق.',
        'hero.role': 'محلل بيانات',
        'hero.title': 'من البيانات المبعثرة إلى <span class="highlight-cyan">حلول أعمال أكثر ذكاءً.</span>',
        'hero.description': 'Power BI · Excel · أتمتة Google Sheets — <strong>مصممة حول عملك، لا قوالب جاهزة</strong>.',
        'hero.cta1': 'ابدأ على واتساب', 'hero.cta2': 'اشرح لي مشروعك',
        'hero.note': 'استشارة مجانية 15 دقيقة.',

        'trust.rating': 'على خمسات، 14 تقييم', 'trust.recent': 'تقييم آخر 6 أشهر', 'trust.complete': 'من الطلبات على خمسات مكتملة',
        'trust.cn': '4 دول', 'trust.cl': 'السعودية، عُمان، مصر، النرويج',

        'work.title': 'أحدث الداشبوردات',
        'work.sub': 'اضغط على أي داشبورد لترى كل صفحاته. أغلبها مع ملف العمل نفسه لتفتحه وترى طريقة بنائه.',
        'f.all': 'الكل', 'f.ar': 'عربي (RTL)',
        'p.pages4': '4 صفحات', 'p.pages3': '3 صفحات', 'p.pages2': 'صفحتان',
        'p.view': 'عرض الصفحات', 'p.view1': 'عرض الداشبورد', 'p.pbix': 'تحميل PBIX', 'p.xlsx': 'تحميل Excel',

        'p1.t': 'متابعة تنفيذ المهام',
        'p1.d': 'تقرير عربي من ثلاث صفحات لفريق يتابع 80 مهمة: ما المتأخر، ومن المسؤول عنه، وكم يبتعد تقدير الوقت عن الواقع.',
        'p1.f1': '80 مهمة متابَعة', 'p1.f2': '63% نسبة إنجاز', 'p1.f3': '47% دقة التخطيط',
        'p2.t': 'صحة محفظة المشاريع',
        'p2.d': '25 مشروعًا في 8 منشآت صحية: الحالة والمخاطر ونسبة الإنجاز، وأي منشأة تحتاج انتباه الإدارة أولاً.',
        'p2.f1': '25 مشروعًا', 'p2.f2': '64% صحة المحفظة', 'p2.f3': '7 مشاريع متأخرة',
        'p3.t': 'متابعة المخزون وتواريخ الانتهاء',
        'p3.d': 'المخزون والحد الأدنى وتواريخ الصلاحية لـ 25 صنفًا بالعربي، مع تنبيه للأصناف الحرجة والمنخفضة والقريبة من الانتهاء حسب الموقع.',
        'p3.f1': '625 وحدة', 'p3.f2': '7 أصناف حرجة', 'p3.f3': '3 قريبة من الانتهاء',
        'p4.t': 'الأداء المالي لمجموعة Everest',
        'p4.d': 'نظّفت 36 ألف صف من البيانات المالية بـ Python، ثم بنيت تقريرًا من صفحتين: الربح حسب الشركة ومركز التكلفة، والنمو السنوي والاتجاهات.',
        'p4.f1': '362.74M مبيعات', 'p4.f2': '+23.6% نمو المبيعات', 'p4.f3': '124.67M مجمل الربح',
        'p5.t': 'Superstore في Excel',
        'p5.d': 'داشبورد Excel من ثلاث صفحات للمبيعات والربح والجغرافيا وشرائح العملاء. يوضح المنتجات التي تُنزل الربح والولايات الأولى بالتوسع.',
        'p5.f1': '$2.3M مبيعات', 'p5.f2': '12.47% هامش ربح صافي', 'p5.f3': '5,009 طلبات',
        'p6.t': 'مبيعات سوبرماركت',
        'p6.d': 'ثلاثة فروع على مدى ثلاثة أشهر: المبيعات والدخل الإجمالي والتقييمات وطرق الدفع وأوقات الذروة، مع تحليل مكتوب وتقسيم العملاء لمجموعات (بيانات تجريبية).',
        'p6.f1': '3 فروع', 'p6.f2': '323K مبيعات', 'p6.f3': 'تقسيم العملاء',
        'p7.t': 'مبيعات العطور على نون',
        'p7.d': 'قوائم العطور على نون: الأسعار والماركات والأقسام والروائح، وكم تخفّض الخصومات متوسط السعر.',
        'p7.f1': '$331 متوسط السعر قبل الخصم', 'p7.f2': '$153 بعد الخصم',
        'p8.t': 'نظرة عامة على المبيعات',
        'p8.d': 'ملخص تنفيذي بالمؤشرات والأداء الإقليمي والاتجاهات الشهرية، مع صفحة تفاصيل بفلاتر. مبني على بيانات مولّدة.',
        'p8.f1': '$13.26M مبيعات', 'p8.f2': '252K وحدة', 'p8.f3': '960 منتجًا',
        'p9.t': 'عقارات Zoocasa',
        'p9.d': 'قوائم العقارات حسب النوع والعمر والمساحة والكراج والطوابق، مع فلاتر للحمامات والغرف.',
        'p9.f1': '2.13M متوسط السعر', 'p9.f2': 'من 99K إلى 32M',
        'work.cta': 'عندك بيانات مثل هذه في ملف إكسل؟ قل لي ماذا تريد أن تراه فيها.', 'work.cta.btn': 'اشرح لي مشروعك',

        'svc.title': 'ماذا أبني لك', 'svc.sub': 'كل مشروع يبدأ من أسئلتك أنت وليس من قالب جاهز. تستلم الملف الشغّال وجلسة شرح ووثائق مختصرة.',
        'svc.order': 'اطلب هذه الخدمة',
        'svc1.t': 'داشبوردات Power BI وExcel',
        'svc1.d': 'داشبوردات تفاعلية بمؤشرات وفلاتر وتفاصيل عند الطلب، تحوّل البيانات الخام إلى إجابات. بـ Power BI أو Excel، بالعربي أو الإنجليزي.',
        'svc1.l1': 'تسليم خلال 3–7 أيام', 'svc1.l2': 'الملف ملكك وليس تقريرًا مغلقًا', 'svc1.l3': 'جلسة شرح مشمولة',
        'svc2.t': 'تحليل بيانات متكامل',
        'svc2.d': 'تنظيف البيانات وتحليل استكشافي وتقرير بتوصيات يقدر فريقك أن يعمل بها، باستخدام Python وSQL وExcel.',
        'svc2.l1': 'بيانات نظيفة ومراجَعة', 'svc2.l2': 'نتائج بلغة واضحة', 'svc2.l3': 'خطوات تالية محددة',
        'svc3.t': 'أنظمة أعمال مخصصة',
        'svc3.d': 'مصممة حول سير عملك: أبني أنظمة عملية لتنظيم البيانات وأتمتة العمل المتكرر وتبسيط سير عمل الموظفين والإدارة. كل شركة تعمل بطريقة مختلفة. أخصص النظام ليتوافق مع سير عملك ومتطلباتك التشغيلية وبياناتك الحالية، مع مرونة للتطور مع نمو عملك.',
        'svc3.l1': 'Google Forms — جمع بيانات منظم', 'svc3.l2': 'Google Sheets — إدارة البيانات وتنظيمها', 'svc3.l3': 'Apps Script — أتمتة ومنطق أعمال وتطبيقات ويب تفاعلية',
        'svc3.demo': 'بوابة الفواتير',
        'st1.t': 'مكالمة استكشافية', 'st1.d': 'نراجع عملك وبياناتك والقرارات التي تحتاج اتخاذها.',
        'st2.t': 'مراجعة البيانات', 'st2.d': 'أنظّف بياناتك وأتحقق منها، أو أخبرك بصراحة إن لم تكن جاهزة.',
        'st3.t': 'بناء بنقاط مراجعة', 'st3.d': 'تراجع العمل في كل مرحلة، فتحدث التعديلات مبكرًا وبتكلفة أقل.',
        'st4.t': 'التسليم', 'st4.d': 'تستلم الملف وجلسة شرح ووثائق تحتفظ بها.',

        'rev.title': 'ماذا يقول العملاء', 'rev.sub': 'تقييمات حقيقية من خمسات بكلمات العملاء أنفسهم.',
        'rev.count': '14 تقييمًا منذ يوليو 2024', 'rev.s1': 'آخر 6 أشهر', 'rev.s2': 'طلبات مكتملة', 'rev.s3': 'متوسط سرعة الرد', 'rev.s3v': '7 دقائق',
        'rev.all': 'اقرأ كل التقييمات على خمسات',

        'about.title': 'أنا أيمن. أحوّل ملفات الإكسل إلى قرارات.',
        'about.p1': 'محلل بيانات من الإسكندرية في مصر. آخذ الملفات المبعثرة والتصديرات الخام وأبني منها داشبوردات يقرؤها المدير في دقيقة ويثق بها.',
        'about.p2': 'منذ 2024 عملت مع عملاء في السعودية وعُمان ومصر والنرويج. تخرجت في علوم البيانات من جامعة الإسكندرية، ومشروع الكرسي المتحرك بالتحكم الذهني حصل على المركز الأول في مسار الشركات ببرنامج رواد مصر الرقمية.',
        'about.p3': 'الدقة عندي قبل السرعة، وسأخبرك مبكرًا إذا كانت بياناتك لا تستطيع الإجابة عن سؤالك.',
        'stats.1': 'داشبورد وتحليل', 'stats.2': 'عميل في 4 دول', 'stats.3': 'طالبًا تم تدريبهم ضمن منحة DEPI', 'stats.4': 'أقل في العمل اليدوي بمراجعة الرواتب',

        'nw.badge': 'المركز الأول في مسار الشركات · DEPI',
        'nw.title': 'NeuroWheel: كرسي متحرك تقوده بعقلك',
        'nw.d': 'بنيت واجهة دماغ-حاسوب تقرأ إشارات EEG وتستخدم التعلم العميق لاكتشاف نية الحركة بدقة 90%. حصل المشروع على المركز الأول في مسار الشركات ببرنامج رواد مصر الرقمية وجائزة مالية.',
        'nw.gh': 'عرض الكود', 'nw.cert': 'شهادة الجائزة',
        'gh.title': 'أعمال علم بيانات أخرى على GitHub',
        'gh.1': '50 Startups: انحدار الربح', 'gh.2': 'مطالبات تأمين السيارات: تحليل استكشافي', 'gh.3': 'أداء الطلاب: تحليل وتنبؤ',

        'exp.title': 'الخبرات',
        'e1.date': 'يونيو 2024 – الآن',
        'e2.date': 'أبريل 2026 – أغسطس 2026',
        'e3.date': 'أبريل 2026',
        'e4.date': 'أكتوبر 2025 – ديسمبر 2025',
        'e5.date': 'يونيو 2025 – ديسمبر 2025',
        'e6.date': '2022 – يونيو 2026',
        'e2.t': 'مدرب عمل حر في تحليل البيانات، Freelance Yard',
        'e2.depi': 'DEPI · الجولة الرابعة',
        'e2.d': 'دربت 65+ طالبًا على بدء العمل الحر في تحليل البيانات: بناء محفظة الأعمال، وتطوير المهارات المطلوبة، والتواصل مع العملاء.',
        'e1.t': 'محلل بيانات مستقل', 'e1.d': 'أكثر من 25 مشروع تحليل لشركات صغيرة بـ Python وPower BI وExcel. داشبوردات مؤشرات تفاعلية، وأتمتة تقارير قلّلت الجهد اليدوي حتى 70%.',
        'e3.t': 'متدرب محلل رواتب، GBE', 'e3.d': 'أتمتة مراجعة رواتب على Excel وخفض وقت المعالجة من 15 دقيقة إلى 2 (حوالي 87%).',
        'e4.t': 'متدرب محلل بيانات، NTI', 'e4.d': 'تدريب عملي على Excel وSQL وPower BI ببيانات واقعية، وبناء داشبوردات واستخراج الرؤى.',
        'e5.t': 'متدرب ذكاء اصطناعي وعلوم بيانات، DEPI', 'e5.d': 'مسار Microsoft Machine Learning Engineer في مبادرة رواد مصر الرقمية. بنيت NeuroWheel وحصلت على المركز الأول في مسار الشركات.',
        'e6.t': 'بكالوريوس علوم البيانات', 'e6.d': 'كلية الحاسبات وعلوم البيانات، جامعة الإسكندرية. بتقدير عام ممتاز.',
        'e7.date': 'أكتوبر 2026 – الآن',
        'e7.t': 'مدرب عمل حر، NOVA MIND',
        'e7.depi': 'DEPI · الجولة الخامسة',
        'e7.d': 'دربت 40+ طالبًا على بدء العمل الحر في مجالات مختلفة، من بناء محفظة الأعمال وتطوير المهارات المطلوبة إلى التواصل مع العملاء، وشجعتهم على خوض التجربة وتجاوز رهبة البداية.',
        'exp.cv': 'تحميل السيرة الذاتية', 'exp.photo': 'أثناء عرض داشبورد Superstore أمام مجموعة',

        'cert.title': 'الشهادات',
        'c11.t': 'أفضل مشروع: NeuroWheel', 'c11.d': 'شهادة تقدير · رواد مصر الرقمية',
        'c1.t': 'الذكاء الاصطناعي وعلوم البيانات: Microsoft ML Engineer', 'c1.d': 'رواد مصر الرقمية · يونيو–ديسمبر 2025',
        'c2.t': 'تحليل البيانات: مهارات المحترف الحر', 'c2.d': 'NTI · 120 ساعة · الدرجة 85% · أكتوبر–ديسمبر 2025',
        'c6.t': 'SQL (أساسي)', 'c6.d': 'HackerRank · سبتمبر 2026',
        'c4.t': 'برنامج علوم البيانات', 'c4.d': 'تدريب FCDS الصيفي، MAIM · سبتمبر 2025',
        'c7.t': 'مقدمة في SQL', 'c7.d': 'DataCamp · يونيو 2025',
        'c5.t': 'Foundations: Data, Data, Everywhere', 'c5.d': 'Google عبر Coursera · فبراير 2025',
        'c9.t': 'العمل الحر: المستوى المتوسط', 'c9.d': 'ITIDA · 14 ساعة · يناير 2025',
        'c8.t': 'العمل الحر من الصفر', 'c8.d': 'ITIDA · 14 ساعة · يناير 2025',
        'c3.t': 'معسكر علوم البيانات', 'c3.d': 'Creativa، ITIDA · 35 ساعة · سبتمبر 2024',
        'c10.t': 'ITIDA Gigs', 'c10.d': 'برنامج تدريب عمل حر لمدة 3 أشهر',

        'faq.title': 'قبل أن تراسلني', 'faq.sub': 'أكثر الأسئلة التي يسألها العملاء.',
        'fq1': 'كم يستغرق تسليم الداشبورد؟', 'fa1': 'أغلب الداشبوردات تستغرق 3–7 أيام حسب نظافة بياناتك. أؤكد لك الموعد بعد الاطلاع على عينة من ملفك.',
        'fq2': 'ماذا أحتاج أن أرسل؟', 'fa2': 'بياناتك بصيغة Excel أو CSV أو Google Sheets، و3–5 أسئلة تريد أن تجيب عنها. وإن كانت الفكرة غير واضحة بعد، نحدّدها معًا في المكالمة المجانية (15 دقيقة).',
        'fq3': 'هل أستطيع إرسال عينة بدل البيانات كاملة؟', 'fa3': 'نعم. أرسل عينة مجهولة الهوية إن فضّلت. أحتاج صفوفًا كافية فقط لتصميم الداشبورد واختباره.',
        'fq4': 'هل أستطيع الطلب عبر خمسات؟', 'fa4': 'نعم. أغلب عملائي يطلبون عبر خمسات حيث تقرأ كل التقييمات الـ 14. ويمكنك أيضًا أن تبدأ من هنا على واتساب.',
        'fq5': 'هل تبني بالعربي والإنجليزي؟', 'fa5': 'الاثنين. يمكن أن يكون الداشبورد من اليمين لليسار بالعربي أو من اليسار لليمين بالإنجليزي. عملت مع عملاء في السعودية وعُمان ومصر والنرويج.',
        'fq6': 'وإن أردت تعديلات؟', 'fa6': 'أعرض العمل عليك في نقاط مراجعة أثناء البناء، فتحدث التعديلات مبكرًا. ويسعدني التعديل أثناء العمل.',
        'fq7': 'ما الأدوات التي تستخدمها؟', 'fa7': 'Power BI (DAX وPower Query) وExcel وSQL وPython وGoogle Sheets مع Apps Script. أختار ما يناسب ما تستخدمه أنت.',

        'ct.title': 'قل لي ما تحتاجه',
        'ct.sub': 'املأ النموذج فتُفتح رسالة واتساب جاهزة إليّ. سأرد بأسئلة وموعد تسليم والخطوات التالية. أول مكالمة 15 دقيقة مجانية.',
        'ct.khamsat': 'اطلب عبر خمسات', 'ct.loc': 'الإسكندرية، مصر · أعمل عن بُعد',
        'fm.name': 'اسمك', 'fm.service': 'ماذا تحتاج؟',
        'fm.s1': 'داشبورد Power BI أو Excel', 'fm.s2': 'تحليل بيانات وتقرير', 'fm.s3': 'أتمتة Google Sheets / Apps Script', 'fm.s4': 'لست متأكدًا بعد',
        'fm.data': 'أين بياناتك؟', 'fm.d1': 'ملفات Excel أو CSV', 'fm.d2': 'Google Sheets', 'fm.d3': 'قاعدة بيانات أو تصدير من نظام', 'fm.d4': 'لست متأكدًا',
        'fm.when': 'متى تحتاجه؟', 'fm.w1': 'في أقرب وقت', 'fm.w2': 'خلال أسبوع', 'fm.w3': 'بعد أسبوعين أو أكثر', 'fm.w4': 'الوقت مرن',
        'fm.msg': 'ما الذي يجب أن يجيب عنه الداشبورد؟ (اختياري)',
        'fm.ph': 'مثال: أي المنتجات تخسر، وأي فرع هو الأبطأ؟',
        'fm.err': 'أضف اسمك حتى أعرف لمن أرد.', 'fm.send': 'أرسل على واتساب', 'fm.mail': 'أو أرسل بالبريد',
        'foot.rights': 'جميع الحقوق محفوظة.', 'dock.wa': 'واتساب', 'dock.brief': 'أرسل طلبك'
    };
    var AR_META = {
        title: 'أيمن رزق — محلل بيانات | Power BI وأدوات الأعمال',
        desc: 'محلل بيانات من مصر يبني داشبوردات Power BI وExcel خلال 3–7 أيام. تقييم 4.8 على خمسات من 14 تقييمًا. عملاء من السعودية وعُمان ومصر والنرويج. استشارة مجانية 15 دقيقة.'
    };
    var WA_HELLO = {
        en: "Hi Ayman, I'd like to discuss a data project",
        ar: 'مرحبًا أيمن، أود مناقشة مشروع بيانات'
    };

    /* ------------------------------------------------------------------
       Language
       ------------------------------------------------------------------ */
    var metaDesc = $('meta[name="description"]');
    var metaTitle = $('meta[name="title"]');
    var EN_META = {
        title: document.title,
        metaTitle: metaTitle ? metaTitle.getAttribute('content') : document.title,
        desc: metaDesc ? metaDesc.getAttribute('content') : ''
    };

    // Remember the English text that ships in the HTML
    $$('[data-i18n]').forEach(function (el) { if (!el.hasAttribute('data-en-only')) el.dataset.en = el.textContent; });
    $$('[data-i18n-html]').forEach(function (el) { el.dataset.enHtml = el.innerHTML; });
    $$('[data-i18n-attr]').forEach(function (el) {
        el.dataset.enAttr = el.getAttribute('data-i18n-attr').split(';').map(function (p) {
            var a = p.split(':')[0]; return a + ':' + (el.getAttribute(a) || '');
        }).join('|');
    });

    function lang() { return doc.getAttribute('lang') === 'ar' ? 'ar' : 'en'; }

    function waHref(l) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_HELLO[l]); }

    function applyLang(l) {
        var ar = l === 'ar';
        doc.setAttribute('lang', l);
        doc.setAttribute('dir', ar ? 'rtl' : 'ltr');
        $$('[data-i18n]').forEach(function (el) {
            if (el.hasAttribute('data-en-only')) return;
            var k = el.getAttribute('data-i18n');
            el.textContent = (ar && AR[k] !== undefined) ? AR[k] : (el.dataset.en !== undefined ? el.dataset.en : el.textContent);
        });
        $$('[data-i18n-html]').forEach(function (el) {
            var k = el.getAttribute('data-i18n-html');
            el.innerHTML = (ar && AR[k] !== undefined) ? AR[k] : el.dataset.enHtml;
        });
        $$('[data-i18n-attr]').forEach(function (el) {
            el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
                var a = pair.split(':')[0], k = pair.split(':')[1];
                if (ar && AR[k] !== undefined) el.setAttribute(a, AR[k]);
                else {
                    var m = (el.dataset.enAttr || '').split('|').filter(function (x) { return x.indexOf(a + ':') === 0; })[0];
                    if (m) el.setAttribute(a, m.slice(a.length + 1));
                }
            });
        });
        document.title = ar ? AR_META.title : EN_META.title;
        if (metaTitle) metaTitle.setAttribute('content', ar ? AR_META.title : EN_META.metaTitle);
        if (metaDesc) metaDesc.setAttribute('content', ar ? AR_META.desc : EN_META.desc);
        var lbl = $('#lang-label'); if (lbl) lbl.textContent = ar ? 'EN' : 'AR';
        var hw = $('#hero-wa'), dw = $('#dock-wa');
        if (hw) hw.href = waHref(l); if (dw) dw.href = waHref(l);
        store('lang', l);
    }

    var langBtn = $('#lang-toggle');
    if (langBtn) langBtn.addEventListener('click', function () { applyLang(lang() === 'ar' ? 'en' : 'ar'); });
    if (lang() === 'ar') applyLang('ar'); else { var hw0 = $('#hero-wa'), dw0 = $('#dock-wa'); if (hw0) hw0.href = waHref('en'); if (dw0) dw0.href = waHref('en'); }

    /* ------------------------------------------------------------------
       Theme
       ------------------------------------------------------------------ */
    var themeIcon = $('#theme-icon');
    function applyTheme(t) {
        doc.setAttribute('data-theme', t);
        if (themeIcon) themeIcon.className = t === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        var m = $('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'dark' ? '#191B22' : '#F4F2F9');
        store('theme', t);
        window.dispatchEvent(new CustomEvent('themechange', { detail: t }));
    }
    applyTheme(doc.getAttribute('data-theme') || 'dark');
    var themeBtn = $('#theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', function () { applyTheme(doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });

    /* ------------------------------------------------------------------
       Nav: stuck state, scroll bar, active link, mobile menu
       ------------------------------------------------------------------ */
    var nav = $('#nav'), bar = $('.scroll-bar');
    function onScroll() {
        var y = window.scrollY || 0;
        if (nav) nav.classList.toggle('is-stuck', y > 24);
        if (bar) {
            var max = doc.scrollHeight - window.innerHeight;
            bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var links = $$('.nav-links a');
    var NAV_OF = { beyond: 'about', background: 'about' };
    if ('IntersectionObserver' in window) {
        var secObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                var key = NAV_OF[en.target.id] || en.target.id;
                links.forEach(function (a) { a.classList.toggle('is-here', a.getAttribute('href') === '#' + key); });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        ['top', 'work', 'services', 'reviews', 'about', 'beyond', 'background', 'faq', 'contact'].forEach(function (id) { var s = document.getElementById(id); if (s) secObs.observe(s); });
    }

    var menuBtn = $('#menu-btn'), navLinks = $('#nav-links');
    function setMenu(open) {
        if (!navLinks || !menuBtn) return;
        navLinks.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.querySelector('i').className = open ? 'fas fa-xmark' : 'fas fa-bars';
    }
    if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!navLinks.classList.contains('open')); });
    links.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

    /* ------------------------------------------------------------------
       Project filter
       ------------------------------------------------------------------ */
    var chips = $$('.chip[data-filter]');
    chips.forEach(function (c) {
        c.addEventListener('click', function () {
            var f = c.dataset.filter;
            chips.forEach(function (x) { var on = x === c; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
            var firstShown = true;
            $$('.proj').forEach(function (p) {
                var show = f === 'all' || p.dataset.tags.split(' ').indexOf(f) > -1;
                p.hidden = !show;
                // the large layout belongs to the first visible card only
                p.classList.toggle('proj-lead', show && firstShown);
                if (show) firstShown = false;
            });
            balanceGrid();
        });
    });

    /* Keep the last row of the project grid full: 6-column grid, cards span 2 (desktop) or 1 (tablet).
       One leftover card becomes a wide row; two leftovers split the row in half. */
    var grid = $('#proj-grid');
    function balanceGrid() {
        if (!grid) return;
        var cards = $$('.proj', grid).filter(function (p) { return !p.hidden; });
        cards.forEach(function (p) { p.classList.remove('proj-wide', 'proj-half'); });
        var cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
        var rest = cards.filter(function (p) { return !p.classList.contains('proj-lead'); });
        var perRow = cols >= 6 ? 3 : cols;
        var rem = rest.length % perRow;
        if (perRow < 2 || !rem) return;
        if (rem === 1) rest[rest.length - 1].classList.add('proj-wide');
        else { rest[rest.length - 1].classList.add('proj-half'); rest[rest.length - 2].classList.add('proj-half'); }
    }
    var gridTick = null;
    window.addEventListener('resize', function () { cancelAnimationFrame(gridTick); gridTick = requestAnimationFrame(balanceGrid); });
    balanceGrid();

    /* ------------------------------------------------------------------
       Lightbox
       ------------------------------------------------------------------ */
    var lb = $('#lb'), lbImg = $('#lb-img'), lbTitle = $('#lb-title'), lbPos = $('#lb-pos');
    var set = [], idx = 0, opener = null;
    function lbShow() {
        lbImg.src = set[idx];
        lbPos.textContent = set.length > 1 ? '(' + (idx + 1) + ' / ' + set.length + ')' : '';
    }
    function lbOpen(card, btn) {
        set = (card.dataset.gallery || '').split('|').filter(Boolean);
        if (!set.length) return;
        idx = 0; opener = btn;
        var h = $('h3', card); lbTitle.textContent = h ? h.textContent : '';
        lbImg.alt = lbTitle.textContent;
        lb.classList.toggle('single', set.length < 2);
        lb.hidden = false; document.body.style.overflow = 'hidden';
        lbShow(); $('#lb-close').focus();
    }
    function lbClose() { lb.hidden = true; document.body.style.overflow = ''; lbImg.removeAttribute('src'); if (opener) opener.focus(); }
    function lbStep(d) { if (set.length < 2) return; idx = (idx + d + set.length) % set.length; lbShow(); }
    $$('[data-open]').forEach(function (b) { b.addEventListener('click', function () { lbOpen(b.closest('.proj'), b); }); });
    $('#lb-close').addEventListener('click', lbClose);
    $('#lb-prev').addEventListener('click', function () { lbStep(-1); });
    $('#lb-next').addEventListener('click', function () { lbStep(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
    lbImg.addEventListener('click', function () { lbStep(1); });
    document.addEventListener('keydown', function (e) {
        if (lb.hidden) return;
        if (e.key === 'Escape') lbClose();
        if (e.key === 'Tab') {
            var f = [$('#lb-close'), $('#lb-prev'), $('#lb-next')].filter(function (x) { return getComputedStyle(x).visibility !== 'hidden'; });
            var i = f.indexOf(document.activeElement);
            e.preventDefault();
            f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
        if (e.key === 'ArrowRight') lbStep(lang() === 'ar' ? -1 : 1);
        if (e.key === 'ArrowLeft') lbStep(lang() === 'ar' ? 1 : -1);
    });
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
        if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
        if (Math.abs(dx) > 50) lbStep((dx < 0 ? 1 : -1) * (lang() === 'ar' ? -1 : 1));
    });

    /* ------------------------------------------------------------------
       Stat count-up (numbers only; never touches images or layout)
       ------------------------------------------------------------------ */
    if (!reduce && 'IntersectionObserver' in window) {
        $$('[data-count]').forEach(function (el) {
            var end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '';
            var io = new IntersectionObserver(function (en) {
                if (!en[0].isIntersecting) return; io.disconnect();
                var t0 = performance.now();
                (function tick(t) {
                    var p = Math.min((t - t0) / 1200, 1), e = 1 - Math.pow(1 - p, 3);
                    el.textContent = Math.round(end * e) + suf;
                    if (p < 1) requestAnimationFrame(tick);
                })(t0);
            }, { threshold: .6 });
            io.observe(el);
        });
    }

    /* ------------------------------------------------------------------
       Brief form -> WhatsApp (or email)
       ------------------------------------------------------------------ */
    var form = $('#brief'), nameEl = $('#f-name'), err = $('#f-err');
    $$('[data-pick]').forEach(function (a) {
        a.addEventListener('click', function () { var s = $('#f-service'); if (s) s.value = a.dataset.pick; });
    });
    function optText(id) { var s = document.getElementById(id); return s.options[s.selectedIndex].textContent.trim(); }
    function buildMessage() {
        var ar = lang() === 'ar';
        var L = ar
            ? { hi: 'مرحبًا أيمن، أنا ', need: 'أحتاج: ', data: 'مكان البيانات: ', when: 'الموعد: ', goal: 'ما أريد معرفته: ', src: '(أُرسلت من موقعك)' }
            : { hi: "Hi Ayman, I'm ", need: 'I need: ', data: 'My data: ', when: 'Timeline: ', goal: 'What I want to know: ', src: '(Sent from your portfolio)' };
        var msg = ($('#f-msg').value || '').trim();
        var lines = [L.hi + nameEl.value.trim() + '.', L.need + optText('f-service'), L.data + optText('f-data'), L.when + optText('f-when')];
        if (msg) lines.push(L.goal + msg);
        lines.push(L.src);
        return lines.join('\n');
    }
    function valid() {
        var ok = nameEl.value.trim().length > 1;
        nameEl.classList.toggle('is-bad', !ok); err.hidden = ok;
        if (!ok) nameEl.focus();
        return ok;
    }
    nameEl.addEventListener('input', function () { if (nameEl.value.trim().length > 1) { nameEl.classList.remove('is-bad'); err.hidden = true; } });
    form.addEventListener('submit', function (e) {
        e.preventDefault(); if (!valid()) return;
        var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage());
        var w = window.open(url, '_blank', 'noopener'); if (!w) window.location.href = url;
    });
    $('#f-mail').addEventListener('click', function () {
        if (!valid()) return;
        var subj = (lang() === 'ar' ? 'طلب مشروع من ' : 'Project inquiry from ') + nameEl.value.trim();
        window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(buildMessage());
    });

    var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
})();