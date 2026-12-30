// Preserve Obsidian syntax, TeX, wikilinks, footnotes and callouts before sanitization.
import images from "./images.json";
import { esc, noteURL } from "./shared.js";
const slugify = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[`*_~$\\]/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
const CALLOUT_ICONS = {
  note: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8h.01M11 12h1v4h1"/><circle cx="12" cy="12" r="9"/></svg>',
  tip: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .9 1.6h5.2c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z"/></svg>',
  warning:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 4.3 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0ZM12 9v4M12 17h.01"/></svg>',
  info: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
};
const CALLOUT_ALIAS = {
  note: "note",
  abstract: "note",
  summary: "note",
  quote: "note",
  tip: "tip",
  hint: "tip",
  success: "tip",
  check: "tip",
  done: "tip",
  example: "tip",
  warning: "warning",
  caution: "warning",
  attention: "warning",
  danger: "warning",
  error: "warning",
  bug: "warning",
  info: "info",
  todo: "info",
  question: "info",
  faq: "info",
};

/* ---------- inline ---------- */

function inline(text, ctx) {
  const codes = [];
  text = text.replace(
    /`([^`]+?)`/g,
    (_, c) => `\uE000C${codes.push(`<code>${esc(c)}</code>`) - 1}\uE000`,
  );
  const maths = [];
  // display math inline: $$ ... $$
  text = text.replace(
    /\$\$(.+?)\$\$/g,
    (_, m) =>
      `M${maths.push(`<span class="math math-block" data-tex="${esc(m)}" data-display="1">${esc(m)}</span>`) - 1}`,
  );
  // inline math: $...$
  text = text.replace(
    /\$([^$\n]+?)\$/g,
    (_, m) => `M${maths.push(`<span class="math" data-tex="${esc(m)}">${esc(m)}</span>`) - 1}`,
  );
  // font & center tags → placeholders
  const htmlTags = [];
  text = text.replace(
    /<font\s+color="([^"]*)">/gi,
    (_, color) => `H${htmlTags.push(`<span style="color:${color}">`) - 1}`,
  );
  text = text.replace(/<\/font>/gi, () => `H${htmlTags.push("</span>") - 1}`);
  text = text.replace(/<center>/gi, () => `H${htmlTags.push(`<div style="text-align:center">`) - 1}`);
  text = text.replace(/<\/center>/gi, () => `H${htmlTags.push("</div>") - 1}`);
  text = esc(text);
  text = text.replace(/&lt;(\/?)(sub|sup|br|kbd|u|small)\s*\/?&gt;/gi, "<$1$2>");
  // Restore font/center
  text = text.replace(/H(\d+)/g, (_, i) => htmlTags[i]);
  // images then links
  // Obsidian-style ![[filename.png|500|center]]
  text = text.replace(
    /!\[\[([^\]|]+)(?:\|(\d+))?(?:\|(center))?\]\]|!\[\[([^\]|]+)(?:\|(center))?(?:\|(\d+))?\]\]/g,
    (_, name1, w1, c1, name2, c2, w2) => {
      const name = (name1 || name2 || "").trim();
      const width = w1 || w2 || "";
      const center = c1 || c2 || "";
      const path = images[name] || name;
      const w = width ? ` width="${width}"` : "";
      const c = center ? ' style="display:block;margin:0 auto"' : "";
      return `<img src="${path}" alt="${name}" loading="lazy"${w}${c}>`;
    },
  );
  text = text.replace(
    /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g,
    (_, alt, src) => `<img src="${src}" alt="${alt}" loading="lazy">`,
  );
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, (_, t, href) => {
    const link = ctx?.markdownTarget?.(href);
    if (link)
      return `<a class="wiki" data-slug="${esc(link.target.slug)}" href="${esc(link.href)}">${t}</a>`;
    return `<a class="ext" href="${href}" target="_blank" rel="noopener">${t}</a>`;
  });
  // wikilinks [[slug|label]] / [[slug#heading]]
  text = text.replace(/\[\[([^\]|#]+)(?:#([^\]|]+))?(?:\|([^\]]+))?\]\]/g, (_, target, hash, label) => {
    const key = target.trim();
    const note = ctx && ctx.resolve ? ctx.resolve(key) : null;
    const text0 = (label || (hash ? `${key} › ${hash}` : key)).trim();
    if (!note)
      return `<a class="wiki dead" title="No note named “${key}” yet" href="/Notes/">${text0}</a>`;
    const frag = hash ? `#${encodeURIComponent(slugify(hash))}` : "";
    return `<a class="wiki" data-slug="${esc(note.slug)}" href="${noteURL(note)}${frag}">${text0}</a>`;
  });
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/(^|[^a-zA-Z0-9*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  text = text.replace(/(^|[^a-zA-Z0-9_])\_([^_\n]+)\_/g, "$1<em>$2</em>");
  text = text.replace(/~~([^~]+)~~/g, "<del>$1</del>");
  text = text.replace(/==([^=]+)==/g, "<mark>$1</mark>");
  // #tags — not inside words, not headings (handled at block level)
  text = text.replace(
    /(^|[\s(])#([a-zA-Z][\w-]{1,40})/g,
    (_, pre, tag) => `${pre}<a class="tag-inline" href="/Notes/#/tag/${tag.toLowerCase()}">#${tag}</a>`,
  );
  // footnotes [^n]
  text = text.replace(
    /\[\^(\w+)\]/g,
    '<sup class="footnote" id="fnref-$1"><a href="#fn-$1">$1</a></sup>',
  );
  text = text.replace(/\uE000M(\d+)\uE000/g, (_, i) => maths[+i]);
  text = text.replace(/\uE000C(\d+)\uE000/g, (_, i) => codes[+i]);
  return text;
}

/* ---------- block ---------- */

function parse(src, ctx = {}) {
  const headings = [];
  const ids = new Set();
  const out = [];
  const lines = src.replace(/\r\n?/g, "\n").split("\n");
  // collect footnote definitions [^n]: text  (strip before parse)
  const footnotes = {};
  const fnDefRe = /^\[\^(\w+)\]:\s+(.+)$/;
  for (let li = lines.length - 1; li >= 0; li--) {
    const m = lines[li].match(fnDefRe);
    if (m) {
      footnotes[m[1]] = m[2];
      lines.splice(li, 1);
    }
  }
  let i = 0;
  const flushPara = (buf) => {
    if (buf.length) {
      out.push(`<p>${inline(buf.join(" "), ctx)}</p>`);
      buf.length = 0;
    }
  };
  const para = [];
  while (i < lines.length) {
    const line = lines[i];
    // fenced code
    const fence = line.match(/^```\s*([\w+-]*)\s*$/);
    if (fence) {
      const lang = fence[1] || "";
      const body = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) body.push(lines[i++]);
      i++;
      flushPara(para);
      out.push(
        `<pre><span class="code-lang">${esc(lang || "text")}</span>` +
          `<button class="code-copy" type="button">Copy</button>` +
          `<code>${esc(body.join("\n"))}</code></pre>`,
      );
      continue;
    }
    // display math
    if (/^\$\$\s*$/.test(line) || /^\$\$.+\$\$\s*$/.test(line)) {
      flushPara(para);
      let tex;
      const one = line.match(/^\$\$(.+)\$\$\s*$/);
      if (one) {
        tex = one[1];
        i++;
      } else {
        const body = [];
        i++;
        while (i < lines.length && !/^\$\$\s*$/.test(lines[i])) body.push(lines[i++]);
        i++;
        tex = body.join("\n");
      }
      out.push(`<div class="math-block" data-tex="${esc(tex)}" data-display="1">${esc(tex)}</div>`);
      continue;
    }
    // heading
    const h = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (h) {
      flushPara(para);
      const level = h[1].length;
      const raw = h[2].trim();
      const stem = slugify(raw) || "section";
      let id = stem,
        k = 2;
      while (ids.has(id)) id = stem + "-" + k++;
      ids.add(id);
      headings.push({ id, level, text: raw.replace(/[*`]/g, "") });
      out.push(
        `<h${level} id="${id}">${inline(raw, ctx)}<a class="anchor" href="#${id}" aria-label="Link to section">#</a></h${level}>`,
      );
      i++;
      continue;
    }
    // hr
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      flushPara(para);
      out.push("<hr>");
      i++;
      continue;
    }
    // blockquote / callout
    if (/^>\s?/.test(line)) {
      flushPara(para);
      const block = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) block.push(lines[i++].replace(/^>\s?/, ""));
      const co = block[0] && block[0].match(/^\[!([\w-]+)\]([+-]?)\s*(.*)$/);
      if (co) {
        const type = co[1].toLowerCase();
        const kind = Object.hasOwn(CALLOUT_ALIAS, type) ? CALLOUT_ALIAS[type] : "note";
        const labels = {
          proof: "证明",
          definition: "定义",
          theorem: "定理",
          lemma: "引理",
          example: "例题",
          solution: "解答",
          tip: "提示",
          warning: "注意",
          note: "注记",
        };
        const title = co[3].trim() || labels[type] || co[1];
        const inner = parse(block.slice(1).join("\n"), ctx).html;
        out.push(`<details class="callout ${kind}" data-type="${type}" ${co[2] === "-" ? "" : "open"}>
          <summary class="callout-h">${inline(String(title), ctx)}</summary>
          <div class="co-body">${inner}</div></details>`);
      } else {
        out.push(`<blockquote>${parse(block.join("\n"), ctx).html}</blockquote>`);
      }
      continue;
    }
    // table
    if (/^\s*\|.+\|\s*$/.test(line) && /^\s*\|[\s:-]+\|(\s*[\s:-]+\|)*\s*$/.test(lines[i + 1] || "")) {
      flushPara(para);
      const cells = (r) =>
        r
          .trim()
          .replace(/^\||\|$/g, "")
          .split(/(?<!\\)\|/)
          .map((c) => c.trim().replace(/\\\|/g, "|"));
      const head = cells(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
      out.push(
        `<table><thead><tr>${head.map((c) => `<th>${inline(c, ctx)}</th>`).join("")}</tr></thead>` +
          `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c, ctx)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
      );
      continue;
    }
    // lists
    if (/^\s*(?:[-*+]|\d+[.)])\s+/.test(line)) {
      flushPara(para);
      const items = [];
      while (
        i < lines.length &&
        (/^\s*(?:[-*+]|\d+[.)])\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))
      ) {
        const m = lines[i].match(/^(\s*)(?:([-*+])|(\d+)[.)])\s+(.*)$/);
        if (m)
          items.push({
            indent: Math.floor(m[1].length / 2),
            ordered: !!m[3],
            number: Number(m[3]),
            text: m[4],
          });
        else if (items.length) items[items.length - 1].text += " " + lines[i].trim();
        i++;
      }
      out.push(buildList(items, 0, ctx).html);
      continue;
    }
    if (!line.trim()) {
      flushPara(para);
      i++;
      continue;
    }
    para.push(line.trim());
    i++;
  }
  flushPara(para);
  // footnotes section
  if (Object.keys(footnotes).length) {
    out.push(
      '<hr><section class="footnotes"><ol>' +
        Object.entries(footnotes)
          .map(
            ([k, v]) =>
              `<li id="fn-${k}"><a href="#fnref-${k}" class="footnote-backref" aria-label="返回引用位置">←</a> ${inline(v, ctx)}</li>`,
          )
          .join("") +
        "</ol></section>",
    );
  }

  return { html: out.join("\n"), headings };
}

function buildList(items, start, ctx) {
  const level = items[start].indent;
  const ordered = items[start].ordered;
  const parts = [];
  let isTasks = false;
  let i = start;
  while (i < items.length && items[i].indent >= level) {
    if (items[i].indent > level) {
      const sub = buildList(items, i, ctx);
      parts[parts.length - 1] = parts[parts.length - 1].replace(/<\/li>$/, sub.html + "</li>");
      i = sub.next;
      continue;
    }
    let t = items[i].text;
    const task = t.match(/^\[([ xX])\]\s+(.*)$/);
    if (task) {
      isTasks = true;
      const done = task[1].toLowerCase() === "x";
      parts.push(
        `<li class="${done ? "done" : ""}"><input type="checkbox" disabled ${done ? "checked" : ""}><span>${inline(task[2], ctx)}</span></li>`,
      );
    } else {
      parts.push(`<li>${inline(t, ctx)}</li>`);
    }
    i++;
  }
  const tag = ordered ? "ol" : "ul";
  return {
    html: `<${tag}${ordered && items[start].number !== 1 ? ` start="${items[start].number}"` : ""}${isTasks ? ' class="tasks"' : ""}>${parts.join("")}</${tag}>`,
    next: i,
  };
}
/* strip markdown for previews / search */

function plain(src) {
  return src
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^\s*>\s?\[![^\]]+\]\s*/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*\|.*\|\s*$/gm, " ")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b) => b || a)
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/[*_~`$>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export { parse, plain, slugify };
