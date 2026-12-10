/* ============================================================
   مسار — دليل كورسات لغات مجانية. كل محتوى الموقع في الملف ده.

   القاعدة: مفيش كورس مكتوب هنا من غير رابط صفحة أصله، ومصدر مسمّى،
   ونوع ترخيص واضح. لو ضفت كورس من لوحة التحكم (admin.html)، الملف
   ده هو اللي بيتنزّل منها وبتحلّ محلّه.

   access:
     "open" = الترخيص بيسمح بإعادة النشر بشرط ذكر المصدر
     "link" = لينك للمصدر بس، مفيش إذن بإعادة نشر المحتوى
   ============================================================ */

const ph = (v) => ({ ph: true, v: String(v) });

window.MASAR = {
  preview: true,
  notice: "نسخة تجريبية: الكورسات دي متأكدين منها من صفحات أصحابها يوم 10 ديسمبر 2026، وبيانات التواصل لسه ناقصة. عدّل من data.js أو من لوحة التحكم.",

  brand: { name: "مسار", tagline: "دليل كورسات لغات مجانية" },

  contact: {
    whatsapp: "", // رقم واتساب — لو حطيته هنا، الرقم بيظهر على الموقع لكل زائر
    email: "",
    // رابط استقبال اقتراحات الكورسات (Web3Forms أو أي خدمة بتقبل POST).
    // لو حطيت المفتاح/الرابط هنا، قسم «اقترح كورس» يظهر والفورم يبعت عليه،
    // ومش بيظهر لا رقم ولا إيميل على الصفحة. لو فاضي، القسم كله مخفي.
    formEndpoint: "https://api.web3forms.com/submit",
    // مفتاح Web3Forms (عام، بيسمح بس بإرسال الفورم، مش بيكشف إيميل ولا رقم)
    formKey: "6fb15c48-cbc0-46ee-b240-f25c6863c817"
  },

  /* ===== مكان واحد بس لرابط الشيت =====
     الصق هنا رابط Google Sheet منشور بصيغة CSV، والموقع هيقرأ الكورسات منه
     بدل القايمة اللي تحت. لو الرابط فاضي أو الشيت وقع، الموقع بيرجع
     تلقائيًا للكورسات المكتوبة في الملف ده.
     الشكل: https://docs.google.com/spreadsheets/d/<ID>/gviz/tq?tqx=out:csv
     الأعمدة المطلوبة موجودة في admin.html (زرار «قالب الشيت»). */
  sheet: {
    csvUrl: ""
  },

  checkedOn: "10 ديسمبر 2026",

  hero: {
    eyebrow: "كورسات مجانية من مصادرها الأصلية",
    title: "كل كورسات اللغات المجانية،",
    titleAccent: "في مسار واحد.",
    lede: "مسار بيجمع كورسات لغات مجانية من جامعات ومؤسسات ومصادر حكومية، مرتبة باللغة والمستوى، وكل كورس مكتوب جنبه مين صاحبه وإيه اللي ترخيصه بيسمح بيه.",
    primary: { label: "شوف الكورسات", href: "#courses" },
    secondary: { label: "إزاي بنصنّف", href: "#legend" },
    points: [
      "مفيش فلوس ومفيش تسجيل عندنا",
      "كل رابط مفتوح ومتأكد منه يوم 10 ديسمبر 2026",
      "كل كورس مكتوب جنبه ترخيصه: ينفع نعيد نشره ولا لينك بس"
    ]
  },

  howTitle: "إزاي تستخدم مسار",
  howLede: "أربع خطوات، ومفيش حساب ولا دفع.",
  steps: [
    { title: "اختار اللغة", desc: "فلتر باللغة أو بالمستوى، وشوف اللي متاح فعلًا." },
    { title: "بص على الترخيص", desc: "كل كورس عليه علامة: ينفع نعيد نشره هنا، ولا لينك للمصدر بس." },
    { title: "افتح الكورس من مصدره", desc: "الرابط بيوديك لصفحة صاحب الكورس الأصلية، مش لنسخة وسيطة." },
    { title: "ابعت كورس ناقص", desc: "لو عندك كورس مجاني متأكد منه، ابعتهولنا ونراجعه ونضيفه." }
  ],

  langsTitle: "الكورسات حسب اللغة",
  langsLede: "بنبدأ بالإنجليزي والإسباني والتركي، وبنضيف كل لغة نتأكد من كورساتها.",

  coursesTitle: "كل الكورسات",
  coursesLede: "كل كورس هنا مجاني على صفحة صاحبه، ومفيش كورس متسجل من غير رابط وصفي وترخيص واضح.",
  coursesHint: "اضغط على أي كورس وهو يفتح صفحة المصدر في تاب جديد.",

  filterLangLabel: "اللغة",
  filterLevelLabel: "المستوى",
  filterAccessLabel: "الترخيص",
  emptyText: "مفيش كورسات بالفلتر ده. جرّب فلتر تاني.",

  legend: {
    title: "إيه معنى العلامتين اللي على كل كورس",
    lede: "الفكرة إنك تعرف بالظبط إيه اللي إحنا مسموح لنا نعمله، وإيه اللي بنوصّل له باللينك بس.",
    items: [
      {
        kind: "open",
        name: "ينفع نعيد نشره",
        desc: "صاحب الكورس ناشر ترخيص بيسمح بالنسخ وإعادة النشر بشرط ذكر المصدر (زي Creative Commons أو ملكية عامة). دي الكورسات اللي ممكن تتنسخ هنا بالالتزام بشرط الترخيص.",
        rule: "بنسيب رابط النسخة الأصلية دايمًا، وبنكتب اسم الترخيص وشرطه."
      },
      {
        kind: "link",
        name: "لينك للمصدر بس",
        desc: "الكورس مجاني إنك تتعلم منه على صفحة صاحبه، بس مفيش ترخيص بيسمح بنسخ محتواه ونشره في مكان تاني.",
        rule: "بنوصّل باللينك، ومش بننسخ ولا نرفع أي مادة من عنده."
      }
    ]
  },

  /* ===== المستويات بمقاس CEFR =====
     level: كود المستوى (A0, A1, A2, B1, B2, C1) أو "" لما المصدر مش بيحدد مستوى.
     الترتيب في الموقع: A0 ثم A1 … ثم «مش محدد» آخر حاجة، وجوّه كل لغة.
     الخريطة اللي اتعملت من الأوصاف القديمة: تمهيدي → A0، مبتدئ → A1، أساسي → A1،
     جامعي أول → A2، متوسط → B1، متقدم → B2، كل المستويات / غير محدد → "" (مش محدد).
     الوصف الأصلي بيفضل في levelRaw على كل كارت.
  */
  courses: [
    {
      id: "en-openlearn-everyday-english-1",
      title: "إنجليزي وظيفي — Everyday English 1",
      lang: "en", level: "A0", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/everyday-english-1/",
      desc: "مقدمة في مهارات الإنجليزية المستخدمة في الشغل والدراسة والحياة اليومية، ومكتوب إنها تحضير لمستوى Functional Skills Level 1.",
      meta: ["48 ساعة", "شهادة إتمام من الموقع"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "en-voa-lets-learn-english-1",
      title: "Let's Learn English — Level 1",
      lang: "en", level: "A1", levelRaw: "كورس للمبتدئين (وصف الموقع)",
      source: "VOA Learning English — صوت أمريكا",
      url: "https://learningenglish.voanews.com/p/5644.html",
      desc: "52 أسبوع، درس كل أسبوع بفيديو، ومعاه أوراق عمل واختبارات، معمول بواسطة مدرّسين أمريكيين معتمدين.",
      meta: ["52 درس", "فيديو + أوراق عمل"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://learningenglish.voanews.com/p/5374.html",
      note: "النص والصوت والفيديو من إنتاج VOA ملكية عامة بشرط ذكر المصدر، لكن أي مواد طرف ثالث داخل الصفحة مش ملكية عامة."
    },
    {
      id: "en-bbc-learning-english",
      title: "BBC Learning English",
      lang: "en", level: "", levelRaw: "بتختار المستوى من الصفحة",
      source: "BBC Learning English",
      url: "https://www.bbc.co.uk/learningenglish/",
      desc: "دروس ومقاطع وقصص إخبارية مبسطة، والصفحة بتقسّمها حسب المستوى اللي تختاره.",
      meta: ["دروس مستمرة", "فيديو وصوت"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "مواد BBC متاحة للاستخدام الشخصي على موقعها، ومش مسموح بنسخها ونشرها في مكان تاني."
    },
    {
      id: "es-openlearn-getting-started-spanish-1",
      title: "Getting started with Spanish 1",
      lang: "es", level: "A0", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/getting-started-spanish-1",
      desc: "أسبوعين من الأساسيات: تحيات، أرقام، ومواقف يومية، بمهام تفاعلية وشرح مبسّط.",
      meta: ["8 ساعات", "أسبوعين"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الكورس مقتطف من كورس مدفوع عند نفس الجامعة، وده اللي بيخلي الجزء المجاني قصير."
    },
    {
      id: "es-fsi-spanish-basic-1",
      title: "FSI Spanish Basic Course — Volume 1",
      lang: "es", level: "A1", levelRaw: "Basic Course (اسم الدورة عند FSI)",
      source: "Live Lingua — كورسات FSI",
      url: "https://www.livelingua.com/course/fsi/spanish_basic_course_-_volume_1",
      desc: "كورس إسباني من معهد الخدمة الخارجية الأمريكي، متاح كملفات PDF وصوتيات للتحميل المباشر.",
      meta: ["698 صفحة", "783 دقيقة صوت"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "الموقع بيقول إن مادة FSI ملكية عامة ويسمح بتحميل الملفات واستخدامها. المادة قديمة (أكتر من 30 سنة) فبعض المحتوى ممكن يكون قديم."
    },
    {
      id: "es-mit-spanish-1",
      title: "MIT Spanish I",
      lang: "es", level: "A2", levelRaw: "Level: Undergraduate",
      source: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/21g-701-spanish-i-fall-2003/",
      desc: "مادة كورس إسباني أول من MIT، بمنهج وواجبات ومواد الكورس كاملة على OpenCourseWare.",
      meta: ["مادة كورس كاملة", "منهج + واجبات"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://ocw.mit.edu/terms/",
      note: "الترخيص بيسمح بالنسخ وإعادة النشر غير التجاري مع ذكر المصدر والترخيص."
    },
    {
      id: "es-trayectos",
      title: "Trayectos — إسباني للمبتدئين",
      lang: "es", level: "A1", levelRaw: "Novice learners (وصف الموقع)",
      source: "COERLL — جامعة تكساس",
      url: "https://trayectosoer.org/",
      desc: "منهج إسباني مفتوح للمبتدئين على سنة أولى، بكتاب PDF وميديا أصلية، وفيه نسخة مطبوعة اختيارية.",
      meta: ["منهج سنة أولى", "PDF + ميديا"],
      access: "open",
      licence: "CC BY-SA",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      note: "الموقع بيقول صريح إن المستخدمين أحرار يعدّلوا المحتوى ويشاركوا النسخ المعدّلة بشرط الترخيص بالمثل."
    },
    {
      id: "tr-merhaba-coerll",
      title: "Her Şey Bir Merhaba ile Başlar — تركي",
      lang: "tr", level: "B1", levelRaw: "Intermediate → Advanced (وصف الموقع)",
      source: "COERLL — جامعة تكساس",
      url: "https://merhaba.coerll.utexas.edu/",
      desc: "منهج تركي مفتوح بأربع وحدات عن المجتمع التركي، بكتاب PDF ونسخة Google Docs قابلة للتعديل وقناة فيديو.",
      meta: ["4 وحدات", "PDF + Google Docs"],
      access: "open",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      note: "الموقع بيقول إن الكتاب مرخّص CC BY-SA ومتاح للتحميل مجانًا، وفيه نسخة مطبوعة للبيع اختياريًا."
    },
    {
      id: "tr-fsi-turkish-basic-1",
      title: "FSI Turkish Basic Course — Volume 1",
      lang: "tr", level: "A1", levelRaw: "Basic Course (اسم الدورة عند FSI)",
      source: "Live Lingua — كورسات FSI",
      url: "https://www.livelingua.com/course/fsi/turkish-basic-course-(volume-1)",
      desc: "كورس تركي من معهد الخدمة الخارجية الأمريكي، ملفات PDF وصوتيات للتحميل المباشر.",
      meta: ["416 صفحة", "533 دقيقة صوت"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "مادة FSI ملكية عامة حسب الموقع، والتحميل مجاني. المادة قديمة فبعض التعبيرات ممكن تكون قديمة."
    },
    {
      id: "tr-yunus-emre",
      title: "Learn Turkish — Yunus Emre Institute",
      lang: "tr", level: "", levelRaw: "مستويات مختلفة على الموقع",
      source: "Yunus Emre Institute (تركيا)",
      url: "https://turkce.yee.org.tr/en/",
      desc: "بوابة تعليم تركي مجانية من المعهد الثقافي التركي، فيها فيديوهات وكورسات أونلاين بمستويات.",
      meta: ["فيديوهات", "كورسات أونلاين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "المحتوى مجاني على موقعهم، ومفيش ترخيص منشور بيسمح بنسخه، فإحنا بنوصّل باللينك بس."
    },
    {
      id: "tr-yasar-university",
      title: "Learning Turkish — جامعة Yaşar",
      lang: "tr", level: "", levelRaw: "وحدات (Modules) من غير تحديد CEFR",
      source: "Yaşar University",
      url: "https://turkish.yasar.edu.tr/?l=en",
      desc: "منصة تعليم تركي مجانية من جامعة تركية: فيديوهات محاضرات، ومسلسلات قصيرة، وألعاب، وترجمة عربية متاحة للفيديوهات.",
      meta: ["فيديوهات + مسلسلات", "ترجمة عربية"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الصفحة بتقول إن التعلم مجاني على المنصة، ومفيش ترخيص بيسمح بإعادة نشر المواد."
    }
  ],

  suggest: {
    title: "تعرف كورس مجاني ناقص؟",
    lede: "ابعتلنا الكورس، وإحنا نراجع صفحته وترخيصه قبل ما نضيفه.",
    bullets: [
      "لازم يكون مجاني على صفحة صاحبه",
      "بنراجع الترخيص قبل النشر",
      "بنكتب اسم المصدر والرابط دايمًا"
    ],
    formNote: "الفورم بيجهّز رسالة واتساب فيها تفاصيل الكورس.",
    submit: "ابعت الكورس على واتساب"
  },

  footer: {
    about: "مسار دليل لكورسات اللغات المجانية، بيوصّل لصفحات أصحابها ويكتب ترخيص كل كورس.",
    colLinks: {
      title: "الموقع",
      items: [
        { label: "الكورسات", href: "#courses" },
        { label: "اللغات", href: "#langs" },
        { label: "إزاي بنصنّف", href: "#legend" },
        { label: "اقترح كورس", href: "#suggest" },
        { label: "لوحة التحكم", href: "admin.html" }
      ]
    },
    colContact: { title: "تواصل" },
    legal: ["مسار © 2026", ph("سياسة الخصوصية"), ph("شروط الاستخدام")]
  }
};
