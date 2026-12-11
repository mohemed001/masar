/* مسار — بيرسم الدليل من data.js، وبيقرأ الكورسات من Google Sheet لو الرابط متظبط */
(function () {
  "use strict";
  const D = window.MASAR;
  if (!D) return;

  // قسم «اقترح كورس» بيظهر بس لما يكون فيه رقم واتساب متظبط في data.js (contact.whatsapp)
  const FORM_ENDPOINT = String((D.contact && D.contact.formEndpoint) || "").trim();
  const FORM_KEY = String((D.contact && D.contact.formKey) || "").trim();
  const SUGGEST_ON = Boolean(FORM_ENDPOINT || String((D.contact && D.contact.whatsapp) || "").replace(/[^\d]/g, ""));

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isPh = (v) => v && typeof v === "object" && v.ph;
  const val = (v) => (isPh(v) ? `<span class="ph">${esc(v.v)}</span>` : esc(v));
  const empty = (v, label) => (v && String(v).trim() ? esc(v) : `<span class="ph ph--empty">${esc(label)}</span>`);

  const LANGS = [
    { id: "en", glyph: "EN", name: "الإنجليزية" },
    { id: "es", glyph: "ES", name: "الإسبانية" },
    { id: "tr", glyph: "TR", name: "التركية" },
    { id: "fr", glyph: "FR", name: "الفرنسية" },
    { id: "de", glyph: "DE", name: "الألمانية" },
    { id: "it", glyph: "IT", name: "الإيطالية" },
    { id: "ar", glyph: "AR", name: "العربية" }
  ];
  const langName = (id) => (LANGS.find((l) => l.id === id) || {}).name || "";

  // مستويات CEFR بالترتيب، وأي حاجة مش محددة بتروح آخر القايمة
  const LEVELS = ["A0", "A1", "A2", "B1", "B2", "C1"];
  const SKILLS = (D.skills || { full: "كورس كامل" });
  const skillOf = (c) => (c.skill && SKILLS[c.skill] ? c.skill : "full");
  const skillLabel = (id) => SKILLS[id] || "كورس كامل";
  const levelLabel = (v) => (v ? v : "مش محدد");
  // A level is approximate when the source does not state a CEFR level itself and we mapped its own scheme.
  const CEFR_RANGE = /(A0|A1|A2|B1|B2|C1|C2)\s*(?:[\u2013\u2014-]|\u0625\u0644\u0649|to)\s*(A0|A1|A2|B1|B2|C1|C2)/i;
  const levelStated = (c) => {
    const raw = c.levelRaw || "";
    // A span like "A0–C1" describes the site, not this card's level, so it does not count as a stated level.
    if (CEFR_RANGE.test(raw)) return false;
    return new RegExp("\\b" + (c.level || "") + "\\b", "i").test(raw) || /(A0|A1|A2|B1|B2|C1)/i.test(raw);
  };
  const levelShown = (c) => (c.level ? (levelStated(c) ? c.level : "≈ " + c.level) : "مش محدد");
  const levelRank = (v) => { const i = LEVELS.indexOf(v); return i === -1 ? LEVELS.length : i; };
  const langRank = (l) => { const i = LANGS.findIndex((x) => x.id === l); return i === -1 ? LANGS.length : i; };
  const FREE = {
    full: "مجاني بالكامل",
    audit: "مجاني للمشاهدة والشهادة بفلوس",
    limited: "مجاني لفترة محدودة"
  };

  const ACCESS = {
    open: { label: "ينفع نعيد نشره", short: "مفتوح", cls: "badge--open" },
    link: { label: "لينك للمصدر بس", short: "لينك", cls: "badge--link" }
  };

  /* ---------- CSV (للكورسات اللي جاية من Google Sheet) ---------- */
  function parseCSV(text) {
    const rows = [];
    let row = [], field = "", inQ = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQ) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; } else inQ = false;
        } else field += ch;
      } else if (ch === '"') inQ = true;
      else if (ch === ",") { row.push(field); field = ""; }
      else if (ch === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
      else if (ch === "\r") { /* skip */ }
      else field += ch;
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    return rows.filter((r) => r.some((c) => c.trim() !== ""));
  }

  // أسماء الأعمدة: عربي أو إنجليزي، والاتنين مقبولين
  const COLS = {
    id: ["id", "المعرف"],
    title: ["title", "العنوان", "اسم الكورس"],
    lang: ["lang", "اللغة"],
    level: ["level", "المستوى"],
    levelRaw: ["levelRaw", "وصف المستوى", "المستوى على الموقع"],
    source: ["source", "المصدر"],
    url: ["url", "الرابط"],
    desc: ["desc", "الوصف", "وصف الكورس"],
    meta: ["meta", "تفاصيل", "التفاصيل"],
    access: ["access", "نوع الترخيص", "الترخيص"],
    licence: ["licence", "license", "اسم الترخيص"],
    licenceUrl: ["licenceUrl", "licenseUrl", "رابط الترخيص"],
    note: ["note", "ملاحظة", "ملاحظات"]
  };
  const LANG_ALIASES = {
    "الإنجليزية": "en", "انجليزي": "en", "إنجليزي": "en", "english": "en", en: "en",
    "الإسبانية": "es", "الاسبانية": "es", "إسباني": "es", "spanish": "es", es: "es",
    "التركية": "tr", "تركي": "tr", "turkish": "tr", tr: "tr"
  };
  const ACCESS_ALIASES = {
    open: "open", "open licence": "open", "ينفع نعيد نشره": "open", "مفتوح": "open",
    link: "link", "لينك": "link", "لينك للمصدر بس": "link", "link only": "link"
  };

  function rowsToCourses(rows) {
    if (!rows.length) return [];
    const header = rows[0].map((h) => h.trim());
    const pick = (row, key) => {
      for (const name of COLS[key]) {
        const i = header.findIndex((h) => h.toLowerCase() === name.toLowerCase());
        if (i !== -1) return (row[i] || "").trim();
      }
      return "";
    };
    return rows.slice(1).map((r, n) => {
      const lang = LANG_ALIASES[pick(r, "lang").toLowerCase()] || LANG_ALIASES[pick(r, "lang")] || "";
      const access = ACCESS_ALIASES[pick(r, "access").toLowerCase()] || ACCESS_ALIASES[pick(r, "access")] || "link";
      const url = pick(r, "url");
      return {
        id: pick(r, "id") || "row-" + (n + 2),
        title: pick(r, "title"),
        lang,
        level: pick(r, "level") || "غير محدد",
        levelRaw: pick(r, "levelRaw"),
        source: pick(r, "source"),
        url,
        desc: pick(r, "desc"),
        meta: pick(r, "meta").split("|").map((s) => s.trim()).filter(Boolean),
        access,
        licence: pick(r, "licence"),
        licenceUrl: pick(r, "licenceUrl"),
        note: pick(r, "note")
      };
    }).filter((c) => c.title && c.url && LANGS.some((l) => l.id === c.lang));
  }

  const DATA_TIMEOUT = 5000;

  function withTimeout(promise, ms) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error("timeout")), ms);
      promise.then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
    });
  }

  // الترتيب: بيانات محلية للمعاينة (?local=1) ← Google Sheet ← الملف المرفق
  async function loadCourses() {
    const params = new URLSearchParams(location.search);
    if (params.get("local") === "1") {
      try {
        const saved = JSON.parse(localStorage.getItem("masar.courses.v1") || "null");
        if (saved && Array.isArray(saved) && saved.length) return { courses: saved, source: "local" };
      } catch (e) { /* ignore */ }
    }
    const sheetUrl = (D.sheet && D.sheet.csvUrl || "").trim();
    if (sheetUrl) {
      try {
        const res = await withTimeout(fetch(sheetUrl, { cache: "no-store" }), DATA_TIMEOUT);
        if (res.ok) {
          const list = rowsToCourses(parseCSV(await res.text()));
          if (list.length) return { courses: list, source: "sheet" };
        }
      } catch (e) { /* fallback */ }
    }
    return { courses: D.courses.slice(), source: "file" };
  }

  /* ---------- rendering ---------- */
  function render(courses, source) {
    const D2 = Object.assign({}, D, { courses });

    if (D.preview) {
      $("notice-text").textContent = D.notice;
      $("notice").hidden = false;
    }

    $("hero-copy").innerHTML = `
      <span class="eyebrow">${esc(D.hero.eyebrow)}</span>
      <h1 id="hero-title">${esc(D.hero.title)} <em>${esc(D.hero.titleAccent)}</em></h1>
      <p class="hero__lede">${esc(D.hero.lede)}</p>
      <div class="hero__ctas">
        <a class="btn btn--clay" href="${esc(D.hero.primary.href)}">${esc(D.hero.primary.label)}</a>
        <a class="btn btn--ghost" href="${esc(D.hero.secondary.href)}">${esc(D.hero.secondary.label)}</a>
      </div>
      <div class="hero__trust">${D.hero.points.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    `;

    const countByLang = (id) => courses.filter((c) => c.lang === id).length;
    $("hero-art").innerHTML = `
      <div class="routecard routecard--index">
        <div class="routecard__top">
          <span class="routecard__label">الدليل دلوقتي</span>
          <span class="routecard__pill">${courses.length} كورس</span>
        </div>
        <ul class="routecard__list">
          ${LANGS.map((l) => `
            <li class="routecard__item routecard__item--row">
              <span class="routecard__node">${esc(l.glyph)}</span>
              <span class="routecard__row">
                <span class="routecard__t">${esc(l.name)}</span>
                <span class="routecard__d">${countByLang(l.id)} كورس</span>
              </span>
            </li>`).join("")}
        </ul>
        <div class="routecard__foot">آخر تحقق من الروابط: ${esc(D.checkedOn)}</div>
      </div>
    `;

    const openCount = courses.filter((c) => c.access === "open").length;
    const linkCount = courses.length - openCount;
    const langCount = new Set(courses.map((c) => c.lang)).size;
    $("stats-in").innerHTML = [
      { v: String(courses.length), l: "كورس مجاني متأكد منه" },
      { v: String(langCount), l: "لغة في الدليل" },
      { v: String(openCount), l: "كورس ترخيصه يسمح بإعادة النشر" },
      { v: String(linkCount), l: "كورس بنوصّل له باللينك بس" }
    ].map((s) => `<div class="stat"><span class="stat__v" dir="ltr">${esc(s.v)}</span><span class="stat__l">${esc(s.l)}</span></div>`).join("");

    $("langs-head").innerHTML = `<h2 id="langs-title">${esc(D.langsTitle)}</h2><p>${esc(D.langsLede)}</p>`;
    $("langs-grid").innerHTML = LANGS.filter((l) => countByLang(l.id) > 0).map((l) => `
      <a class="lang" href="#courses" data-filter-lang="${esc(l.id)}">
        <span class="lang__glyph">${esc(l.glyph)}</span>
        <span class="lang__name">${esc(l.name)}</span>
        <span class="lang__meta">${countByLang(l.id)} كورس</span>
        <span class="lang__foot">شوف الكورسات</span>
      </a>
    `).join("");

    const KIND_IDS = ["grammar", "listening", "reading", "speaking", "vocab", "exams"];
    const kindCount = (k) => courses.filter((c) => (c.skill || "full") === k).length;
    $("kinds-head").innerHTML = `<h2 id="kinds-title">${esc(D.kindsTitle)}</h2><p>${esc(D.kindsLede)}</p>`;
    $("kinds-grid").innerHTML = KIND_IDS.map((k) => {
      const n = kindCount(k);
      const desc = (D.skillsDesc && D.skillsDesc[k]) || "";
      return `
      <button class="kind${n ? "" : " kind--soon"}" type="button" data-kind="${esc(k)}" ${n ? "" : "disabled"}>
        <span class="kind__t">${esc(SKILLS[k] || k)}</span>
        <span class="kind__d">${esc(desc)}</span>
        <span class="kind__n">${n ? `${n} كورس` : "قريبًا"}</span>
      </button>`;
    }).join("");

    $("courses-head").innerHTML = `<h2 id="courses-title">${esc(D.coursesTitle)}</h2><p>${esc(D.coursesLede)}</p>`;
    $("courses-hint").textContent = D.coursesHint;

    // ترتيب الكورسات: اللغة، وبعدين المستوى من A0 لفوق، وغير المحدد آخر حاجة
    courses = courses.slice().sort((x, y) => (langRank(x.lang) - langRank(y.lang)) || (levelRank(x.level || "") - levelRank(y.level || "")));

    const state = { lang: "all", skill: "all", level: "all", medium: "all" };

    const chipRow = (el, label, options, key) => {
      el.innerHTML = `<span class="filters__label">${esc(label)}</span>` + options.map((o) => `
        <button class="chip" type="button" data-key="${key}" data-value="${esc(o.id)}" aria-selected="${o.id === "all"}">${esc(o.label)}${o.count != null ? ` <span class="chip__n">${o.count}</span>` : ""}</button>
      `).join("");
    };

    const langIds = LANGS.filter((l) => countByLang(l.id) > 0);
    const levels = LEVELS.concat([""]).filter((l) => courses.some((c) => (c.level || "") === l));
    const skillIds = Object.keys(SKILLS).filter((k) => courses.some((c) => skillOf(c) === k));

    chipRow($("filters-lang"), D.filterLangLabel,
      [{ id: "all", label: "الكل", count: courses.length }].concat(
        langIds.map((l) => ({ id: l.id, label: l.name, count: countByLang(l.id) }))
      ), "lang");
    chipRow($("filters-skill"), D.filterSkillLabel,
      [{ id: "all", label: "الكل", count: courses.length }].concat(
        skillIds.map((k) => ({ id: k, label: skillLabel(k), count: courses.filter((c) => skillOf(c) === k).length }))
      ), "skill");
    chipRow($("filters-level"), D.filterLevelLabel,
      [{ id: "all", label: "الكل", count: courses.length }].concat(
        levels.map((l) => ({ id: l, label: levelLabel(l), count: courses.filter((c) => (c.level || "") === l).length }))
      ), "level");

    const MEDIUM_LABEL = { ar: "شرح بالعربي", en: "شرح بالإنجليزي", fr: "شرح بالفرنسية", es: "شرح بالإسبانية", de: "شرح بالألمانية", dub: "شرح مترجم آليًا" };
    const mediumIds = Object.keys(MEDIUM_LABEL).filter((m) => courses.some((c) => (c.medium || "") === m));
    chipRow($("filters-medium"), D.filterMediumLabel || "لغة الشرح",
      [{ id: "all", label: "الكل", count: courses.length }].concat(
        mediumIds.map((m) => ({ id: m, label: MEDIUM_LABEL[m], count: courses.filter((c) => (c.medium || "") === m).length }))
      ), "medium");

    const durOf = (c) => {
      const m = (c.meta || []).find((x) => /ساعة|ساعات|دقيقة|درس|دروس|صفحة|وحدة|فيديو|حلقة/.test(x));
      return m || "";
    };

    const card = (c) => {
      const a = ACCESS[c.access] || ACCESS.link;
      return `
      <article class="course" id="course-${esc(c.id)}" data-lang="${esc(c.lang)}" data-level="${esc(c.level || "")}" data-skill="${esc(skillOf(c))}" data-access="${esc(c.access)}" data-taught="${esc(c.taughtIn || "")}" data-medium="${esc(c.medium || "")}" data-practice="${c.practice ? "true" : ""}" data-search="${esc([c.title, c.source, c.desc, levelLabel(c.level), skillLabel(skillOf(c)), (c.meta || []).join(" ")].join(" ").toLowerCase())}">
        <div class="course__top">
          <span class="lvl" title="${levelStated(c) ? "" : "مستوى تقديري: المصدر مش بيحدد CEFR"}">${esc(levelShown(c))}</span>
          <span class="badge ${c.yt ? "badge--play" : "badge--out"}">${c.yt ? "بيتشغل هنا" : "بيفتح المصدر"}</span>
          ${(() => { const mb = { ar: ["شرح بالعربي", "badge--ar"], en: ["شرح بالإنجليزي", "badge--en"], dub: ["شرح مترجم آليًا", "badge--dub"], fr: ["شرح بالفرنسية", "badge--other"], es: ["شرح بالإسبانية", "badge--other"], de: ["شرح بالألمانية", "badge--other"] }[c.medium] || ["لغة الشرح مش متأكدين", "badge--unknown"]; return `<span class="badge ${mb[1]}">${mb[0]}</span>`; })()}
          ${c.practice ? `<span class="badge badge--practice">مكتبة تدريب — مش كورس</span>` : ""}
          <span class="badge ${a.cls}">${esc(a.label)}</span>
        </div>
        <h3 class="course__title">
          <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a>
        </h3>
        <p class="course__source">${esc(c.source)}<span class="course__skill">${esc(skillLabel(skillOf(c)))}</span></p>
        <p class="course__line">${[levelShown(c), durOf(c), a.short].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join("")}</p>
        ${c.freeType ? `<p class="course__free course__free--${esc(c.freeType)}">${esc(FREE[c.freeType] || "")}</p>` : ""}
        <p class="course__learn-t">ماذا هتتعلم</p>
        <p class="course__desc">${esc(c.desc)}</p>
        <ul class="course__specs">${(c.meta || []).map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
        <div class="course__lic">
          <span class="course__lic-t">الترخيص:</span>
          ${c.licenceUrl
            ? `<a href="${esc(c.licenceUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.licence || "رابط الترخيص")}</a>`
            : `<span>${esc(c.licence || "—")}</span>`}
        </div>
        <p class="course__note">${esc(c.note)}</p>
        ${c.yt ? `<div class="player" data-yt="${esc(c.yt)}"><button class="player__btn" type="button" data-play="${esc(c.yt)}"><span class="player__ico">▶</span> شغّل الكورس هنا</button></div>` : ""}
        <div class="course__foot">
          <span class="course__levelraw">المستوى على الموقع: ${esc(c.levelRaw || "—")}</span>
          <a class="btn btn--ghost btn--sm" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">افتح الكورس ↗</a>
        </div>
      </article>`;
    };

    // كل لغة ليها قسم لوحده، وجوّه القسم الترتيب حسب اختيار الزائر
    let sortMode = "level";
    let pageSize = 12;
    let query = "";

    const sortList = (list) => {
      const arr = list.slice();
      if (sortMode === "title") arr.sort((x, y) => String(x.title).localeCompare(String(y.title), "ar"));
      else if (sortMode === "source") arr.sort((x, y) => String(x.source).localeCompare(String(y.source), "ar"));
      else arr.sort((x, y) => levelRank(x.level || "") - levelRank(y.level || ""));
      return arr;
    };

    const paint = () => {
      $("courses-grid").innerHTML = langIds.map((l) => {
        const list = sortList(courses.filter((c) => c.lang === l.id));
        const info = (D.langInfo && D.langInfo[l.id]) || "";
        const ls = skillIds.filter((k) => list.some((c) => skillOf(c) === k));
        return `
      <section class="lang-group" id="lang-${esc(l.id)}" data-group-lang="${esc(l.id)}">
        <div class="lang-group__head">
          <span class="lang-group__glyph">${esc(l.glyph)}</span>
          <div class="lang-group__body">
            <h3 class="lang-group__t">${esc(l.name)}<span class="lang-group__n">${list.length} كورس</span></h3>
            ${info ? `<p class="lang-group__lede">${esc(info)}</p>` : ""}
            <p class="lang-group__skills">${ls.map((k) => `<span class="lang-group__skill">${esc(skillLabel(k))}</span>`).join("")}</p>
          </div>
        </div>
        <div class="grid grid--courses">${list.map(card).join("")}</div>
      </section>`;
      }).join("");
    };

    const applyFilters = () => {
      let shown = 0, total = 0;
      document.querySelectorAll("#courses-grid .lang-group").forEach((g) => {
        let vis = 0;
        g.querySelectorAll(".course").forEach((el) => {
          const ok = (state.lang === "all" || el.dataset.lang === state.lang)
            && (state.skill === "all" || el.dataset.skill === state.skill)
            && (state.level === "all" || el.dataset.level === state.level)
            && (!query || (el.dataset.search || "").indexOf(query) !== -1)
            && (state.medium === "all" || el.dataset.medium === state.medium);
          if (ok) {
            total++;
            if (shown < pageSize) { el.hidden = false; shown++; vis++; } else { el.hidden = true; }
          } else { el.hidden = true; }
        });
        g.hidden = vis === 0;
      });
      document.querySelectorAll(".filters .chip").forEach((b) => {
        b.setAttribute("aria-selected", String(state[b.dataset.key] === b.dataset.value));
      });
      $("more").hidden = total <= pageSize;
      $("courses-hint").textContent = total
        ? (total > shown ? `ببنين ${shown} من ${total} كورس. اضغط "إظهار المزيد" تشوف الباقي.` : D.coursesHint)
        : D.emptyText;
    };

    paint();

    // مشغل يوتيوب: بيتحمّل جوه الكارت لما الزائر يضغط
    const mountPlayer = (btn) => {
      const wrap = btn.closest(".player");
      const id = btn.dataset.play;
      if (!wrap || !id || wrap.querySelector("iframe")) return;
      wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(id)}&rel=0" title="مشغل الكورس" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    };
    $("courses-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-play]");
      if (btn) mountPlayer(btn);
    });

    // نتايج البحث: الضغط بينط على الكارت نفسه
    const searchList = $("search-list");
    const jumpTo = (id) => {
      const el = document.getElementById("course-" + id);
      if (!el) return;
      searchList.hidden = true;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("course--hit");
      setTimeout(() => el.classList.remove("course--hit"), 2200);
      const btn = el.querySelector("[data-play]");
      if (btn) mountPlayer(btn);
    };
    searchList.addEventListener("click", (e) => {
      const b = e.target.closest("[data-jump]");
      if (b) jumpTo(b.dataset.jump);
    });

    document.querySelectorAll(".filters").forEach((row) => {
      row.addEventListener("click", (e) => {
        const b = e.target.closest(".chip");
        if (!b) return;
        state[b.dataset.key] = b.dataset.value;
        pageSize = 12;
        applyFilters();
      });
    });
    $("search").addEventListener("input", (e) => {
      query = e.target.value.trim().toLowerCase();
      pageSize = 12;
      applyFilters();
      const q = query;
      const hits = q ? courses.filter((c) => [c.title, c.source, c.desc].join(" ").toLowerCase().indexOf(q) !== -1).slice(0, 6) : [];
      searchList.innerHTML = hits.map((c) => `<button type="button" class="suggest" data-jump="${esc(c.id)}"><span class="suggest__t">${esc(c.title)}</span><span class="suggest__s">${esc(c.source)} · ${esc(levelShown(c))}${c.yt ? " · بيتشغل هنا" : ""}</span></button>`).join("");
      searchList.hidden = hits.length === 0;
    });
    $("sort").addEventListener("change", (e) => {
      sortMode = e.target.value;
      paint();
      applyFilters();
    });
    $("more").addEventListener("click", () => {
      pageSize += 12;
      applyFilters();
    });
    $("kinds-grid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-kind]");
      if (!b || b.disabled) return;
      state.skill = b.dataset.kind;
      state.lang = "all";
      state.level = "all";
      pageSize = 12;
      applyFilters();
      document.getElementById("courses").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("langs-grid").addEventListener("click", (e) => {
      const a = e.target.closest("[data-filter-lang]");
      if (!a) return;
      state.lang = a.dataset.filterLang;
      state.skill = "all";
      state.level = "all";
      pageSize = 12;
      applyFilters();
    });

    $("how-head").innerHTML = `<h2 id="how-title">${esc(D.howTitle)}</h2><p>${esc(D.howLede)}</p>`;
    $("steps-list").innerHTML = D.steps.map((s) => `
      <li class="step"><span class="step__t">${esc(s.title)}</span><span class="step__d">${esc(s.desc)}</span></li>
    `).join("");

    $("legend-head").innerHTML = `<h2 id="legend-title">${esc(D.legend.title)}</h2><p>${esc(D.legend.lede)}</p>`;
    $("legend-grid").innerHTML = D.legend.items.map((it) => `
      <article class="legend-card legend-card--${esc(it.kind)}">
        <span class="badge ${ACCESS[it.kind].cls}">${esc(it.name)}</span>
        <p class="legend-card__d">${esc(it.desc)}</p>
        <p class="legend-card__rule">${esc(it.rule)}</p>
      </article>
    `).join("");

    $("suggest-copy").innerHTML = `
      <h2 id="suggest-title">${esc(D.suggest.title)}</h2>
      <p>${esc(D.suggest.lede)}</p>
      <ul class="enroll__list">${D.suggest.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      ${D.suggest.privacy ? `<p class="hint suggest__privacy">${esc(D.suggest.privacy)}</p>` : ""}
    `;
    $("f-lang").innerHTML = LANGS.map((l) => `<option value="${esc(l.name)}">${esc(l.name)}</option>`).join("")
      + `<option value="لغة تانية">لغة تانية</option>`;
    $("form-note").textContent = FORM_ENDPOINT ? "هنراجع كل اقتراح قبل ما ينزل على الموقع." : D.suggest.formNote;
    if (FORM_ENDPOINT) {
      const sb = $("suggest-form").querySelector('button[type="submit"]');
      if (sb) sb.textContent = "ابعت الاقتراح";
    }

    $("suggest-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      const note = $("form-note");
      const title = f.title.value.trim();
      const url = f.url.value.trim();
      if (!title || !url) {
        note.innerHTML = `<span class="ph ph--empty">اكتب اسم الكورس والرابط الأول.</span>`;
        return;
      }
      const body = ["كورس مقترح — مسار", "الكورس: " + title, "الرابط: " + url, "اللغة: " + f.lang.value];
      if (f.note.value.trim()) body.push("ملاحظة: " + f.note.value.trim());
      if (FORM_ENDPOINT) {
        note.textContent = "بنبعت الاقتراح…";
        fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: FORM_KEY,
            subject: "كورس مقترح — مسار",
            from_name: "مسار — دليل كورسات اللغات",
            course: title,
            url: url,
            lang: f.lang.value,
            note: f.note.value.trim()
          })
        }).then((r) => r.json().catch(() => ({ success: r.ok }))).then((res) => {
          if (!res || res.success !== true) throw new Error("rejected");
          note.textContent = "وصلنا اقتراحك، شكرًا. هنراجعه قبل ما ينزل على الموقع.";
          f.reset();
        }).catch(() => {
          note.innerHTML = `<span class="ph ph--empty">الإرسال ماحصلش. جرّب تاني بعد شوية.</span>`;
        });
        return;
      }

      const num = (D.contact.whatsapp || "").replace(/[^\d]/g, "");
      if (!num) {
        note.innerHTML = `<span class="ph ph--empty">رقم واتساب مسار لسه مش متظبط — ضيفه في data.js (contact.whatsapp) والزرار هيشتغل.</span>`;
        return;
      }
      window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(body.join("\n")), "_blank", "noopener");
      note.textContent = "فتحنا واتساب برسالة فيها تفاصيل الكورس — ابعتها وهنراجعها.";
    });

    if (!SUGGEST_ON) {
      const sec = $("suggest");
      if (sec) sec.style.display = "none";
      document.querySelectorAll('a[href="#suggest"]').forEach((el) => { el.style.display = "none"; });
    }

    const C = D.contact;
    const wNum = String(C.whatsapp || "").trim();
    const cMail = String(C.email || "").trim();
    const contactCol = (c) => {
      const rows = [];
      if (wNum) rows.push(`<li>واتساب: ${esc(wNum)}</li>`);
      if (cMail) rows.push(`<li>إيميل: ${esc(cMail)}</li>`);
      if (!rows.length && SUGGEST_ON) rows.push(`<li><a href="#suggest">ابعت اقتراحك من الفورم</a></li>`);
      if (!rows.length) return "";
      return `<div><h3>${esc(D.footer.colContact.title)}</h3><ul>${rows.join("")}</ul></div>`;
    };
    $("footer-in").innerHTML = `
      <div class="ftr__about">
        <a class="brand" href="#top"><span class="brand__mark" aria-hidden="true">
          <svg viewBox="0 0 40 40" width="34" height="34"><rect width="40" height="40" rx="12" fill="#0E4F46"/><path d="M11 30c0-7 4-9 9-9s9-2 9-9" fill="none" stroke="#E9DCC6" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4.5 4"/><circle cx="11" cy="30" r="3.1" fill="#C85C38"/><circle cx="20" cy="21" r="2.4" fill="#E9DCC6"/><circle cx="29" cy="12" r="3.1" fill="#D9A24A"/></svg>
        </span><span class="brand__word">${esc(D.brand.name)}</span></a>
        <p>${esc(D.footer.about)}</p>
        <p class="ftr__checked">آخر تحقق من الروابط: ${esc(D.checkedOn)}</p>
      </div>
      <div>
        <h3>${esc(D.footer.colLinks.title)}</h3>
        <ul>${D.footer.colLinks.items.filter((i) => SUGGEST_ON || i.href !== "#suggest").map((i) => `<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`).join("")}</ul>
      </div>
      ${contactCol(C)}
    `;
    document.querySelector(".ftr").insertAdjacentHTML("beforeend",
      `<div class="wrap ftr__legal">${D.footer.legal.map((l) => `<span>${val(l)}</span>`).join("")}</div>`);

    const hdr = document.querySelector(".hdr");
    const onScroll = () => hdr.classList.toggle("is-stuck", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const burger = $("burger");
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "قفل القائمة" : "فتح القائمة");
    });
    $("nav").addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        document.body.classList.remove("nav-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });

    const toggle = $("ph-toggle");
    const setPh = (show) => {
      document.body.classList.toggle("hide-ph", !show);
      if (!toggle) return;
      toggle.setAttribute("aria-pressed", String(show));
      toggle.textContent = show ? "إخفاء العناصر النائبة" : "إظهار العناصر النائبة";
    };
    if (toggle) toggle.addEventListener("click", () => setPh(document.body.classList.contains("hide-ph")));
    setPh(true);

    if (source === "local") {
      document.body.insertAdjacentHTML("afterbegin",
        `<div class="notice notice--local"><div class="wrap notice__in"><span class="notice__dot"></span>
         <p>دي معاينة محلية بالبيانات اللي في متصفحك من لوحة التحكم. الزوار مش بيشوفوها.</p></div></div>`);
    }

    applyFilters();
    document.documentElement.dataset.dataSource = source;
    window.MASAR_READY = true;
  }

  loadCourses().then((r) => render(r.courses, r.source));
})();
