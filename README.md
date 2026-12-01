# 盒饭档案馆

一个使用 Astro 和 Starlight 的中文个人博客与知识库。公开内容存放在 `src/content/docs/`，原始笔记可继续在自己的 Obsidian 仓库中维护。构建生成静态 HTML、资源和 Pagefind 搜索索引，可直接部署到 GitHub Pages。

## 本地开发

使用 Node.js 24 和 pnpm 11.25.0。本地验证环境是 Node.js 24.2.0，GitHub Actions 通过 `.node-version` 跟随 Node.js 24 的补丁版本。项目从 Starlight 0.43.2 的官方 `basics` 模板初始化，锁定 Astro 7.4.13、Starlight 0.43.2 和 Sharp 0.35.6。相关版本可在 `package.json` 和 `pnpm-lock.yaml` 中核对。 [官方模板](https://github.com/withastro/starlight/tree/054c13b/examples/basics) · [Starlight 起步指南](https://starlight.astro.build/getting-started/)

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

开发与预览默认使用 `http://localhost:4321/`，可按终端提示访问。构建产物位于 `dist/`，全文搜索需在构建后用 `pnpm preview` 测试。 [Starlight 搜索指南](https://starlight.astro.build/guides/site-search/)

## 目录与站点配置

| 位置 | 用途 |
| --- | --- |
| `src/content/docs/index.mdx` | 首页和栏目入口 |
| `src/content/docs/知识库/` | 按主题组织的笔记 |
| `src/content/docs/随笔/` | 个人随笔 |
| `src/content/docs/项目/` | 项目过程与复盘 |
| `src/content/docs/about.md` | 关于 |
| `src/assets/` | 由 Astro 处理的图片与站点 Logo |
| `src/assets/图片/` | 按主题分目录存放的文章图片 |
| `public/attachments/` | 随整个站点公开的附件 |
| `src/styles/reading.css` | 系统字体与浅色、深色主题强调色 |
| `astro.config.mjs` | 站名、语言、站点路径、Logo、GitHub 链接 |

首页的栏目入口在 `index.mdx` 中维护。侧边栏按 `src/content/docs/` 的文件树自动生成，阅读时显示当前栏目或其下的专题，例如 `知识库/计算机网络技术/`。章节默认折叠，正在阅读的章节会展开。新增专题时，可加入一个 `index.md` 作为专题导览，并在栏目导览中添加入口。`sidebar.order` 和 `sidebar.label` 可调整顺序和显示名称。Favicon 位于 `public/favicon.svg`。 [侧边栏指南](https://starlight.astro.build/guides/sidebar/) · [Front Matter 参考](https://starlight.astro.build/reference/frontmatter/)

桌面端可用顶栏两端的按钮分别展开或收起章节侧栏和页内目录，浏览器会记住各自的状态。窄屏使用 Starlight 的移动端菜单与页内目录。

## 导入与发布 Markdown

1. 从 Obsidian 选出需要公开的笔记和图片，复制到 `src/content/docs/` 的对应目录，并保留需要的子目录。将原始仓库和私人资料留在发布目录之外。
2. Markdown 和 MDX 都可以省略 YAML Front Matter。没有 `title` 时，站点会使用去掉扩展名的文件名作为页面和侧边栏标题，保留中文、大小写和空格。可用 `title` 自定义显示标题，例如给 `index.md` 设置栏目名称。`description` 用于网页元描述和链接分享摘要。正文中的 `##`、`###` 会生成默认的页内目录。
3. 根据预览中的实际 URL 检查跨页链接和标题锚点。保留普通相对图片链接，并用下文的方式放置公开下载文件。
4. 先运行 `pnpm build` 和 `pnpm preview`，检查文章、中文搜索、链接和附件，再核对 Git 中要发布的文件。页面被隐藏或标为草稿时，源文件仍可能出现在公共仓库。

```markdown
---
title: 命令行使用笔记
description: 记录常用命令及其使用场景。
---

## 常用命令

这里是正文。
```

- **文档链接**按发布后的路由计算。`index.md` 映射到所在目录。普通文章页带末尾 `/`，例如 `知识库/写作/Markdown 示例.md` 对应 `知识库/写作/markdown-示例/`。从这篇文章回到写作导览用 `[写作导览](../)`，从写作导览进入文章用 `[Markdown 示例](./markdown-示例/)`。标题锚点可用 `[图片与附件](#图片与附件)`。
- **图片链接**按源码中的 Markdown 文件位置计算。将文章图片放在 `src/assets/图片/<主题>/`，在 Markdown 中用 `![图片说明](相对路径)` 引用。例如 `04路由器及中继器.md` 中使用 `![中继器](../../../../../assets/图片/计算机网络技术/中继器.jpg)`。大图先压缩，并提供有意义的替代文本。
- **普通附件链接**按发布后的路由计算。将需公开的 PDF、文本或 ZIP 放入 `public/attachments/`，从 `知识库/写作/markdown-示例/` 可写 `[下载清单](<../../../attachments/发布检查清单.txt>)`。这种相对写法也适用于 GitHub 项目子路径。`public/` 中的文件会随站点发布。

## Obsidian 兼容情况

| 写法 | 首版处理方式 |
| --- | --- |
| YAML Front Matter、普通 Markdown 图片、表格、引用、列表、任务列表和代码块 | 使用 Astro 和 Starlight 原生处理 |
| 相对文档链接、标题锚点 | 使用带末尾 `/` 的发布 URL。Obsidian 的 `.md` 文档链接需在发布副本中改成页面路径 |
| `[[文章名称]]`、别名、反向链接、块引用 | 发布副本可用普通 Markdown 链接。站点目前没有反向链接索引 |
| `![[图片名称.png]]` | 发布副本可用 `![说明](./图片名称.png)` |
| `> [!NOTE]` 等 Obsidian Callout | 发布时可用普通引用或 Starlight 的 `:::note`、`:::tip`、`:::caution`、`:::danger` |
| `$...$` / `$$...$$` LaTeX | 本版未启用公式渲染 |
| Mermaid 围栏 | 可在发布副本中引用预先导出的静态图片 |
| `==高亮==` | 可在发布副本中使用 HTML `<mark>` 或标准 Markdown 强调 `**文字**` |
| `tags` 属性、`#标签` | 可在原笔记保留。站点未生成标签页或筛选，正文标签可作为文本搜索 |

导入已有笔记时只调整发布副本。批量导入前，可先抽查同名笔记、附件位置和标题锚点。若以后需要自动转换 Wikilink，必须明确同名笔记的路径解析规则。公式和 Mermaid 可按实际使用量评估构建时渲染。 [Obsidian 链接格式](https://obsidian.md/help/links) · [Starlight Markdown 指南](https://starlight.astro.build/guides/authoring-content/)

## GitHub Pages 部署

1. 将已核对的站点文件推送到自己的 GitHub 仓库。在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
2. 推送到 `main` 会运行 `Deploy to GitHub Pages`。也可以在 **Actions** 中手动运行。构建、锁文件安装、上传和部署各有独立步骤日志。
3. `actions/configure-pages` 提供站点 origin 和子路径。工作流传入 `PAGES_SITE` 和 `PAGES_BASE`。个人主页仓库 `<账号>.github.io` 使用根路径，普通仓库通常使用 `/<仓库名>/`。专题站若继承了主页仓库的自定义域名，仍以 Pages 返回的实际子路径为准。

本地默认使用 `https://example.invalid` 作为站点占位域名，`base` 默认为 `/`。可复制 `.env.example` 为 `.env`，填写测试地址、子路径和可选的 `GITHUB_PROFILE_URL`，然后重新构建和预览。在 GitHub Actions 中，GitHub 图标默认指向仓库所有者的主页。可在 **Settings → Secrets and variables → Actions → Variables** 设置 `GITHUB_PROFILE_URL` 覆盖默认值。 [Astro GitHub Pages 指南](https://docs.astro.build/en/guides/deploy/github/) · [Pages URL 输出定义](https://github.com/actions/configure-pages/blob/main/action.yml)

### 自定义域名

1. 可先在 GitHub 账号或组织中验证域名归属，再到仓库 **Settings → Pages → Custom domain** 填写域名。
2. 子域名可新增指向 `<账号>.github.io` 的 CNAME。顶级域名按 GitHub 文档设置 ALIAS、ANAME 或 A/AAAA 记录。通过 GitHub Actions 发布时，在 Pages 设置和 DNS 中配置即可。
3. 等待 DNS 生效，启用 **Enforce HTTPS**，再运行部署工作流。检查部署后的 canonical URL、站点地图和几篇文档的资源路径。 [GitHub 自定义域名指南](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## 升级与维护

升级前阅读 Astro 迁移指南和 Starlight 发布说明，核对候选 Starlight 的 `peerDependencies.astro` 及 Astro 的 Node.js 要求。保持 Astro 和 Starlight 的直接依赖版本明确，每次升级一起提交锁文件。用 `pnpm install --frozen-lockfile` 复查安装，再验证根路径、项目子路径、中文搜索和已发布链接。 [Astro 升级指南](https://docs.astro.build/en/upgrade-astro/) · [Starlight 发布说明](https://github.com/withastro/starlight/releases)

## 本地验证记录

- 锁文件安装通过。根路径 `/` 与项目路径 `/notes-preview/` 均生成 10 个静态页面（含 404）、Pagefind 中文索引和站点地图。两次构建均出现关于可选 `i18n` 集合及自定义 `404` 内容条目缺失的框架提示，内置中文界面和 404 页面可用。
- Chrome 在两种路径下各检查 44 个站内 URL 和锚点，覆盖 HTML、CSS、JavaScript、图片及附件。中文搜索、代码复制、侧栏折叠、三种主题设置和 390 px 移动端菜单通过。测试期间未发现请求失败、控制台错误或移动端横向溢出。
- 网站尚无目标 GitHub 仓库。工作流已做本地静态检查，首次实际发布仍需在目标仓库启用 GitHub Pages。

2026 年 12 月 1 日，使用 Lighthouse 13.6.0 和 Chrome 158 无头模式测试本地静态预览。首页取自根路径构建，文章页取自项目子路径构建。

| 页面 | 模式 | 性能 | 可访问性 | 最佳实践 | SEO | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 首页 | 移动端 | 100 | 100 | 100 | 100 | 0 |
| 首页 | 桌面端 | 100 | 100 | 100 | 100 | 0 |
| Markdown 示例 | 移动端 | 100 | 95 | 100 | 100 | 0 |
| Markdown 示例 | 桌面端 | 100 | 95 | 100 | 100 | 0 |

文章页的可访问性扣分来自 GFM 原生任务列表生成的禁用复选框缺少独立标签。此次本地测试的 HTML 和 JSON 原始报告位于 `.astro/qa/`（生成目录）。实际部署后的网络条件和内容规模会影响测量结果。
