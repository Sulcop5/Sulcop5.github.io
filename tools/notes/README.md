# 笔记维护

## 写作和预览

在项目根目录用 Node.js 24 运行 `npm run dev`，打开 `/Notes/`。修改 `src/content/notes/` 中的 Markdown 文件即可预览。新建文件时使用小写英文、数字和连字符，例如 `quantum-mechanics.md`。

```yaml
---
title: 量子力学
folder: 量子力学
created: "2026-12-27"
updated: "2026-12-27"
tags: []
summary: ""
---
```

在第二条分隔线下写正文。日期请加引号。可选项 `order` 用于同日排序，数值小的在前。`pdf` 填相对路径，如 `files/量子力学.pdf`，也支持 PNG。`unfinished` 可填写未完成部分起始二级标题的前缀。文件名决定网址，已分享的文件尽量不要改名。

正文支持行内和行间公式、脚注、表格、提示框、双链和图片。插图请使用 `![图注](/Notes/excalidraw-svg/文件名.svg)` 这样的站内绝对路径。使用 Obsidian 图片语法时，在 `src/notes/images.json` 登记图片名与路径。只放准备公开的内容，勿将草稿放入集合或 public。

运行 `npm run build` 后执行 `npm run check:notes`，再用 `npm run preview` 检查构建结果。以上命令都不会提交或上传。

## 文件分工

- `src/content.config.ts` 定义正文元数据。`src/notes/library.js` 读取集合，生成链接关系、章节、检索文本和经过 DOMPurify 清理的 HTML。解析规则在 `src/notes/markdown.js`。
- `src/pages/Notes/index.astro` 生成目录，`n/[slug].astro` 生成单篇文章。`search.json.js` 生成按需加载的全文索引。
- `src/layouts/NotesLayout.astro` 和 `src/components/notes/` 管理共用界面。`src/notes/reader.js` 负责公式排版、导航、搜索、阅读偏好和旧链接跳转。
- `src/notes/profile.js` 管理签名和友链，`shared.js` 管理分类、链接与日期。`src/styles/notes.css` 和 `topaz.css` 仅由笔记布局引入。
- 已有链接 `/Notes/#/n/linear-algebra-1?h=431-乘法计算` 会跳转到 `/Notes/n/linear-algebra-1/#431-乘法计算`。保留原文件名和标题有助于维持旧链接。
- `tools/notes/excalidraw/` 中的原稿和字体轮廓转换工具仅供离线维护。网站直接使用 `public/Notes/excalidraw-svg/` 内的成品。
