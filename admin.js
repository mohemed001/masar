/* مسار — لوحة التحكم: تعديل الكورسات، حفظ محلي، وتنزيل ملف البيانات */
(function () {
  "use strict";
  const D = window.MASAR;
  if (!D) return;

  const $ = (id) => document.getElementById(id);
  const KEY = "masar.courses.v1";
  const LANGS = { en: "الإنجليزية", es: "الإسبانية", tr: "التركية" };
  const ACCESS = { open: { label: "ينفع نعيد نشره", cls: "badge--open" }, link: { label: "لينك للمصدر بس", cls: "badge--link" } };

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let courses = readStore();
  let editingId = null;

  function readStore() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (e) { /* ignore */ }
    return D.courses.map((c) => Object.assign({}, c));
  }
  function writeStore() {
    try { localStorage.setItem(KEY, JSON.stringify(courses)); } catch (e) { setStatus("مش قادر أحفظ في المتصفح. جرّب تفتح الصفحة في متصفح عادي مش وضع خاص.", true); }
  }

  let statusTimer = null;
  function setStatus(msg, isErr) {
    const el = $("status");
    el.textContent = msg;
    el.classList.toggle("is-err", !!isErr);
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { el.textContent = ""; el.classList.remove("is-err"); }, 6000);
  }

  /* ---------- source boxes ---------- */
  const sheetUrl = (D.sheet && D.sheet.csvUrl || "").trim();
  $("source-box").innerHTML = `
    <h2>مصدر الكورسات على الموقع دلوقتي</h2>
    <p>${sheetUrl
      ? `الشيت متظبط، فالموقع بيقرأ الكورسات منه. لو الشيت وقع أو الرابط اتغيّر، بيرجع لملف <code>data.js</code> تلقائيًا.`
      : `مفيش شيت متظبط، فالموقع بيقرأ من ملف <code>data.js</code> (الملف اللي بتنزّله من هنا).`}</p>
    <p class="admin__hint">عدد الكورسات في الملف الأصلي: ${D.courses.length} — وعدد الكورسات في متصفحك دلوقتي: <b id="store-count">${courses.length}</b></p>
  `;
  $("sheet-state").textContent = sheetUrl ? "متظبط ✓" : "فاضي — الموقع بيقرأ من ملف البيانات";

  /* ---------- list ---------- */
  function renderList() {
    $("count").textContent = courses.length;
    const sc = $("store-count");
    if (sc) sc.textContent = courses.length;
    $("list").innerHTML = courses.map((c, i) => {
      const a = ACCESS[c.access] || ACCESS.link;
      return `
      <li class="admin__row" data-id="${esc(c.id)}">
        <span class="admin__num">${i + 1}</span>
        <span class="admin__row-main">
          <span class="admin__row-title">${esc(c.title || "(من غير عنوان)")}</span>
          <span class="admin__row-meta">
            <span class="admin__chip">${esc(LANGS[c.lang] || c.lang || "—")}</span>
            <span class="admin__chip">${esc(c.level || "مش محدد")}</span>
            <span class="badge ${a.cls}">${esc(a.label)}</span>
            <span class="admin__src">${esc(c.source || "—")}</span>
          </span>
        </span>
        <span class="admin__row-actions">
          <button type="button" class="icon-btn" data-act="up" data-id="${esc(c.id)}" aria-label="تحريك لفوق" ${i === 0 ? "disabled" : ""}><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2.5 10 8H2z" fill="currentColor"/></svg></button>
          <button type="button" class="icon-btn" data-act="down" data-id="${esc(c.id)}" aria-label="تحريك لتحت" ${i === courses.length - 1 ? "disabled" : ""}><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5 2 4h8z" fill="currentColor"/></svg></button>
          <button type="button" class="icon-btn" data-act="edit" data-id="${esc(c.id)}">تعديل</button>
          <button type="button" class="icon-btn icon-btn--danger" data-act="del" data-id="${esc(c.id)}">حذف</button>
        </span>
      </li>`;
    }).join("");
  }

  $("list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const id = b.dataset.id;
    const i = courses.findIndex((c) => c.id === id);
    if (i === -1) return;
    if (b.dataset.act === "edit") openEditor(id);
    else if (b.dataset.act === "del") {
      if (confirm(`تحذف «${courses[i].title}»؟ الحذف بيتحفظ في متصفحك على طول.`)) {
        courses.splice(i, 1);
        writeStore();
        renderList();
        if (editingId === id) closeEditor();
        setStatus("اتحذف. لو عايز تثبّت التغيير للناس، نزّل ملف البيانات.");
      }
    } else if (b.dataset.act === "up" && i > 0) {
      [courses[i - 1], courses[i]] = [courses[i], courses[i - 1]];
      writeStore(); renderList();
      setStatus("اتغيّر الترتيب.");
    } else if (b.dataset.act === "down" && i < courses.length - 1) {
      [courses[i + 1], courses[i]] = [courses[i], courses[i + 1]];
      writeStore(); renderList();
      setStatus("اتغيّر الترتيب.");
    }
  });

  /* ---------- editor ---------- */
  const F = {
    title: $("a-title"), lang: $("a-lang"), skill: $("a-skill"), level: $("a-level"), levelRaw: $("a-levelRaw"),
    source: $("a-source"), url: $("a-url"), desc: $("a-desc"), meta: $("a-meta"),
    licence: $("a-licence"), licenceUrl: $("a-licenceUrl"), note: $("a-note")
  };

  function fill(c) {
    F.title.value = c.title || "";
    F.lang.value = c.lang || "en";
    F.skill.value = c.skill || "full";
    F.level.value = c.level || "";
    F.levelRaw.value = c.levelRaw || "";
    F.source.value = c.source || "";
    F.url.value = c.url || "";
    F.desc.value = c.desc || "";
    F.meta.value = (c.meta || []).join(" | ");
    F.licence.value = c.licence || "";
    F.licenceUrl.value = c.licenceUrl || "";
    F.note.value = c.note || "";
    document.querySelectorAll('input[name="access"]').forEach((r) => { r.checked = r.value === (c.access || "link"); });
  }

  function currentForm() {
    const access = (document.querySelector('input[name="access"]:checked') || {}).value || "link";
    return {
      id: editingId || "",
      title: F.title.value.trim(),
      lang: F.lang.value,
      skill: F.skill.value || "full",
      level: F.level.value || "",
      levelRaw: F.levelRaw.value.trim(),
      source: F.source.value.trim(),
      url: F.url.value.trim(),
      desc: F.desc.value.trim(),
      meta: F.meta.value.split("|").map((s) => s.trim()).filter(Boolean),
      access,
      licence: F.licence.value.trim(),
      licenceUrl: F.licenceUrl.value.trim(),
      note: F.note.value.trim()
    };
  }

  function renderPreview() {
    const c = currentForm();
    const a = ACCESS[c.access] || ACCESS.link;
    $("preview").innerHTML = `
      <article class="course course--preview">
        <div class="course__top">
          <span class="course__flag">${esc(LANGS[c.lang] || "")}</span>
          <span class="lvl">${esc(c.level || "مش محدد")}</span>
          <span class="badge ${a.cls}">${esc(a.label)}</span>
        </div>
        <h3 class="course__title"><a href="${esc(c.url || "#")}" target="_blank" rel="noopener noreferrer">${esc(c.title || "عنوان الكورس")}</a></h3>
        <p class="course__source">${esc(c.source || "اسم المصدر")}</p>
        <p class="course__desc">${esc(c.desc || "وصف قصير للكورس يظهر هنا.")}</p>
        <ul class="course__specs">${(c.meta.length ? c.meta : ["تفاصيل", "تفاصيل"]).map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
        <div class="course__lic"><span class="course__lic-t">الترخيص:</span> ${c.licenceUrl ? `<a href="${esc(c.licenceUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.licence || "رابط الترخيص")}</a>` : `<span>${esc(c.licence || "—")}</span>`}</div>
        <p class="course__note">${esc(c.note || "ملاحظة الترخيص تظهر هنا.")}</p>
        <div class="course__foot">
          <span class="course__levelraw">المستوى على الموقع: ${esc(c.levelRaw || "—")}</span>
          <span class="btn btn--ghost btn--sm">افتح الكورس ↗</span>
        </div>
      </article>`;
  }

  function openEditor(id) {
    editingId = id || null;
    const c = id ? courses.find((x) => x.id === id) : {};
    fill(c || {});
    $("editor-title").textContent = id ? "تعديل كورس" : "كورس جديد";
    $("form-err").textContent = "";
    $("editor").hidden = false;
    renderPreview();
    $("editor").scrollIntoView({ behavior: "smooth", block: "start" });
    F.title.focus({ preventScroll: true });
  }
  function closeEditor() {
    editingId = null;
    $("editor").hidden = true;
    $("course-form").reset();
    document.querySelector('input[name="access"][value="link"]').checked = true;
  }

  $("add-btn").addEventListener("click", () => openEditor(null));
  $("cancel-btn").addEventListener("click", closeEditor);
  $("cancel-btn-2").addEventListener("click", closeEditor);
  $("course-form").addEventListener("input", renderPreview);
  $("course-form").addEventListener("change", renderPreview);

  $("course-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const c = currentForm();
    const err = $("form-err");
    err.textContent = "";
    if (!c.title) { err.textContent = "اكتب عنوان الكورس."; return; }
    if (!/^https?:\/\/.+\..+/.test(c.url)) { err.textContent = "رابط الكورس لازم يبدأ بـ https:// ويكون رابط كامل."; return; }
    if (!c.source) { err.textContent = "اكتب اسم المصدر (صاحب الكورس)."; return; }
    if (c.access === "open" && !c.licenceUrl) {
      err.textContent = "لو الترخيص بيسمح بإعادة النشر، لازم تحط رابط الترخيص — من غيره مينفعش نقول إنه مسموح.";
      return;
    }
    if (editingId) {
      const i = courses.findIndex((x) => x.id === editingId);
      courses[i] = Object.assign({}, c, { id: editingId });
      setStatus("اتعدّل وحفظنا في المتصفح.");
    } else {
      c.id = "c-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
      courses.push(c);
      setStatus("اتضاف وحفظنا في المتصفح.");
    }
    writeStore();
    renderList();
    closeEditor();
  });

  /* ---------- reset ---------- */
  $("reset-btn").addEventListener("click", () => {
    if (!confirm("ترجّع الكورسات للنسخة الأصلية اللي في الملف؟ أي تعديل محلي هيتشال.")) return;
    localStorage.removeItem(KEY);
    courses = D.courses.map((c) => Object.assign({}, c));
    renderList();
    closeEditor();
    setStatus("رجعت للنسخة الأصلية.");
  });

  /* ---------- export ---------- */
  function jsLiteral(v, indent) {
    indent = indent || 0;
    const pad = "  ".repeat(indent), padIn = "  ".repeat(indent + 1);
    if (v === null || v === undefined) return "null";
    if (typeof v === "string") return JSON.stringify(v);
    if (typeof v === "number" || typeof v === "boolean") return String(v);
    if (Array.isArray(v)) {
      if (!v.length) return "[]";
      return "[\n" + v.map((x) => padIn + jsLiteral(x, indent + 1)).join(",\n") + "\n" + pad + "]";
    }
    if (typeof v === "object") {
      if (v.ph) return "ph(" + JSON.stringify(String(v.v)) + ")";
      const keys = Object.keys(v);
      if (!keys.length) return "{}";
      return "{\n" + keys.map((k) => padIn + (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)) + ": " + jsLiteral(v[k], indent + 1)).join(",\n") + "\n" + pad + "}";
    }
    return "null";
  }

  function buildDataFile() {
    const full = Object.assign({}, D, { courses });
    const header = [
      "/* ============================================================",
      "   مسار — دليل كورسات لغات مجانية. كل محتوى الموقع في الملف ده.",
      "   الملف ده اتنزّل من لوحة التحكم (admin.html) بتاريخ " + new Date().toLocaleString("ar-EG"),
      "",
      "   access:",
      '     "open" = الترخيص بيسمح بإعادة النشر بشرط ذكر المصدر',
      '     "link" = لينك للمصدر بس، مفيش إذن بإعادة نشر المحتوى',
      "   ============================================================ */",
      ""
    ].join("\n");
    return header + "\nconst ph = (v) => ({ ph: true, v: String(v) });\n\nwindow.MASAR = " + jsLiteral(full, 0) + ";\n";
  }

  function download(name, text, type) {
    const blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  $("export-btn").addEventListener("click", () => {
    download("data.js", buildDataFile(), "application/javascript;charset=utf-8");
    setStatus("نزل ملف data.js — حله محل data.js في الريبو وارفعه، وبعدها الزوار هيشوفوا التعديلات.");
  });

  /* ---------- CSV template ---------- */
  const CSV_COLS = ["id", "title", "lang", "skill", "level", "levelRaw", "source", "url", "desc", "meta", "access", "licence", "licenceUrl", "note"];
  const csvCell = (v) => {
    const s = Array.isArray(v) ? v.join(" | ") : String(v == null ? "" : v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  $("csv-btn").addEventListener("click", () => {
    const rows = [CSV_COLS.join(",")].concat(courses.map((c) => CSV_COLS.map((k) => csvCell(c[k])).join(",")));
    download("masar-courses.csv", "\ufeff" + rows.join("\n"), "text/csv;charset=utf-8");
    setStatus("نزل قالب CSV — استورده في Google Sheets (File → Import) وبقى عندك شيت بنفس الأعمدة.");
  });

  /* ---------- init ---------- */
  renderList();
  renderPreview();
  document.documentElement.dataset.adminReady = "1";
})();
