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
  // أنواع التعلم — كل كورس ليه نوع واحد أساسي
  skills: {
    full: "كورس كامل",
    grammar: "دروس وقواعد",
    listening: "استماع",
    reading: "قراءة",
    speaking: "محادثة ونطق",
    vocab: "مفردات",
    exams: "امتحانات"
  },
  kindsTitle: "عايز تتعلم إيه؟",
  kindsLede: "اختار نوع التعلم وهنوريك الكورسات بتاعته في كل اللغات. أو انزل تحت وابدأ باللغة.",
  skillsDesc: {
    grammar: "شرح القواعد وتمارين مرتبة بالمستوى.",
    listening: "بودكاست وحلقات صوتية بنصوص.",
    reading: "نصوص وأخبار مبسطة بأسئلة فهم.",
    speaking: "نطق ومحادثة وتعبيرات دارجة.",
    vocab: "كلمات وتعبيرات شائعة.",
    exams: "نماذج امتحانات رسمية وتدريب."
  },
  filterLangLabel: "اللغة",
  filterSkillLabel: "نوع التعلم",
  filterLevelLabel: "المستوى",
  langInfo: {
    en: "من Everyday English للجامعة المفتوحة لكورسات VOA وBBC.",
    es: "OpenLearn وFSI وMIT ومنهج Trayectos المفتوح.",
    tr: "Her Şey Bir Merhaba ile Başlar وFSI ويونس إمره وجامعة يشار.",
    fr: "OpenLearn وFSI وMIT وتمارين TV5MONDE.",
    de: "OpenLearn وFSI وMIT وكورسات Deutsche Welle.",
    it: "OpenLearn وFSI وMIT.",
    ar: "FSI للعربية السعودية، ومشروع UC Davis، وكورسات الجزيرة."
  },
  preview: false,
  notice: "",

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
  langsLede: "سبع لغات لحد دلوقتي: إنجليزي، إسباني، تركي، فرنسي، ألماني، إيطالي، وعربي لغير الناطقين.",

  coursesTitle: "كل الكورسات",
  coursesLede: "اختار اللغة الأول، بعدين نوع التعلم (كورس كامل، دروس وقواعد، استماع…). جوّه كل لغة الكورسات مرتبة بالمستوى من A0 لفوق.",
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
      lang: "en", skill: "full", level: "A0", levelRaw: "Level 1: Introductory",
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
      lang: "en", skill: "full", level: "A1", levelRaw: "كورس للمبتدئين (وصف الموقع)",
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
      lang: "en", skill: "full", level: "", levelRaw: "بتختار المستوى من الصفحة",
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
      lang: "es", skill: "full", level: "A0", levelRaw: "Level 1: Introductory",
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
      lang: "es", skill: "full", level: "A1", levelRaw: "Basic Course (اسم الدورة عند FSI)",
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
      lang: "es", skill: "full", level: "A2", levelRaw: "Level: Undergraduate",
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
      lang: "es", skill: "full", level: "A1", levelRaw: "Novice learners (وصف الموقع)",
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
      lang: "tr", skill: "full", level: "B1", levelRaw: "Intermediate → Advanced (وصف الموقع)",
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
      lang: "tr", skill: "full", level: "A1", levelRaw: "Basic Course (اسم الدورة عند FSI)",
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
      lang: "tr", skill: "full", level: "", levelRaw: "مستويات مختلفة على الموقع",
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
      lang: "tr", skill: "full", level: "", levelRaw: "وحدات (Modules) من غير تحديد CEFR",
      source: "Yaşar University",
      url: "https://turkish.yasar.edu.tr/?l=en",
      desc: "منصة تعليم تركي مجانية من جامعة تركية: فيديوهات محاضرات، ومسلسلات قصيرة، وألعاب، وترجمة عربية متاحة للفيديوهات.",
      meta: ["فيديوهات + مسلسلات", "ترجمة عربية"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الصفحة بتقول إن التعلم مجاني على المنصة، ومفيش ترخيص بيسمح بإعادة نشر المواد."
    },
    {
      id: "en-openlearn-everyday-english-2",
      title: "إنجليزي وظيفي — Everyday English 2",
      lang: "en", skill: "full", level: "A1", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/everyday-english-2/",
      desc: "الجزء التاني بعد Everyday English 1: قراءة وكتابة واستماع في مواقف الشغل والدراسة، وفيه شهادة مشاركة وشارة رقمية.",
      meta: ["48 ساعة", "شهادة مشاركة + شارة رقمية"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "en-voa-lets-learn-english-2",
      title: "Let's Learn English — Level 2",
      lang: "en", skill: "full", level: "A2", levelRaw: "كورس المستوى التاني (وصف الموقع)",
      source: "VOA Learning English — صوت أمريكا",
      url: "https://learningenglish.voanews.com/p/6765.html",
      desc: "المستوى التاني من كورس VOA: دروس فيديو وصوت ونصوص، ومعاها خطط دروس واختبارات، وبيتبع المستوى الأول.",
      meta: ["دروس فيديو + صوت", "ملكية عامة"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://learningenglish.voanews.com/p/5374.html",
      note: "نص وصوت VOA ملكية عامة؛ لو هتعيد النشر اذكر المصدر."
    },
    {
      id: "es-openlearn-getting-started-spanish-2",
      title: "Getting started with Spanish 2",
      lang: "es", skill: "full", level: "A1", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/getting-started-spanish-2",
      desc: "تكملة Getting started with Spanish 1: مهارات قراءة واستماع ومحادثة في مواقف يومية.",
      meta: ["8 ساعات", "شهادة مشاركة"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "es-fsi-spanish-basic-2",
      title: "FSI Spanish Basic Course — Volume 2",
      lang: "es", skill: "full", level: "A2", levelRaw: "Basic Course (اسم الدورة عند FSI)",
      source: "FSI عبر Live Lingua — وزارة الخارجية الأمريكية",
      url: "https://www.livelingua.com/course/fsi/spanish_basic_course_-_volume_2",
      desc: "الجزء التاني من كورس FSI الإسباني: حوارات وتمارين نطق وقواعد، مع كتب PDF وصوت.",
      meta: ["كتاب PDF + صوت", "تحميل مباشر"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "المواد من إنتاج الحكومة الأمريكية ومتاحة كملكية عامة، تقدر تحمّلها وتعيد استخدامها."
    },
    {
      id: "tr-fsi-turkish-basic-2",
      title: "FSI Turkish Basic Course — Volume 2",
      lang: "tr", skill: "full", level: "A2", levelRaw: "Basic Course (اسم الدورة عند FSI)",
      source: "FSI عبر Live Lingua — وزارة الخارجية الأمريكية",
      url: "https://www.livelingua.com/course/fsi/turkish-basic-course-(volume-2)",
      desc: "الجزء التاني من كورس FSI التركي: حوارات ودروس قواعد ونطق، بكتب وصوت.",
      meta: ["كتاب PDF + صوت", "تحميل مباشر"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "المواد من إنتاج الحكومة الأمريكية ومتاحة كملكية عامة، تقدر تحمّلها وتعيد استخدامها."
    },
    {
      id: "fr-openlearn-getting-started-french-1",
      title: "Getting started with French 1",
      lang: "fr", skill: "full", level: "A0", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/getting-started-french-1",
      desc: "مقدمة في الفرنسية من أول كلمة: قراءة واستماع ومحادثة في مواقف يومية.",
      meta: ["6 ساعات", "شهادة مشاركة"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "fr-openlearn-getting-started-french-2",
      title: "Getting started with French 2",
      lang: "fr", skill: "full", level: "A1", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/getting-started-french-2",
      desc: "تكملة الفرنسية 1: مهارات أوسع في القراءة والاستماع والكتابة.",
      meta: ["6 ساعات", "شهادة مشاركة"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "fr-mit-french-1",
      title: "French I — MIT OpenCourseWare",
      lang: "fr", skill: "full", level: "A1", levelRaw: "Level: Undergraduate",
      source: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/21g-301-french-i-fall-2004/",
      desc: "كورس French I من MIT بمواده الكاملة على OCW: المنهج والواجبات والمواد السمعية.",
      meta: ["مواد كورس كاملة", "بدون تسجيل"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://ocw.mit.edu/terms/",
      note: "مواد MIT OCW بترخيص CC BY-NC-SA؛ الاستخدام غير التجاري مع ذكر المصدر."
    },
    {
      id: "fr-fsi-french-basic-1",
      title: "FSI French Basic Course — Volume 1",
      lang: "fr", skill: "full", level: "A1", levelRaw: "Basic Course (اسم الدورة عند FSI)",
      source: "FSI عبر Live Lingua — وزارة الخارجية الأمريكية",
      url: "https://www.livelingua.com/course/fsi/french---basic-course-(volume-1)",
      desc: "كورس FSI الفرنسي الأساسي: حوارات ودروس نطق وقواعد، كتب وصوت للتحميل.",
      meta: ["كتاب PDF + صوت", "تحميل مباشر"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "المواد من إنتاج الحكومة الأمريكية ومتاحة كملكية عامة، تقدر تحمّلها وتعيد استخدامها."
    },
    {
      id: "fr-tv5monde-apprendre",
      title: "Apprendre le français — TV5MONDE",
      lang: "fr", skill: "listening", level: "A1", levelRaw: "مستويات من A1 لفوق (وصف الموقع)",
      source: "TV5MONDE",
      url: "https://apprendre.tv5monde.com/en",
      desc: "تمارين فرنسية مجانية مبنية على فيديوهات TV5MONDE، مقسمة بالمستوى من A1 لفوق.",
      meta: ["فيديو + تمارين", "بدون تسجيل"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "محتوى TV5MONDE متاح مجانًا على موقعهم، لكن مفيش ترخيص بيسمح بإعادة نشره هنا."
    },
    {
      id: "de-openlearn-getting-started-german-1",
      title: "Getting started with German 1",
      lang: "de", skill: "full", level: "A0", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/getting-started-german-1",
      desc: "مقدمة في الألمانية: قراءة واستماع ومحادثة في مواقف يومية، من أول كلمة.",
      meta: ["6 ساعات", "شهادة مشاركة"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "de-openlearn-getting-started-german-2",
      title: "Getting started with German 2",
      lang: "de", skill: "full", level: "A1", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/getting-started-german-2",
      desc: "تكملة الألمانية 1: مهارات أوسع في القراءة والاستماع والكتابة.",
      meta: ["6 ساعات", "شهادة مشاركة"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "de-mit-german-1",
      title: "German I — MIT OpenCourseWare",
      lang: "de", skill: "full", level: "A1", levelRaw: "Level: Undergraduate",
      source: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/21g-401-german-i-fall-2008/",
      desc: "كورس German I من MIT: المنهج والواجبات والمواد الكاملة على OCW.",
      meta: ["مواد كورس كاملة", "بدون تسجيل"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://ocw.mit.edu/terms/",
      note: "مواد MIT OCW بترخيص CC BY-NC-SA؛ الاستخدام غير التجاري مع ذكر المصدر."
    },
    {
      id: "de-fsi-german-basic-1",
      title: "FSI German Basic Course — Volume 1",
      lang: "de", skill: "full", level: "A1", levelRaw: "Basic Course (اسم الدورة عند FSI)",
      source: "FSI عبر Live Lingua — وزارة الخارجية الأمريكية",
      url: "https://www.livelingua.com/course/fsi/german---basic-course---volume-1",
      desc: "كورس FSI الألماني الأساسي: حوارات وقواعد ونطق، بكتب وصوت.",
      meta: ["كتاب PDF + صوت", "تحميل مباشر"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "المواد من إنتاج الحكومة الأمريكية ومتاحة كملكية عامة، تقدر تحمّلها وتعيد استخدامها."
    },
    {
      id: "de-dw-learn-german",
      title: "Learn German — Deutsche Welle",
      lang: "de", skill: "full", level: "A1", levelRaw: "مستويات من A1 لـ B2 (وصف الموقع)",
      source: "Deutsche Welle",
      url: "https://learngerman.dw.com/en/overview",
      desc: "كورسات ألمانية مجانية من Deutsche Welle بمستويات من A1 لـ B2، فيديو وتمارين وصوت.",
      meta: ["فيديو + تمارين", "بدون تسجيل"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "كورسات DW مجانية على موقعهم، لكن مفيش ترخيص بيسمح بإعادة نشرها هنا."
    },
    {
      id: "it-openlearn-getting-started-italian-1",
      title: "Getting started with Italian 1",
      lang: "it", skill: "full", level: "A0", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/getting-started-italian-1",
      desc: "مقدمة في الإيطالية: قراءة واستماع ومحادثة في مواقف يومية، من أول كلمة.",
      meta: ["6 ساعات", "شهادة مشاركة"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "it-openlearn-getting-started-italian-2",
      title: "Getting started with Italian 2",
      lang: "it", skill: "full", level: "A1", levelRaw: "Level 1: Introductory",
      source: "OpenLearn — الجامعة المفتوحة (UK)",
      url: "https://www.open.edu/openlearn/languages/getting-started-italian-2",
      desc: "تكملة الإيطالية 1: مهارات أوسع في القراءة والاستماع والكتابة.",
      meta: ["6 ساعات", "شهادة مشاركة"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://about.open.ac.uk/strategy-and-policies/policies-and-statements/copyright-openlearn",
      note: "الترخيص للاستخدام غير التجاري مع ذكر المصدر، وبعض الصور والمواد من طرف ثالث مستثناة من الترخيص."
    },
    {
      id: "it-mit-speak-italian",
      title: "Speak Italian With Your Mouth Full — MIT",
      lang: "it", skill: "speaking", level: "A1", levelRaw: "Level: Undergraduate",
      source: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/es-s41-speak-italian-with-your-mouth-full-spring-2012/",
      desc: "كورس محادثة إيطالي من MIT (ES.S41): دروس ومواد صوتية وفيديو للكورس كامل.",
      meta: ["مواد كورس كاملة", "بدون تسجيل"],
      access: "open",
      licence: "CC BY-NC-SA 4.0",
      licenceUrl: "https://ocw.mit.edu/terms/",
      note: "مواد MIT OCW بترخيص CC BY-NC-SA؛ الاستخدام غير التجاري مع ذكر المصدر."
    },
    {
      id: "it-fsi-italian-fast-1",
      title: "FSI Italian FAST Course — Volume 1",
      lang: "it", skill: "full", level: "A1", levelRaw: "FAST Course (اسم الدورة عند FSI)",
      source: "FSI عبر Live Lingua — وزارة الخارجية الأمريكية",
      url: "https://www.livelingua.com/course/fsi/italian_fast_course_-_volume_1",
      desc: "كورس FSI الإيطالي المكثف (FAST) الجزء الأول: مواد استماع ونطق للمبتدئين.",
      meta: ["كتاب PDF + صوت", "تحميل مباشر"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "المواد من إنتاج الحكومة الأمريكية ومتاحة كملكية عامة، تقدر تحمّلها وتعيد استخدامها."
    },
    {
      id: "it-fsi-italian-fast-2",
      title: "FSI Italian FAST Course — Volume 2",
      lang: "it", skill: "full", level: "A2", levelRaw: "FAST Course (اسم الدورة عند FSI)",
      source: "FSI عبر Live Lingua — وزارة الخارجية الأمريكية",
      url: "https://www.livelingua.com/course/fsi/italian_fast_course_-_volume_2",
      desc: "الجزء التاني من كورس FSI الإيطالي المكثف: حوارات وتمارين أطول.",
      meta: ["كتاب PDF + صوت", "تحميل مباشر"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "المواد من إنتاج الحكومة الأمريكية ومتاحة كملكية عامة، تقدر تحمّلها وتعيد استخدامها."
    },
    {
      id: "ar-fsi-saudi-arabic",
      title: "FSI Saudi Arabian Arabic (Hijazi)",
      lang: "ar", skill: "full", level: "A1", levelRaw: "Basic Course (اسم الدورة عند FSI)",
      source: "FSI عبر Live Lingua — وزارة الخارجية الأمريكية",
      url: "https://www.livelingua.com/course/fsi/saudi-arabian-arabic-course-(hijazi-dialect)",
      desc: "كورس FSI للعربية السعودية (لهجة الحجاز): كتب وصوت ودروس محادثة للمبتدئين.",
      meta: ["كتاب PDF + صوت", "تحميل مباشر"],
      access: "open",
      licence: "ملكية عامة (Public Domain)",
      licenceUrl: "https://www.livelingua.com/public/fsi",
      note: "المواد من إنتاج الحكومة الأمريكية ومتاحة كملكية عامة، تقدر تحمّلها وتعيد استخدامها."
    },
    {
      id: "ar-arabic-without-walls",
      title: "Arabic Without Walls — UC Davis",
      lang: "ar", skill: "full", level: "A1", levelRaw: "مستوى الجامعة (وصف الموقع)",
      source: "جامعة كاليفورنيا ديفيس",
      url: "https://arabicwithoutwalls.ucdavis.edu/",
      desc: "مشروع جامعة كاليفورنيا ديفيس لتعليم العربية: منهج كامل ومحتوى الكورس والدروس أونلاين.",
      meta: ["منهج + محتوى كورس", "بدون تسجيل"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "المحتوى مجاني على موقع الجامعة، لكن مفيش ترخيص منشور بيسمح بإعادة نشره هنا."
    },
    {
      id: "ar-aljazeera-learning",
      title: "تعلّم العربية — الجزيرة",
      lang: "ar", skill: "full", level: "A1", levelRaw: "مستويات A1 / A2 / B1 / C1 (وصف الموقع)",
      source: "شبكة الجزيرة الإعلامية",
      url: "https://learning.aljazeera.net/en/courses",
      desc: "كورسات عربية مجانية من شبكة الجزيرة، مقسمة بالمستوى من A1 لـ C1، لغير الناطقين بالعربية.",
      meta: ["فيديو + تمارين", "بدون تسجيل"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الكورسات مجانية على موقع الجزيرة، لكن مفيش ترخيص بيسمح بإعادة نشرها هنا."
    },
    {
      id: "en-bbc-6-minute-english",
      title: "6 Minute English — BBC",
      lang: "en", skill: "listening", level: "A2", levelRaw: "مستوى متوسط (وصف السلسلة)",
      source: "BBC Learning English",
      url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      desc: "حلقة ست دقايق عن موضوع واحد بسرعة طبيعية، ومعاها النص والكلمات الجديدة.",
      meta: ["حلقة أسبوعية"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "النص والصوت على موقع BBC مجانًا، ومفيش ترخيص بيسمح بإعادة نشره هنا."
    },
    {
      id: "en-breaking-news-english",
      title: "Breaking News English",
      lang: "en", skill: "reading", level: "A2", levelRaw: "دروس بمستويات متعددة (وصف الموقع)",
      source: "Breaking News English",
      url: "https://breakingnewsenglish.com/",
      desc: "دروس قراءة من أخبار مبسطة، كل درس بنسخ لمستويات مختلفة وتمارين معاه.",
      meta: ["قراءة + تمارين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الموقع مجاني، ومفيش ترخيص منشور بيسمح بإعادة نشر الدروس."
    },
    {
      id: "en-perfect-english-grammar",
      title: "Perfect English Grammar",
      lang: "en", skill: "grammar", level: "A1", levelRaw: "من المبتدئ للمتقدم (وصف الموقع)",
      source: "Perfect English Grammar",
      url: "https://www.perfect-english-grammar.com/",
      desc: "شرح قواعد الإنجليزي مرتب بالمستوى، مع تمارين تفاعلية مجانية.",
      meta: ["شرح + تمارين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الشرح والتمارين مجانية على الموقع، ومفيش ترخيص لإعادة النشر."
    },
    {
      id: "en-bbc-the-english-we-speak",
      title: "The English We Speak — BBC",
      lang: "en", skill: "speaking", level: "B1", levelRaw: "تعبيرات دارجة (وصف السلسلة)",
      source: "BBC Learning English",
      url: "https://www.bbc.co.uk/learningenglish/english/features/the-english-we-speak",
      desc: "سلسلة قصيرة، كل حلقة عن تعبير إنجليزي دارج بصوت ونص، عشان تنطقه وتستخدمه.",
      meta: ["حلقات قصيرة + نص"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الصوت والنص على موقع BBC مجانًا، ومفيش ترخيص لإعادة النشر."
    },
    {
      id: "en-cambridge-free-resources",
      title: "Cambridge English — موارد مجانية",
      lang: "en", skill: "exams", level: "", levelRaw: "من A1 لـ C2 (وصف الموقع)",
      source: "Cambridge English",
      url: "https://www.cambridgeenglish.org/learning-english/free-resources/",
      desc: "أوراق تدريب وتمارين أونلاين مجانية من Cambridge لامتحانات زي A2 Key وB1 Preliminary.",
      meta: ["أوراق تدريب + تمارين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "المواد مجانية على موقع Cambridge، ومفيش ترخيص بيسمح بإعادة نشرها هنا."
    },
    {
      id: "es-grammar-in-context",
      title: "Spanish Grammar in Context",
      lang: "es", skill: "grammar", level: "A2", levelRaw: "مرجع قواعد (وصف الموقع)",
      source: "COERLL — جامعة تكساس",
      url: "https://grammar.spanishintexas.org/",
      desc: "مرجع قواعد إسباني بشرح وأمثلة فيديو من كلام ناس حقيقيين.",
      meta: ["شرح + فيديو"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الصفحة مفيهاش نص ترخيص واضح، فبنوصّل لها باللينك بس لحد ما نتأكد."
    },
    {
      id: "es-notes-in-spanish",
      title: "Notes in Spanish",
      lang: "es", skill: "listening", level: "A2", levelRaw: "مستويات من المبتدئ للمتقدم (وصف الموقع)",
      source: "Notes in Spanish",
      url: "https://www.notesinspanish.com/",
      desc: "بودكاست إسباني مجاني بمحادثات طبيعية، مقسم بالمستوى، ومعاه نسخ مكتوبة.",
      meta: ["بودكاست + نص"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الحلقات المجانية متاحة على موقعهم، ومفيش ترخيص لإعادة نشرها."
    },
    {
      id: "es-dele",
      title: "DELE — معهد ثيربانتس",
      lang: "es", skill: "exams", level: "", levelRaw: "من A1 لـ C2 (امتحانات رسمية)",
      source: "Instituto Cervantes",
      url: "https://examenes.cervantes.es/en/dele",
      desc: "معلومات امتحانات DELE الرسمية: المواعيد، المستويات، ونماذج الامتحانات.",
      meta: ["امتحان رسمي + نماذج"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الموقع الرسمي للامتحان، ومفيش ترخيص لإعادة نشر موادهم."
    },
    {
      id: "fr-tex-grammar",
      title: "Tex's French Grammar",
      lang: "fr", skill: "grammar", level: "A1", levelRaw: "مرجع قواعد (وصف الموقع)",
      source: "COERLL — جامعة تكساس",
      url: "https://www.laits.utexas.edu/tex/",
      desc: "قواعد فرنسية بشرح مبسط وأمثلة وتمارين، من مشروع COERLL بجامعة تكساس.",
      meta: ["شرح + تمارين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الصفحة مفيهاش نص ترخيص واضح، فبنوصّل لها باللينك بس."
    },
    {
      id: "fr-rfi-facile",
      title: "Le français facile avec RFI",
      lang: "fr", skill: "listening", level: "A1", levelRaw: "أخبار مبسطة (وصف الموقع)",
      source: "RFI — الإذاعة الفرنسية العالمية",
      url: "https://francaisfacile.rfi.fr/en/",
      desc: "أخبار العالم بالفرنسية المبسطة من RFI، بصوت بطيء ونص وتمارين فهم.",
      meta: ["صوت + نص + تمارين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "المحتوى مجاني على موقع RFI، ومفيش ترخيص لإعادة نشره."
    },
    {
      id: "fr-1jour1actu",
      title: "1jour1actu",
      lang: "fr", skill: "reading", level: "A2", levelRaw: "أخبار للمبتدئين (وصف الموقع)",
      source: "Milan Presse",
      url: "https://www.1jour1actu.com/",
      desc: "موقع أخبار فرنسي بلغة بسيطة: مقال قصير كل يوم مع رسوم توضيحية.",
      meta: ["مقال يومي"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "المقالات مجانية على الموقع، ومفيش ترخيص لإعادة نشرها."
    },
    {
      id: "fr-bonjour-de-france",
      title: "Bonjour de France",
      lang: "fr", skill: "grammar", level: "A1", levelRaw: "دروس وتمارين بالمستوى (وصف الموقع)",
      source: "Bonjour de France",
      url: "https://www.bonjourdefrance.com/",
      desc: "دروس وتمارين فرنسية مجانية مقسمة بالمستوى، من A1 لفوق.",
      meta: ["دروس + تمارين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "المحتوى مجاني، ومفيش ترخيص منشور بيسمح بإعادة نشره."
    },
    {
      id: "de-grimm-grammar",
      title: "Grimm Grammar",
      lang: "de", skill: "grammar", level: "A1", levelRaw: "مرجع قواعد (وصف الموقع)",
      source: "COERLL — جامعة تكساس",
      url: "https://coerll.utexas.edu/gg/",
      desc: "قواعد ألمانية بشرح وأمثلة وتمارين تفاعلية، من مشروع COERLL.",
      meta: ["شرح + تمارين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الصفحة مفيهاش نص ترخيص واضح، فبنوصّل لها باللينك بس."
    },
    {
      id: "de-goethe-exams",
      title: "Goethe-Zertifikat — امتحانات",
      lang: "de", skill: "exams", level: "", levelRaw: "من A1 لـ C2 (امتحانات رسمية)",
      source: "Goethe-Institut",
      url: "https://www.goethe.de/en/spr/prf.html",
      desc: "امتحانات Goethe الرسمية من A1 لـ C2، مع نماذج تدريب ومعلومات التسجيل.",
      meta: ["امتحان رسمي + نماذج"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الموقع الرسمي للامتحان، ومفيش ترخيص لإعادة نشر موادهم."
    },
    {
      id: "it-cils",
      title: "CILS — امتحانات إيطالية",
      lang: "it", skill: "exams", level: "", levelRaw: "من A1 لـ C2 (امتحانات رسمية)",
      source: "جامعة سيينا للأجانب",
      url: "https://cils.unistrasi.it/",
      desc: "امتحانات CILS الإيطالية الرسمية: المستويات والمواعيد والنماذج.",
      meta: ["امتحان رسمي"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الموقع الرسمي للامتحان، ومفيش ترخيص لإعادة نشر موادهم."
    },
    {
      id: "es-reading-in-spanish",
      title: "Reading in Spanish",
      lang: "es", skill: "reading", level: "A2", levelRaw: "نصوص بالمستوى (وصف الموقع)",
      source: "Reading in Spanish",
      url: "https://readinginspanish.com/read/a2/",
      desc: "نصوص قراءة إسبانية قصيرة مرتبة بالمستوى، ومعاها أسئلة فهم.",
      meta: ["نصوص + أسئلة"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "النصوص مجانية على الموقع، ومفيش ترخيص بيسمح بإعادة نشرها هنا."
    },
    {
      id: "es-kwiziq-reading",
      title: "Kwiziq — Spanish Reading Practice",
      lang: "es", skill: "reading", level: "A1", levelRaw: "من المبتدئ لفوق (وصف الموقع)",
      source: "Kwiziq Spanish",
      url: "https://spanish.kwiziq.com/learn/reading",
      desc: "نصوص قراءة تفاعلية مجانية بأسئلة فهم، مقسمة بالمستوى.",
      meta: ["نصوص تفاعلية"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "قسم القراءة مجاني، ومفيش ترخيص لإعادة نشر النصوص."
    },
    {
      id: "fr-delf-samples",
      title: "نماذج امتحانات DELF/DALF",
      lang: "fr", skill: "exams", level: "", levelRaw: "من A1 لـ C2 (امتحانات رسمية)",
      source: "السفارة الفرنسية في كندا (CIEP)",
      url: "https://delf-dalf.ambafrance-ca.org/sample-subjects",
      desc: "نماذج امتحانات DELF وDALF الرسمية لكل المستويات، منشورة على موقع السفارة الفرنسية.",
      meta: ["نماذج رسمية"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الموقع الرسمي، ومفيش ترخيص لإعادة نشر النماذج."
    },
    {
      id: "es-forvo",
      title: "Forvo — قاموس النطق الإسباني",
      lang: "es", skill: "speaking", level: "A1", levelRaw: "كل المستويات (وصف الموقع)",
      source: "Forvo",
      url: "https://forvo.com/languages/es/",
      desc: "اسمع أي كلمة إسبانية بنطق متحدثين أصليين من بلاد مختلفة، وقارن النطق.",
      meta: ["نطق مسجّل"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "التسجيلات من مستخدمين، ومفيش ترخيص بيسمح بإعادة نشرها."
    },
    {
      id: "fr-forvo",
      title: "Forvo — قاموس النطق الفرنسي",
      lang: "fr", skill: "speaking", level: "A1", levelRaw: "كل المستويات (وصف الموقع)",
      source: "Forvo",
      url: "https://forvo.com/languages/fr/",
      desc: "اسمع أي كلمة فرنسية بنطق متحدثين أصليين، وقارن بين لهجات مختلفة.",
      meta: ["نطق مسجّل"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "التسجيلات من مستخدمين، ومفيش ترخيص لإعادة نشرها."
    },
    {
      id: "es-proficiency-exercises",
      title: "Spanish Proficiency Exercises",
      lang: "es", skill: "speaking", level: "A2", levelRaw: "مستويات من المبتدئ للمتقدم (وصف الموقع)",
      source: "جامعة تكساس — LAITS",
      url: "https://www.laits.utexas.edu/spe/",
      desc: "مقابلات فيديو قصيرة مع متحدثين أصليين، ومعاها تمارين فهم ومفردات ونطق.",
      meta: ["فيديو + تمارين"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الصفحة مفيهاش نص ترخيص واضح، فبنوصّل لها باللينك بس."
    },
    {
      id: "yt-voa-level1",
      title: "VOA Learning English — Level 1",
      lang: "en",
      skill: "full",
      level: "A1",
      levelRaw: "Level 1 (وصف القناة)",
      source: "VOA Learning English",
      url: "https://www.youtube.com/playlist?list=PLDVFLkhb3siL0jBXp2Ao5tkTTq1B5HBqg",
      desc: "دروس إنجليزي مبسطة بصوت بطيء وواضح من صوت أمريكا، مناسبة للبداية.",
      meta: ["قائمة تشغيل يوتيوب", "دروس صوتية + نص"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الفيديوهات على يوتيوب، واللينك بيوصّل للقائمة الرسمية عند صاحبها.",
      yt: "PLDVFLkhb3siL0jBXp2Ao5tkTTq1B5HBqg",
      freeType: "full"
    },
    {
      id: "yt-bbc-words",
      title: "BBC Learning English — 10 Easy English Words",
      lang: "en",
      skill: "vocab",
      level: "A1",
      levelRaw: "مبتدئ (وصف القائمة)",
      source: "BBC Learning English",
      url: "https://www.youtube.com/playlist?list=PLcetZ6gSk96_v8DuzMpodqeUzAj2JkbHE",
      desc: "كل حلقة ١٠ كلمات إنجليزي شائعة بمعناها ونطقها، من بي بي سي.",
      meta: ["قائمة تشغيل يوتيوب", "حلقات قصيرة"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الفيديوهات على يوتيوب، واللينك بيوصّل للقائمة الرسمية عند صاحبها.",
      yt: "PLcetZ6gSk96_v8DuzMpodqeUzAj2JkbHE",
      freeType: "full"
    },
    {
      id: "yt-nicos-weg",
      title: "Nicos Weg — Deutsch lernen (A1, A2, B1)",
      lang: "de",
      skill: "full",
      level: "A1",
      levelRaw: "A1 إلى B1 (اسم القائمة)",
      source: "DW Learn German",
      url: "https://www.youtube.com/playlist?list=PLs7zUO7VPyJ5DV1iBRgSw2uDl832n0bLg",
      desc: "كورس ألماني بالقصة والفيديو من DW، بيغطي A1 وA2 وB1 بالتدريج.",
      meta: ["قائمة تشغيل يوتيوب", "فيديو + تمارين على موقع DW"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الفيديوهات على يوتيوب، واللينك بيوصّل للقائمة الرسمية عند صاحبها.",
      yt: "PLs7zUO7VPyJ5DV1iBRgSw2uDl832n0bLg",
      freeType: "full"
    },
    {
      id: "yt-lt-spanish",
      title: "Language Transfer — Complete Spanish",
      lang: "es",
      skill: "full",
      level: "A1",
      levelRaw: "من الصفر (وصف الكورس)",
      source: "Language Transfer",
      url: "https://www.youtube.com/playlist?list=PLeA5t3dWTWvvwf5fw0Nl7mVk0OUjP1Ln2",
      desc: "كورس إسباني صوتي بيبني القواعد بالمنطق من غير حفظ، حلقة ورا حلقة.",
      meta: ["قائمة تشغيل يوتيوب", "دروس صوتية"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الفيديوهات على يوتيوب، واللينك بيوصّل للقائمة الرسمية عند صاحبها.",
      yt: "PLeA5t3dWTWvvwf5fw0Nl7mVk0OUjP1Ln2",
      freeType: "full"
    },
    {
      id: "yt-easy-spanish",
      title: "Easy Spanish — Learn Spanish from the Streets",
      lang: "es",
      skill: "speaking",
      level: "A2",
      levelRaw: "مقابلات في الشارع (وصف القناة)",
      source: "Easy Languages",
      url: "https://www.youtube.com/playlist?list=PLA5UIoabheFMo9oB_AF7JftV34ecOalvM",
      desc: "مقابلات قصيرة مع ناس في الشارع بترجمة، بتسمع الإسباني زي ما بيتكلم فعلاً.",
      meta: ["قائمة تشغيل يوتيوب", "فيديو بترجمة"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الفيديوهات على يوتيوب، واللينك بيوصّل للقائمة الرسمية عند صاحبها.",
      yt: "PLA5UIoabheFMo9oB_AF7JftV34ecOalvM",
      freeType: "full"
    },
    {
      id: "yt-easy-french",
      title: "Easy French — Learn French from the Streets",
      lang: "fr",
      skill: "listening",
      level: "A2",
      levelRaw: "مقابلات في الشارع (وصف القناة)",
      source: "Easy Languages",
      url: "https://www.youtube.com/playlist?list=PLA5UIoabheFMYWWnGFFxl8_nvVZWZSykc",
      desc: "مقابلات قصيرة مع ناس في الشارع الفرنسي بترجمة، بتسمع اللغة زي ما بتتقال.",
      meta: ["قائمة تشغيل يوتيوب", "فيديو بترجمة"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الفيديوهات على يوتيوب، واللينك بيوصّل للقائمة الرسمية عند صاحبها.",
      yt: "PLA5UIoabheFMYWWnGFFxl8_nvVZWZSykc",
      freeType: "full"
    },
    {
      id: "yt-french-a1",
      title: "French For Beginners (A1)",
      lang: "fr",
      skill: "full",
      level: "A1",
      levelRaw: "A1 (اسم القائمة)",
      source: "يوتيوب — قائمة للمبتدئين",
      url: "https://www.youtube.com/playlist?list=PLnazreCxpqRlvlt5Pf4qn4bUoua5nU2Im",
      desc: "سلسلة دروس فرنسي للمبتدئين من الأول، مرتبة حلقة ورا حلقة.",
      meta: ["قائمة تشغيل يوتيوب", "دروس فيديو"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الفيديوهات على يوتيوب، واللينك بيوصّل للقائمة الرسمية عند صاحبها.",
      yt: "PLnazreCxpqRlvlt5Pf4qn4bUoua5nU2Im",
      freeType: "full"
    },
    {
      id: "yt-it-100",
      title: "Videos 100% in Italian (with Subtitles)",
      lang: "it",
      skill: "listening",
      level: "A2",
      levelRaw: "مستوى متوسط (وصف القائمة)",
      source: "Italy Made Easy",
      url: "https://www.youtube.com/playlist?list=PLUcDBadaP5IUr-DvPU_93iYLXZq4wDE8N",
      desc: "فيديوهات إيطالي بالكامل بترجمة، للتدريب على السمع من متحدث أصلي.",
      meta: ["قائمة تشغيل يوتيوب", "فيديو بترجمة"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الفيديوهات على يوتيوب، واللينك بيوصّل للقائمة الرسمية عند صاحبها.",
      yt: "PLUcDBadaP5IUr-DvPU_93iYLXZq4wDE8N",
      freeType: "full"
    },
    {
      id: "alison-french-beginners",
      title: "French for Beginners",
      lang: "fr",
      skill: "full",
      level: "A1",
      levelRaw: "مبتدئ (وصف الكورس)",
      source: "Alison",
      url: "https://alison.com/course/french-for-beginners",
      desc: "كورس فرنسي للمبتدئين على Alison، خطوة بخطوة من الأساسيات.",
      meta: ["كورس على منصة", "شهادة اختيارية بفلوس"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "التعلم مجاني بالكامل، والشهادة بس هي اللي بفلوس.",
      freeType: "audit"
    },
    {
      id: "udemy-3min-spanish",
      title: "3 Minute Spanish — Free taster course",
      lang: "es",
      skill: "full",
      level: "A1",
      levelRaw: "مبتدئ (وصف الكورس)",
      source: "Udemy",
      url: "https://www.udemy.com/course/3-minute-spanish-course-1/",
      desc: "دروس إسباني قصيرة كل واحدة ٣ دقايق، كورس مجاني بالكامل على Udemy.",
      meta: ["كورس على منصة", "دروس قصيرة"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الكورس نفسه مجاني بالكامل من غير دفع.",
      freeType: "full"
    },
    {
      id: "coursera-basic-spanish-1",
      title: "Basic Spanish 1: Getting started",
      lang: "es",
      skill: "full",
      level: "A1",
      levelRaw: "مبتدئ (وصف الكورس)",
      source: "Coursera",
      url: "https://www.coursera.org/learn/basic-spanish-1-getting-started",
      desc: "كورس إسباني تمهيدي من جامعة بوليتكنيك فالنسيا على Coursera.",
      meta: ["كورس على منصة", "شهادة بفلوس"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "بتقدر تحضر الكورس مجانًا (audit)، والشهادة بفلوس.",
      freeType: "audit"
    },
    {
      id: "khan-grammar",
      title: "Grammar — Khan Academy",
      lang: "en",
      skill: "grammar",
      level: "A2",
      levelRaw: "مستويات متدرجة (وصف الكورس)",
      source: "Khan Academy",
      url: "https://www.khanacademy.org/humanities/grammar",
      desc: "شرح قواعد الإنجليزي بالتدريج مع تمارين وتصحيح، من Khan Academy.",
      meta: ["كورس على منصة", "تمارين تفاعلية"],
      access: "link",
      licence: "بدون ترخيص يسمح بإعادة النشر",
      licenceUrl: "",
      note: "الموقع غير ربحي وكل محتواه مجاني بالكامل.",
      freeType: "full"
    }
  ],

  suggest: {
    title: "تعرف كورس مجاني ناقص؟",
    lede: "ابعتلنا الكورس، وإحنا نراجع صفحته وترخيصه قبل ما نضيفه.",
    privacy: "اللي بتكتبه في الفورم بيتبعت لصاحب مسار عن طريق خدمة Web3Forms، وبيستخدم بس لمراجعة الكورس. الموقع مفيش فيه كوكيز ولا تتبّع ولا بيسجّل زيارات.",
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
        { label: "اقترح كورس", href: "#suggest" }
      ]
    },
    colContact: { title: "تواصل" },
    legal: ["مسار © 2026"]
  }
};
