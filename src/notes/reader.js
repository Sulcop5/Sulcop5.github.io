import katex from "katex";
import {
  noteURL,
  sectionURL,
  esc,
  attachment,
  decodeRoute,
  byRecent,
  readTime,
  fmtDate,
  courseGroups,
} from "./shared.js";

const notes = JSON.parse(document.body.dataset.notes);
const bySlug = new Map(notes.map((n) => [n.slug, n]));
const current = bySlug.get(document.body.dataset.active);
const folders = [...new Set(notes.map((n) => n.folder))].sort();
const groups = courseGroups(folders);
let tag = "";
const $ = (s) => document.querySelector(s);
const view = $("#view");
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- safe storage ---------- */
const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem("sv:" + k);
      return v === null ? d : v;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem("sv:" + k, v);
    } catch {
      /* private mode */
    }
  },
};
/* ---------- themes ---------- */
// One reading layout. Only ink, paper and accent vary by tone.
const tones = {
  jade: ["青玉", "#fafaf3", "#005a43", "#82d5b5", "#202421"],
  ink: ["水墨", "#f8f9fa", "#344457", "#b7cadd", "#202328"],
  blue: ["靛蓝", "#f5f8fc", "#24568c", "#98c5f5", "#19232e"],
  plum: ["藤紫", "#faf8fc", "#674581", "#d1b5ee", "#26212d"],
  rose: ["樱粉", "#fff8f7", "#913f56", "#f3a8b8", "#2c2025"],
  amber: ["琥珀", "#fff9ef", "#855120", "#eac18a", "#29241d"],
};
let currentTone = store.get("tone", "jade");
let currentMode = "light";

// Keep the static icon as a fallback until the shared SVG is ready.
let logo;
function updateLogo() {
  if (!logo) return;
  const [, paper, ink, light, night] = tones[currentTone];
  const dark = currentMode === "dark";
  const accent = dark ? light : ink;
  const background = dark ? night : paper;
  const original = !dark && currentTone === "jade";
  for (const [id, attr, color] of [
    ["paper", "fill", background],
    ["bulb", "stroke", accent],
    ["sprout", "stroke", "color-mix(in srgb, " + accent + " 68%, " + background + ")"],
  ]) {
    const part = logo.querySelector("#" + id);
    part.dataset.original ??= part.getAttribute(attr);
    part.setAttribute(attr, original ? part.dataset.original : color);
  }
  const url = "data:image/svg+xml," + encodeURIComponent(logo.outerHTML);
  $('link[rel="icon"]').href = url;
}
fetch($('link[rel="icon"]').href)
  .then((response) => response.text())
  .then((source) => {
    const svg = new DOMParser().parseFromString(source, "image/svg+xml").documentElement;
    if (svg.querySelector("#paper") && svg.querySelector("#bulb") && svg.querySelector("#sprout")) {
      logo = svg;
      updateLogo();
    }
  })
  .catch(() => {
    /* The original file still works without recoloring. */
  });

const browserScheme = matchMedia("(prefers-color-scheme: dark)");
let modePreference = store.get("theme", "system");
if (!["light", "dark", "system"].includes(modePreference)) modePreference = "system";

function applyTheme(key) {
  currentMode =
    modePreference === "system" ? (browserScheme.matches ? "dark" : "light") : modePreference;
  document.documentElement.dataset.theme = currentMode;
  currentTone = Object.hasOwn(tones, key) ? key : "jade";
  const [, paper, ink, light, night] = tones[currentTone];
  document.documentElement.dataset.tone = currentTone;
  const root = document.documentElement.style;
  root.setProperty("--paper", currentMode === "dark" ? night : paper);
  root.setProperty("--tint", currentMode === "dark" ? light : ink);
  updateLogo();
}
applyTheme(currentTone);
browserScheme.addEventListener("change", () => {
  if (modePreference === "system") applyTheme(currentTone);
});
let toastT;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("on"), 1900);
}
/* Notebook navigation */

const categoryOf = (n) => groups.find(([, items]) => items.includes(n.folder || "Notes"))?.[0];
const glyph = (path) =>
  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const arrow = glyph("m9 6 6 6-6 6");
const folderGlyph = glyph("M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
const fileGlyph = glyph("M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4");
function dateHTML(n) {
  const date = String(n.updated || "").slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? `<time datetime="${date}" title="最后更新于 ${date}">${fmtDate(date).slice(2)}</time>`
    : "—";
}
let scope = "",
  leftMode = "folders",
  rightMode = "toc";
const kind = $("#kind");
for (const type of new Set(notes.map((n) => n.tags.at(-1)))) kind.add(new Option(type, type));
const covers = (n, key) => !key || categoryOf(n) === key || n.folder === key;

function folderRow(name, label, icon) {
  return `<button class="folder-item" data-scope="${esc(name)}">${icon}<span>${esc(label)}</span><small>${notes.filter((n) => covers(n, name)).length}</small></button>`;
}

function buildTree() {
  $("#folders").innerHTML =
    folderRow("", "全部笔记", glyph("M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z")) +
    groups
      .map(
        ([name, items]) => `<div class="folder-group">
      <div class="folder-heading"><button data-fold="${esc(name)}" aria-label="折叠或展开${esc(name)}" aria-expanded="${store.get("nav:" + name, "on") === "on"}">${arrow}</button>
      ${folderRow(name, name, "")}</div><div class="folder-items">${items.map((f) => folderRow(f, f, folderGlyph)).join("")}</div></div>`,
      )
      .join("");
}
$("#folders").onclick = (e) => {
  const fold = e.target.closest("[data-fold]");
  if (fold) {
    const open = fold.getAttribute("aria-expanded") !== "true";
    fold.setAttribute("aria-expanded", String(open));
    store.set("nav:" + fold.dataset.fold, open ? "on" : "off");
    return;
  }
  const row = e.target.closest("[data-scope]");
  if (!row) return;
  clearTag();
  scope = row.dataset.scope;
  if (!scope) kind.value = "";
  refreshList();
};
kind.onchange = refreshList;

function refreshList() {
  const list = notes
    .filter(
      (n) =>
        covers(n, scope) &&
        (!tag || n.tags.includes(tag)) &&
        (!kind.value || n.tags.at(-1) === kind.value),
    )
    .sort(byRecent);
  for (const row of document.querySelectorAll("[data-scope]"))
    row.setAttribute("aria-pressed", String(row.dataset.scope === scope));
  $("#folderName").textContent = scope || "全部笔记";
  $("#files").scrollTop = 0;
  $("#files").innerHTML =
    list
      .map(
        (n) => `<a class="nav-file" href="${noteURL(n)}" ${current === n ? 'aria-current="page"' : ""}>
    ${fileGlyph}<span>${esc(n.title)}</span>${dateHTML(n)}</a>`,
      )
      .join("") || '<p class="quiet">当前类型没有笔记</p>';
  if (!$("#cardGrid")) return;
  history.replaceState({ ...history.state, scope, kind: kind.value }, "");
  $("#listTitle").textContent = tag || scope || kind.value || "全部笔记";
  $("#countNote").textContent = [
    scope ? kind.value : !kind.value && !tag ? folders.length + " 门课" : "",
    list.length + " 篇",
  ]
    .filter(Boolean)
    .join(" · ");
  $("#resetScope").hidden = !tag && !scope && !kind.value;

  const visible = new Set(list.map((n) => n.slug));
  for (const group of view.querySelectorAll(".catalog-group")) {
    let count = 0;
    for (const row of group.querySelectorAll(".catalog-entry")) {
      row.hidden = !visible.has(row.dataset.slug);
      if (!row.hidden) count++;
    }
    group.hidden = !count;
    group.querySelector("summary small").textContent = count + " 篇";
    group.querySelector("summary").hidden = !!scope;
    group.open = !!scope || store.get("group:" + group.dataset.category, "on") === "on";
  }
  $("#noMatches").hidden = !!list.length;
}
function clearTag() {
  if (tag) history.replaceState(null, "", "/Notes/");
  tag = "";
}
view.addEventListener(
  "toggle",
  (e) => {
    const group = e.target.dataset.category;
    if (!scope && group && e.target.isConnected)
      store.set("group:" + group, e.target.open ? "on" : "off");
  },
  true,
);

function rightPanel(html) {
  $("#rightBody").innerHTML = html;
  $("#rightBody").scrollTop = 0;
}
function renderMath(root) {
  root.querySelectorAll("[data-tex]").forEach((el) => {
    if (el.querySelector(".katex")) return;
    try {
      // A gather used as a personal signature is not a numbered derivation.
      const tex = el.dataset.tex;
      const signature = /因\s*果\s*交\s*流\s*电\s*灯/.test(tex) && tex.includes("\\begin{gather}");
      katex.render(signature ? tex.replaceAll("{gather}", "{gather*}") : tex, el, {
        displayMode: el.dataset.display === "1",
        throwOnError: false,
      });
    } catch (e) {
      /* keep the raw source visible */
    }
  });
}

function initArticle(n) {
  const headings = JSON.parse($("#mdBody").dataset.headings);
  const md = $("#mdBody");
  renderMath(md);
  // Keep only oversized inline formulae in their own scrolling line.
  const inlineMath = [...md.querySelectorAll("span.math:not(.math-block)")];
  function fitInlineMath() {
    const width = md.clientWidth;
    if (!width) return;
    const oversized = inlineMath.map(
      (el) =>
        el.firstElementChild?.scrollWidth > width ||
        el.firstElementChild?.getBoundingClientRect().width > width,
    );
    inlineMath.forEach((el, i) => el.classList.toggle("inline-scroll", oversized[i]));
  }
  fitInlineMath();
  for (const table of md.querySelectorAll("table")) {
    const box = document.createElement("div");
    box.className = "table-scroll";
    table.before(box);
    box.append(table);
  }
  for (const box of md.querySelectorAll(".table-scroll, .math-block")) {
    box.tabIndex = 0;
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", box.matches(".math-block") ? "公式" : "表格");
  }
  for (const p of md.querySelectorAll("p")) {
    const m = p.textContent.trim().match(/^(定理|定义|引理|推论|证明|例题|解答)(?=[：:\s\d.。])/);
    if (m) p.classList.add(["证明", "解答"].includes(m[1]) ? "proof-line" : "statement");
  }
  for (const a of md.querySelectorAll("a.anchor,.footnote a,.footnote-backref")) {
    const id = a.getAttribute("href").slice(1);
    a.href = sectionURL(n, id);
    a.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) jump(target);
    };
  }
  // 未完成区域模糊处理
  if (n.unfinished) applyUnfinished($("#mdBody"), n.unfinished);
  wireCode();
  wirePdf(n);
  buildOutline(n, headings, fitInlineMath);
}
function applyUnfinished(container, headingText) {
  // Find the heading that starts the unfinished section
  const h2s = container.querySelectorAll("h2");
  for (const h2 of h2s) {
    if (h2.textContent.trim().startsWith(headingText)) {
      // Insert red badge
      const badge = document.createElement("div");
      badge.className = "unfinished-badge";
      badge.textContent = "⚠ 未完成";
      h2.insertAdjacentElement("afterend", badge);
      // Create blur wrapper
      const wrapper = document.createElement("div");
      wrapper.className = "unfinished-blur";
      // Move everything after badge into wrapper
      let next = badge.nextSibling;
      while (next) {
        const current = next;
        next = current.nextSibling;
        wrapper.appendChild(current);
      }
      badge.insertAdjacentElement("afterend", wrapper);
      return;
    }
  }
}
function jump(target) {
  if (rightOverlay.matches) setRight(false);
  history.replaceState(null, "", "#" + encodeURIComponent(target.id));
  scrollToEl(target);
}

function scrollToEl(t, smooth = true) {
  const top = view.scrollTop + t.getBoundingClientRect().top - view.getBoundingClientRect().top - 22;
  view.scrollTo({ top, behavior: smooth && !reduced() ? "smooth" : "instant" });
}

function buildOutline(n, headings, fitInlineMath) {
  const targets = headings.map((h) => document.getElementById(h.id));
  const min = Math.min(3, ...headings.map((h) => h.level));
  rightPanel(`<div class="toc-meter"><button id="toStart">回到篇首 ↑</button><span id="readPct"></span></div>
    <div class="prog"><i id="progBar"></i></div>
    <ul class="outline" id="outline">${headings
      .map(
        (h) => `<li>
      <a style="--depth:${Math.min(3, h.level - min)}" href="${sectionURL(n, h.id)}">${esc(h.text)}</a></li>`,
      )
      .join("")}</ul>`);
  $("#toStart").onclick = () => {
    if (rightOverlay.matches) setRight(false);
    history.replaceState(null, "", location.pathname);
    view.scrollTo({ top: 0, behavior: reduced() ? "instant" : "smooth" });
  };
  const links = [...document.querySelectorAll("#outline a")];
  const panel = $("#rightBody"),
    bar = $("#progBar"),
    pct = $("#readPct");
  links.forEach(
    (a, i) =>
      (a.onclick = (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || !targets[i]) return;
        e.preventDefault();
        jump(targets[i]);
      }),
  );
  let offsets = [],
    active = -1,
    raf = 0,
    dirty = true;
  function update() {
    raf = 0;
    const pos = view.scrollTop;
    if (dirty) {
      const offset = pos - view.getBoundingClientRect().top;
      offsets = targets.map((t) => (t ? t.getBoundingClientRect().top + offset : Infinity));
      dirty = false;
    }
    const max = view.scrollHeight - view.clientHeight;
    const p = max > 0 ? Math.min(100, Math.max(0, Math.round((pos * 100) / max))) : 100;
    pct.textContent = bar.style.width = p + "%";
    let i = offsets.findLastIndex((y) => y <= pos + 58);
    if (max > 0 && pos >= max - 1) i = links.length - 1;
    if (i === active) return;
    if (links[active]) links[active].removeAttribute("aria-current");
    active = i;
    const a = links[i];
    if (!a) return;
    a.setAttribute("aria-current", "location");
    const r = a.getBoundingClientRect(),
      box = panel.getBoundingClientRect();
    if (r.top < box.top + 40 || r.bottom > box.bottom - 20)
      panel.scrollBy({
        top: r.top - box.top - box.height * 0.35,
        behavior: reduced() ? "instant" : "smooth",
      });
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(update);
  }
  let lastWidth = 0;
  const observer = new ResizeObserver(() => {
    const width = $("#mdBody")?.clientWidth;
    if (!width) return;
    if (width !== lastWidth) {
      lastWidth = width;
      fitInlineMath();
    }
    dirty = true;
    schedule();
  });
  observer.observe(view);
  observer.observe($("#mdBody"));
  observer.observe(view.querySelector("article"));
  view.addEventListener("scroll", schedule, { passive: true });
  schedule();
}

/* ---------- code copy + pdf ---------- */

function wireCode() {
  document.querySelectorAll(".code-copy").forEach((b) =>
    b.addEventListener("click", async () => {
      const code = b.parentElement.querySelector("code").textContent;
      try {
        await navigator.clipboard.writeText(code);
        b.textContent = "Copied";
        toast("Code copied");
      } catch {
        b.textContent = "Select it";
      }
      setTimeout(() => (b.textContent = "Copy"), 1600);
    }),
  );
}

function wirePdf(n) {
  view.querySelector("[data-pdf-download]")?.addEventListener("click", () => {
    gtag("event", "download", { event_category: "pdf", event_label: n.pdf.split("/").pop() });
  });
  const btn = $("#pdfToggle"),
    frame = $("#pdfFrame");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const open = frame.hasAttribute("hidden");
    if (open) {
      const iframe = document.createElement(attachment(n) === "PNG" ? "img" : "iframe");
      if (iframe.tagName === "IMG") iframe.alt = n.title;
      iframe.src = n.pdf;
      iframe.title = "PDF preview of " + n.title;
      frame.replaceChildren(iframe);
      frame.removeAttribute("hidden");
      btn.textContent = "收起";
    } else {
      frame.setAttribute("hidden", "");
      frame.innerHTML = "";
      btn.textContent = "预览";
    }
  });
}

/* ---------- hover peek ---------- */
const peek = $("#peek");
let peekT;
document.addEventListener("mouseover", (e) => {
  const a = e.target.closest("a.wiki[data-slug]");
  if (!a) return;
  clearTimeout(peekT);
  peekT = setTimeout(() => {
    const n = bySlug.get(a.dataset.slug);
    if (!n) return;
    peek.innerHTML = `<b>${esc(n.title)}</b><p>${esc(n.summary)}</p>
<div class="pk-meta">${esc(n.folder || "Notes")} · ${readTime(n)} min · ${n.in.length} backlinks</div>`;
    const r = a.getBoundingClientRect();
    peek.style.left = Math.min(Math.max(12, r.left), innerWidth - 344) + "px";
    peek.style.top = (r.bottom + 290 > innerHeight ? r.top - 292 : r.bottom + 9) + "px";
    peek.classList.add("on");
  }, 340);
});
document.addEventListener("mouseout", (e) => {
  if (e.target.closest("a.wiki[data-slug]")) {
    clearTimeout(peekT);
    peek.classList.remove("on");
  }
});
view.addEventListener("scroll", () => peek.classList.remove("on"), {
  passive: true,
});
/* Sidebar search */
const palInput = $("#palInput"),
  palList = $("#results");
let palResults = [],
  palSel = 0;

function score(n, q) {
  const t = n.title.toLowerCase(),
    s = n.slug,
    tg = n.tags.join(" ");
  if (t.startsWith(q)) return 100;
  if (t.includes(q)) return 80;
  if (s.includes(q)) return 66;
  if (tg.includes(q) || categoryOf(n)?.includes(q)) return 54;
  if (n.plain?.toLowerCase().includes(q)) return 30;
  // subsequence match on title
  let i = 0;
  for (const c of t) if (c === q[i]) i++;
  return i === q.length ? 20 : 0;
}

let searchLoad;
function loadSearch() {
  searchLoad ??= fetch("/Notes/search.json")
    .then((res) => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then((rows) => {
      for (const { slug, plain, chapters } of rows) {
        const note = bySlug.get(slug);
        if (note) Object.assign(note, { plain, chapters });
      }
      palPaint();
    })
    .catch(() => {
      searchLoad = null;
      $("#resultCount").textContent = "全文索引加载失败，请重新打开搜索";
    });
}
function palPaint() {
  const q = palInput.value.trim().toLowerCase();
  const matches = notes
    .map((n) => ({ ...n, score: q ? score(n, q) : 1 }))
    .filter((n) => n.score > 0)
    .sort((a, b) => b.score - a.score || byRecent(a, b));
  const chapters = [];
  if (q)
    for (const n of notes) {
      for (const h of n.chapters || [])
        if (h.text.toLowerCase().includes(q))
          chapters.push({ ...n, title: h.text, source: n.title, url: sectionURL(n, h.id) });
    }
  const titles = matches.filter((n) => n.score >= 54);
  const bodyHits = matches.filter((n) => n.score < 54 && !chapters.some((h) => h.slug === n.slug));
  palResults = [...titles, ...chapters, ...bodyHits];
  palSel = 0;
  $("#resultCount").textContent = q ? `${palResults.length} 条结果` : "最近更新";
  palList.innerHTML =
    palResults
      .map((n, i) => {
        const at = q && n.plain && n.score < 54 ? n.plain.toLowerCase().indexOf(q) : -1;
        let context = esc(n.source || n.folder || "");
        if (!n.source && at >= 0) {
          const before = n.plain.slice(Math.max(0, at - 18), at),
            after = n.plain.slice(at + q.length, at + q.length + 28);
          context =
            esc(before) + "<mark>" + esc(n.plain.slice(at, at + q.length)) + "</mark>" + esc(after);
        }
        return `<a class="result ${i === 0 ? "sel" : ""}" href="${esc(n.url || noteURL(n) + (n.score === 30 ? "#find=" + encodeURIComponent(q) : ""))}"><strong>${esc(n.title)}</strong><span>${context}</span></a>`;
      })
      .join("") || '<p class="quiet">没有匹配的笔记或章节</p>';
}

function palMove(d) {
  if (!palResults.length) return;
  palSel = (palSel + d + palResults.length) % palResults.length;
  [...palList.children].forEach((li, i) => li.classList.toggle("sel", i === palSel));
  palList.children[palSel].scrollIntoView({ block: "nearest" });
}

function locateHit(query) {
  const match = Array.from(view.querySelectorAll(".md p,.md li,.md td,.md .math,.md summary")).find(
    (el) => (el.dataset.tex || el.textContent).toLowerCase().includes(query),
  );
  if (!match) return;
  for (let p = match.parentElement; p; p = p.parentElement) if (p.tagName === "DETAILS") p.open = true;
  scrollToEl(match, false);
  if (!reduced())
    match.animate([{ backgroundColor: "var(--accent-soft)" }, { backgroundColor: "transparent" }], {
      duration: 1500,
    });
}
palInput.addEventListener("input", palPaint);
palInput.onkeydown = (e) => {
  if (e.isComposing) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    palMove(e.key === "ArrowDown" ? 1 : -1);
  } else if (e.key === "Enter") palList.children[palSel]?.click();
};

/* ---------- chrome buttons ---------- */
const settings = $("#themeScrim");
const sizes = [16, 18, 20, 22, 25, 28];

function setSize(px) {
  if (!sizes.includes(px)) px = 18;
  document.documentElement.style.setProperty("--note-size", px + "px");
  $("#sizeOptions").innerHTML = sizes
    .map((size) => `<button aria-pressed="${size === px}">${size}</button>`)
    .join("");
}
setSize(Number(store.get("note-size", "")));
$("#sizeOptions").onclick = (e) => {
  if (!e.target.matches("button")) return;
  store.set("note-size", e.target.textContent);
  setSize(Number(e.target.textContent));
  $("#sizeOptions [aria-pressed=true]").focus();
};

const palette = $("#toneSettings");
palette.querySelector(".theme-grid").innerHTML = Object.entries(tones)
  .map(
    ([key, [name, paper, ink, light, night]]) =>
      `<button class="theme-card" data-key="${key}"
    style="background:light-dark(${paper},${night});color:light-dark(${ink},${light})">
    <span class="sample" aria-hidden="true">知</span>${name}</button>`,
  )
  .join("");
function syncSwatches() {
  for (const b of palette.querySelectorAll("button")) {
    const selected = b.dataset.mode ? b.dataset.mode === modePreference : b.dataset.key === currentTone;
    b.setAttribute("aria-pressed", String(selected));
  }
}
syncSwatches();
palette.onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.mode) {
    modePreference = b.dataset.mode;
    store.set("theme", modePreference);
  }
  applyTheme(b.dataset.key || currentTone);
  if (b.dataset.key) store.set("tone", currentTone);
  syncSwatches();
};
let settingsTrigger;
function openSettings(trigger) {
  dismiss();
  settingsTrigger = trigger;
  const typography = trigger === $("#btnType");
  $("#settingsTitle").textContent = typography ? "阅读排版" : "切换主题";
  $("#typeSettings").hidden = !typography;
  $("#toneSettings").hidden = typography;
  settings.classList.add("on");
  $(".app").inert = true;
  $("#closeSettings").focus();
}
for (const button of [$("#btnAppear"), $("#btnType")]) button.onclick = () => openSettings(button);
function closeSettings() {
  settings.classList.remove("on");
  $(".app").inert = false;
  settingsTrigger.focus();
}
settings.onclick = (e) => {
  if (e.target === settings) closeSettings();
};
$("#closeSettings").onclick = closeSettings;
/* The navigator always slides over the page. Only the inspector can dock. */
const rightOverlay = matchMedia("(max-width:1220px)");
const body = document.body;

function pressed(id, active) {
  $(id).setAttribute("aria-pressed", String(active));
}

function syncPanels() {
  const left = body.dataset.left === "on",
    right = body.dataset.right === "on";
  const modalRight = right && rightOverlay.matches;
  $(".main").inert = left || modalRight;
  $("#sideScrim").classList.toggle("on", left || modalRight);
  $("#fileTree").inert = !left || modalRight;
  $(".side-r").inert = !right || left;
  $(".ribbon-head .mark").inert = left;
  $("#closeTree").inert = !left;
  $("#navigator").inert = leftMode !== "folders";
  $("#searchPane").inert = leftMode !== "search";
  for (const [id, mode] of [
    ["#btnLeft", "folders"],
    ["#btnSearch", "search"],
  ]) {
    pressed(id, left && leftMode === mode);
    $(id).setAttribute("aria-expanded", String(left && leftMode === mode));
  }
  pressed("#btnOutline", right && rightMode === "toc");
  pressed("#btnLinks", right && rightMode !== "toc");
  for (const mode of ["toc", "in", "out"]) pressed("#" + mode + "Tab", rightMode === mode);
  $("#rightBody").hidden = rightMode !== "toc";
  $("#relations").hidden = rightMode === "toc";
}

function setLeft(open, mode = leftMode) {
  leftMode = mode;
  body.dataset.left = open ? "on" : "off";
  if (open && rightOverlay.matches) body.dataset.right = "off";
  syncPanels();
  if (open && mode === "search") {
    loadSearch();
    palPaint();
    palInput.focus();
    palInput.select();
  }
}

function setRight(open, mode = rightMode) {
  body.classList.add("animate-inspector");
  rightMode = mode;
  body.dataset.right = open && current ? "on" : "off";
  if (!rightOverlay.matches && current) store.set("inspector-open", body.dataset.right);
  if (open) body.dataset.left = "off";
  if (open && current && mode !== "toc") renderRelations(current, mode);
  syncPanels();
}
function syncNavigation() {
  body.classList.remove("animate-inspector");
  body.classList.toggle("reading", !!current);
  body.dataset.left = "off";
  body.dataset.right = current && !rightOverlay.matches ? store.get("inspector-open", "on") : "off";
  if (current && (!scope || !covers(current, scope))) scope = current.folder || "";
  if (current && kind.value !== current.tags.at(-1)) kind.value = "";
  if (!current) rightMode = "toc";
  refreshList();
  if (current && rightMode !== "toc") renderRelations(current, rightMode);
  syncPanels();
  const active = $("#files [aria-current]");
  if (active) {
    const top = active.getBoundingClientRect().top - $("#files").getBoundingClientRect().top;
    if (top + active.clientHeight > $("#files").clientHeight) $("#files").scrollTop += top - 6;
  }
}

function renderRelations(note, mode) {
  const incoming = mode === "in";
  const linked = new Set(incoming ? note.in : note.out);
  const others = notes.filter(
    (n) =>
      n !== note &&
      !linked.has(n.slug) &&
      (incoming ? n.mentions.includes(note.slug) : note.mentions.includes(n.slug)),
  );
  const group = (
    title,
    rows,
    empty,
  ) => `<details class="link-group" open><summary>${arrow}${title}<small>${rows.length}</small></summary>
    ${rows.join("") || `<p class="quiet">${empty}</p>`}</details>`;
  const item = (n, context = "") =>
    `<a class="result" href="${noteURL(n)}"><strong>${esc(n.title)}</strong>${context ? `<span>${context}</span>` : ""}</a>`;
  let html = group(
    incoming ? "链接到当前笔记" : "当前笔记链接到",
    [...linked].map((key) => {
      const n = bySlug.get(key);
      return item(n, incoming ? n.snippets[note.slug] : note.snippets[n.slug]);
    }),
    incoming ? "还没有其他笔记引用这篇笔记。" : "这篇笔记没有指向其他笔记的链接。",
  );
  html += group(
    "未链接的提及",
    others.map((n) => item(n)),
    "没有匹配的笔记标题。",
  );
  if (!incoming) {
    const assets = new Map();
    if (note.pdf) assets.set(note.pdf, note.pdf.split("/").pop());
    for (const img of view.querySelectorAll(".md img")) {
      const src = img.getAttribute("src");
      if (src && /^\/Notes\/(assets|excalidraw-svg|files)\//.test(src))
        assets.set(src, img.alt || src.split("/").pop());
    }
    if (assets.size)
      html += group(
        "附件",
        [...assets].map(
          ([url, name]) =>
            `<a class="result" href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`,
        ),
      );
    const ext = [...view.querySelectorAll(".md a.ext")].filter(
      (a) => /^https?:$/.test(a.protocol) && a.origin !== location.origin,
    );
    if (ext.length)
      html += group(
        "外部链接",
        ext.map(
          (a) =>
            `<a class="result" target="_blank" rel="noopener" href="${esc(a.href)}">${esc(a.textContent)}</a>`,
        ),
      );
  }
  $("#relations").innerHTML = html;
  $("#relations").scrollTop = 0;
}
for (const [id, mode] of [
  ["#btnLeft", "folders"],
  ["#btnSearch", "search"],
])
  $(id).onclick = () => setLeft(body.dataset.left !== "on" || leftMode !== mode, mode);
$(".ribbon-head .mark").onclick = () => {
  setLeft(true, "folders");
  $("#closeTree").focus({ preventScroll: true });
};
$("#closeTree").onclick = () => {
  setLeft(false);
  $(leftMode === "search" ? "#btnSearch" : "#btnLeft").focus();
};
$("#btnOutline").onclick = () => setRight(body.dataset.right !== "on" || rightMode !== "toc", "toc");
$("#btnLinks").onclick = () => setRight(body.dataset.right !== "on" || rightMode === "toc", "in");
for (const mode of ["toc", "in", "out"]) $("#" + mode + "Tab").onclick = () => setRight(true, mode);
$("#closeOutline").onclick = () => {
  setRight(false);
  $("#btnOutline").focus();
};

function dismiss() {
  if (rightOverlay.matches && body.dataset.right === "on") $("#closeOutline").click();
  else if (body.dataset.left === "on") $("#closeTree").click();
}
$("#sideScrim").onclick = dismiss;
rightOverlay.addEventListener("change", () => {
  body.classList.remove("animate-inspector");
  body.dataset.right = current && !rightOverlay.matches ? store.get("inspector-open", "on") : "off";
  syncPanels();
});
document.addEventListener("keydown", (e) => {
  if (e.isComposing) return;
  if (settings.classList.contains("on")) {
    if (e.key === "Escape") closeSettings();
    return;
  }
  if (e.key === "Escape") {
    dismiss();
  }
  if (
    ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") ||
    (e.key === "/" && !e.target.matches("input,select,textarea"))
  ) {
    e.preventDefault();
    setLeft(true, "search");
  }
});
function readingOptions(key, choices) {
  const group = $("#" + key + "Options");
  const saved = store.get(key, "normal");
  body.dataset[key] = Object.hasOwn(choices, saved) ? saved : "normal";
  group.innerHTML = Object.entries(choices)
    .map(
      ([value, label]) =>
        `<button type="button" value="${value}" aria-pressed="${value === body.dataset[key]}">${label}</button>`,
    )
    .join("");
  group.onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    body.dataset[key] = button.value;
    store.set(key, button.value);
    for (const item of group.children) item.setAttribute("aria-pressed", String(item === button));
  };
}
readingOptions("width", { normal: "标准", wide: "宽版", full: "全宽" });
const densityOptions = { loose: "宽松", normal: "适中", compact: "紧凑" };
readingOptions("spacing", densityOptions);
readingOptions("leading", densityOptions);

$("#btnFriends").onclick = () => {
  dismiss();
  if (current) location.assign("/Notes/#friendsSec");
  else scrollToEl($("#friendsSec"));
};

// Old public bookmarks use /Notes/#/n/slug?h=section.
function route() {
  const hash = location.hash.slice(1);
  if (!current) {
    if (hash.startsWith("/n/")) {
      const [slug, query] = hash.slice(3).split("?");
      const target = bySlug.get(decodeRoute(slug));
      const id = new URLSearchParams(query).get("h");
      if (target) return location.replace(id ? sectionURL(target, id) : noteURL(target));
    }
    tag = hash.startsWith("/tag/") ? decodeRoute(hash.slice(5)) : "";
    refreshList();
    if (hash === "friendsSec") scrollToEl($("#friendsSec"), false);
    return;
  }
  if (hash.startsWith("find=")) return locateHit(decodeRoute(hash.slice(5)));
  const target = document.getElementById(decodeRoute(hash));
  if (target && $("#mdBody").contains(target)) scrollToEl(target, false);
  else view.scrollTop = 0;
}
$(".app").addEventListener("click", (e) => {
  const a = e.target.closest(".side a, .ribbon a");
  if (
    e.defaultPrevented ||
    !a ||
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey ||
    a.origin !== location.origin ||
    a.pathname !== location.pathname
  )
    return;
  dismiss();
  if (a.hash === location.hash) {
    e.preventDefault();
    route();
  }
});

buildTree();
if (current) initArticle(current);
else {
  scope = history.state?.scope || "";
  kind.value = history.state?.kind || "";
  $("#resetScope").onclick = () => {
    clearTag();
    scope = "";
    kind.value = "";
    refreshList();
  };
}
syncNavigation();
addEventListener("hashchange", route);
route();
