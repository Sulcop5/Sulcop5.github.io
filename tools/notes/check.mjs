import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { JSDOM } from "jsdom";
import katex from "katex";

const read = (path) => readFileSync("dist/Notes/" + path, "utf8");
const index = new JSDOM(read("index.html")).window.document;
const search = JSON.parse(read("search.json"));
const catalog = [...index.querySelectorAll(".catalog-entry")];
const slugs = readdirSync("src/content/notes")
  .filter((x) => x.endsWith(".md"))
  .map((x) => x.slice(0, -3));
assert.ok(slugs.length);
assert.deepEqual(catalog.map((a) => a.dataset.slug).sort(), slugs.sort());
assert.deepEqual(search.map((n) => n.slug).sort(), slugs);

let formulas = 0,
  chapters = 0,
  images = 0;
for (const { slug, plain, chapters: sections } of search) {
  const url = "/Notes/n/" + slug + "/";
  const row = catalog.find((entry) => entry.dataset.slug === slug);
  assert.equal(row.querySelector(".entry-link").getAttribute("href"), url);
  const dom = new JSDOM(read("n/" + slug + "/index.html"), { url: "https://site.invalid" + url });
  const doc = dom.window.document;
  const file = doc.querySelector("[data-pdf-download]")?.getAttribute("href");
  const download = row.querySelector("a.entry-download[download]");
  assert.equal(download?.getAttribute("href"), /\.pdf$/i.test(file) ? file : undefined, slug);
  const body = doc.querySelector("#mdBody");
  assert.ok(body.textContent.trim().length, slug);
  assert.ok(doc.querySelector('meta[http-equiv="Content-Security-Policy"]'));
  assert.deepEqual(JSON.parse(body.dataset.headings), sections);
  for (const h of sections) {
    assert.ok(doc.getElementById(h.id), slug + " #" + h.id);
    chapters++;
  }
  for (const el of doc.querySelectorAll(
    "img, [data-pdf-download], .pager a, a.wiki, link[rel=stylesheet], script[src]",
  )) {
    const asset = new URL(el.src || el.href);
    if (asset.origin !== "https://site.invalid") continue;
    const path = decodeURIComponent(asset.pathname);
    assert.ok(existsSync("dist" + path), slug + " missing " + path);
    if (el.tagName === "IMG" && body.contains(el)) images++;
  }
  for (const el of body.querySelectorAll("[data-tex]")) {
    katex.renderToString(el.dataset.tex, {
      displayMode: el.dataset.display === "1",
      throwOnError: true,
      strict: "ignore",
    });
    formulas++;
  }
  dom.window.close();
}
console.log(
  slugs.length + " 篇笔记，" + chapters + " 个章节，" + formulas + " 处公式，" + images + " 处插图。",
);
