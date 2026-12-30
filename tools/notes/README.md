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

## 笔记字体

标题使用仓耳明楷 W04，正文使用仓耳云黑 W03、W05，界面使用 ChiuKong Gothic MN Regular、Bold，代码使用 Fira Code Medium。`src/styles/fonts/` 下的 WOFF2 子集由 Astro 打包，阅读设备无需安装原字体。明楷本身缺少的部分汉字会使用后备字体。

新增笔记、修改标题或界面文字后，在项目根目录重新生成子集，再构建预览。脚本扫描笔记、界面和样式，额外保留常用标点、数字和数学符号。原字体文件名见 `subset_fonts.py` 的 `FONTS` 表。可将命令中的目录换成存放原字体的目录。

```powershell
py -3.14 -m pip install "fonttools[woff]==4.63.0" "brotli==1.2.0"
py -3.14 tools/notes/subset_fonts.py "$env:LOCALAPPDATA\Microsoft\Windows\Fonts"
```

本地预览和静态站点使用相同的字体子集。上传源码或发布静态站点前请确认仓耳字体授权涵盖字体子集、网页嵌入及分发。脚本保留原字体版权和授权信息，并将项目 `public/home-fonts-OFL.txt` 中的 SIL OFL 1.1 正文写入 ChiuKong 和 Fira Code 的字体许可字段。

## 文件分工

- `src/content.config.ts` 定义正文元数据。`src/notes/library.js` 读取集合，生成链接关系、章节、检索文本和经过 DOMPurify 清理的 HTML。解析规则在 `src/notes/markdown.js`。
- `src/pages/Notes/index.astro` 生成目录，`n/[slug].astro` 生成单篇文章。`search.json.js` 生成按需加载的全文索引。
- `src/layouts/NotesLayout.astro` 和 `src/components/notes/` 管理共用界面。`src/notes/reader.js` 负责公式排版、导航、搜索、阅读偏好和旧链接跳转。
- `src/notes/profile.js` 管理签名和友链，`shared.js` 管理分类、链接与日期。`src/styles/notes.css` 和 `topaz.css` 仅由笔记布局引入。
- 已有链接 `/Notes/#/n/linear-algebra-1?h=431-乘法计算` 会跳转到 `/Notes/n/linear-algebra-1/#431-乘法计算`。保留原文件名和标题有助于维持旧链接。
- `tools/notes/excalidraw/` 中的原稿和字体轮廓转换工具仅供离线维护。网站直接使用 `public/Notes/excalidraw-svg/` 内的成品。
