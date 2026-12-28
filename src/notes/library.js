import { getCollection } from "astro:content";
import { JSDOM } from "jsdom";
import createDOMPurify from "dompurify";
import * as MD from "./markdown.js";
import { byRecent, decodeRoute, noteURL, esc } from "./shared.js";

const purify = createDOMPurify(new JSDOM("").window);
function localAttachment(path) {
  if (!path) return "";
  const url = new URL(path, "https://notes.invalid/Notes/");
  if (
    url.origin !== "https://notes.invalid" ||
    !/^\/Notes\/(files|content\/pdf)\/.+\.(pdf|png)$/i.test(url.pathname)
  )
    throw new Error("Unexpected attachment: " + path);
  return decodeURI(url.pathname);
}
function mentionSnippet(from, to) {
  const re = new RegExp(`\\[\\[\\s*(?:${escRe(to.slug)}|${escRe(to.title)})[^\\]]*\\]\\]`, "i");
  const m = from.body.match(re);
  if (!m) return esc((from.summary || from.plain).slice(0, 130)) + "…";
  const at = m.index;
  const raw = MD.plain(from.body.slice(Math.max(0, at - 110), at + 150));
  return "…" + esc(raw) + "…";
}
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Share one parse across the catalog, pages and search endpoint in a production build.
let built;
export function loadNotes() {
  if (import.meta.env.DEV) return compileNotes();
  return (built ??= compileNotes());
}
async function compileNotes() {
  const entries = await getCollection("notes");
  const notes = entries
    .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id))
    .map(({ id, data, body }) => {
      if (!/^[a-z0-9-]+$/.test(id) || !body) throw new Error("Invalid or empty note: " + id);
      const n = data;
      return {
        slug: id,
        body,
        ...n,
        pdf: localAttachment(n.pdf),
        tags: [
          ...new Set(
            [
              n.folder,
              ...(n.tags || []),
              /速查表/.test(n.title) ? "速查表" : /公式/.test(n.title) ? "公式集" : "课程笔记",
            ].filter(Boolean),
          ),
        ],
      };
    })
    .sort(byRecent);
  const bySlug = new Map(notes.map((n) => [n.slug, n]));
  const byTitle = new Map(notes.map((n) => [n.title.toLowerCase(), n]));
  const resolve = (key) => {
    const k = key.trim().toLowerCase().split("/").pop().replace(/\.md$/, "");
    return (
      bySlug.get(k) || byTitle.get(k) || notes.find((n) => MD.slugify(n.title) === MD.slugify(k)) || null
    );
  };
  function markdownTarget(href) {
    if (/^(?:[a-z]+:|\/\/)/i.test(href)) return null;
    const route = href.match(/^#\/n\/([^?]+)(?:\?h=(.*))?$/);
    const [path, section] = route ? route.slice(1) : href.split("#");
    if (!route && !/\.md$/i.test(path)) return null;
    const target = resolve(decodeRoute(path));
    if (!target) return null;
    const heading = section ? "#" + encodeURIComponent(MD.slugify(decodeRoute(section))) : "";
    return { target, href: noteURL(target) + heading };
  }
  const ctx = { resolve, markdownTarget };

  /* Link index for the two reference panes. */
  const WIKI = /(?<!!)\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g;
  notes.forEach((n) => {
    n.out = new Set();
    n.in = new Set();
    n.plain = MD.plain(n.body);
    n.words = n.plain.split(/\s+/).filter(Boolean).length;
    n.chars = [...n.plain].length;
  });
  notes.forEach((n) => {
    const source = n.body.replace(/```[\s\S]*?```|`[^`\n]+`/g, "");
    const record = (target) => {
      if (target && target !== n) n.out.add(target.slug);
    };
    for (const match of source.matchAll(WIKI)) record(resolve(match[1]));
    for (const match of source.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g))
      record(markdownTarget(match[1])?.target);
  });
  notes.forEach((n) => n.out.forEach((s) => bySlug.get(s).in.add(n.slug)));

  return notes.map((n) => {
    const { html: raw, headings } = MD.parse(n.body, ctx);
    const html = purify.sanitize(raw, {
      USE_PROFILES: { html: true },
      FORBID_TAGS: ["style", "form", "object", "embed", "iframe"],
      ADD_ATTR: ["target"],
      RETURN_DOM_FRAGMENT: true,
    });
    for (const el of html.querySelectorAll("img[src],a[href]")) {
      const attr = el.tagName === "IMG" ? "src" : "href";
      const path = el.getAttribute(attr);
      if (!/^(?:[a-z]+:|\/|#)/i.test(path)) el.setAttribute(attr, "/Notes/" + path);
    }
    const container = html.ownerDocument.createElement("div");
    container.append(html);
    const { body, plain, ...meta } = n;
    return {
      meta: {
        ...meta,
        in: [...n.in],
        out: [...n.out],
        mentions: notes
          .filter((other) => other !== n && plain.includes(other.title))
          .map((other) => other.slug),
        snippets: Object.fromEntries(
          [...n.out].map((slug) => [slug, mentionSnippet(n, bySlug.get(slug))]),
        ),
      },
      html: container.innerHTML,
      headings,
      plain,
    };
  });
}
