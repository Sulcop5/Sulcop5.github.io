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
- 笔记由 Astro 内容集合和静态路由生成。正文在 `src/content/notes/`，附件在 `public/Notes/`。操作方法见 [笔记维护说明](tools/notes/README.md)。
- 构建后运行 `npm run check:notes`，核对目录、文章、章节、公式、搜索索引和附件。旧版的 Python 打包流程已停用。
- tools/secure-output.mjs 在生产构建后生成脚本哈希与内容安全策略。不要直接修改 dist 中的脚本或笔记数据，修改源文件后重新构建。不要将草稿和压缩包放进 public。
- 使用 `node pixel-diff.mjs` 对照工作区 Backup 下的 20261225 旧站快照，或传入旧版构建目录。测试需要 Chrome 或 Edge，阻止外部资源，只覆盖首页和三个栏目页。笔记需另行测试。

## Mizore Player 本地文案调试

在 Windows 下双击 `tools/mizore/Edit.cmd`，或使用 Node.js 24 运行 `npm run edit:mizore`。访问 [文案调试](http://127.0.0.1:4750/edit/) 和 [本地发布页](http://127.0.0.1:4750/Mizore-Player/)。普通开发与生产构建均不会启用编辑器的写入接口。

点击预览中的文字或在右侧搜索，修改后按 Ctrl+S 保存到 `src/mizore/copy.json`。关闭「点选文字」可测试正常交互。文案支持纯文本和换行。`{版本}` 与 `{大小}` 会替换为当前版本和安装包的 MiB 数值。更新安装包时同步修改 `src/mizore/release.ts` 里的版本号，校验值随构建重新计算。

本地保存不会触发发布。发布前先核对最新文案与各尺寸的实际页面，并等站点所有者确认。

## GitHub Pages 发布

在 main 分支维护 Astro 源码。GitHub Pages 从 gh-pages 分支根目录发布，两个分支保留共同的旧站历史。单独推送 main 不会改变线上网站。

发布前先构建并预览。使用全新的临时目录检出 gh-pages 分支，令该分支的文件与 dist 完全一致（包括 .nojekyll，保留 Git 元数据），检查差异后提交并正常推送 gh-pages。不要将源码或开发工具复制到发布目录。
