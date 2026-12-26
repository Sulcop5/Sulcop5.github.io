# 个人网站维护说明

推荐使用 Node.js 24。项目的 Astro 7.5.3 要求 Node.js 至少为 22.23.4。
在兼容的环境中执行 `npm ci`，再用 `npm run dev` 开发，`npm run build` 构建，`npm run preview` 预览。只发布 `dist/`，不要上传整个工作区。

当前 Windows 环境保留了项目专用的 Node.js 24.24.0，未修改系统 PATH。可在项目目录用 PowerShell 执行以下命令。

```powershell
.\node_modules\.sulcop5-node24\node.exe node_modules/astro/bin/astro.mjs dev
.\node_modules\.sulcop5-node24\node.exe node_modules/astro/bin/astro.mjs build
```

该临时运行时会随 node_modules 重装而移除。全新安装请先选择 .nvmrc 指定的 Node.js 24。

## 页面与笔记

- 栏目导航在 src/components/Navigation.astro，通用页头在 SharedHead.astro。主页与子页继续使用各自的 CSS。
- public/Notes/index.html 内嵌现有笔记。tools/notes/content/notes 目前只有一个源文件，无法重建完整笔记。运行 `py -3 tools/notes/build.py` 只统计源文件。只有确认源文件齐全后才使用 --replace，它会先生成 index.previous.html 备份。
- 预览附件限同源 Notes/files 或 Notes/content/pdf 下的 PDF 和 PNG。KaTeX 和 DOMPurify 由 Astro 配置从本地依赖复制，更新时一并检查 npm audit。
- tools/secure-output.mjs 在生产构建后生成脚本哈希与内容安全策略。不要直接修改 dist 中的脚本或笔记数据，修改源文件后重新构建。不要将草稿和压缩包放进 public。
- 使用 `node pixel-diff.mjs` 对照工作区 Backup 下的 20261225 旧站快照，或传入旧版构建目录。测试需要 Chrome 或 Edge，阻止外部资源，只覆盖首页和三个栏目页。笔记需另行测试。

## GitHub Pages 发布

在 main 分支维护 Astro 源码。GitHub Pages 从 gh-pages 分支根目录发布，两个分支保留共同的旧站历史。单独推送 main 不会改变线上网站。

发布前先构建并预览。使用全新的临时目录检出 gh-pages 分支，令该分支的文件与 dist 完全一致（包括 .nojekyll，保留 Git 元数据），检查差异后提交并正常推送 gh-pages。不要将源码或开发工具复制到发布目录。
