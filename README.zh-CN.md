# HomePage-Next

[English](README.md) | **简体中文**

[HomePage](https://github.com/xxynet/HomePage) 重制版，使用 Vue 3、TypeScript 与 Vite 实现的静态个人主页

## 本地运行

已在 Node.js 24 下验证。在项目根目录执行以下命令，安装依赖并启动开发服务器。

```sh
npm ci
npm run dev
```

按 `Ctrl+C` 停止开发服务器。

## 配置

[src/config/index.ts](src/config/index.ts) 组装整站配置。修改 `tabs` 数组可调整标签页顺序或移除标签，移除 `profile` 属性可隐藏侧栏。各文件的职责如下。

| 文件 | 内容 |
| --- | --- |
| [site.ts](src/config/site.ts) | 元数据、音效、页脚 |
| [theme.ts](src/config/theme.ts) | 主题设置、目标主题图标和按钮提示文字 |
| [profile.ts](src/config/profile.ts) | 侧栏、欢迎语、社交链接和贡献图 |
| [projects.ts](src/config/projects.ts) | 项目卡片分组和技能图 |
| [intro.ts](src/config/intro.ts) | 个人介绍、兴趣和语言能力 |
| [blog.ts](src/config/blog.ts) | WordPress 或 RSS 文章源、显示选项和文案 |
| [faq.ts](src/config/faq.ts) | 常见问题与回答 |

字段类型见 [types/config.ts](src/types/config.ts) 和 [types/content.ts](src/types/content.ts)。可将图片和音效放在 `public/` 下，使用相对路径，例如 `img/blog.svg`。内置图标从 [assets/icons](src/assets/icons) 导入。仅使用可信链接。

配色在 [themes.css](src/assets/styles/themes.css) 中维护，通用样式与响应式规则分别见同目录的 `main.css` 和 `responsive.css`。

| 字段 | 用途 |
| --- | --- |
| `meta` | 页面语言、浏览器标题、描述、关键词和网站图标 |
| `profile` | 头像、资料、标签和时间线。移除此字段可隐藏侧栏 |
| `header` | 欢迎语、介绍行、社交链接和贡献图。删除 `banner` 可隐藏贡献图 |
| `profile.countdown` | 设为 `true` 在侧栏显示今年、本月和今天的已过进度与剩余时间，按访客本地时间自动更新。设为 `false` 或省略即可隐藏。 |
| `tabs` | 每项含 `label` 和 `sections`。仅剩一个标签时自动隐藏导航 |
| `footer` | 页脚富文本，设为空数组可隐藏 |
| `sounds` | 移除对应字段可关闭单个音效，设为 `{}` 可关闭全部音效 |
| `theme` | `enabled` 控制图标按钮是否显示，`actions` 按点击后切换到的主题配置图标和提示文字。`defaultMode` 可选 `auto`、`light`、`dark`。`auto` 在加载时按照本地小时和 `nightStart`、`nightEnd` 判断。手动选择保存在 `localStorage` 的 `homepage-theme`，优先于默认值 |

每个标签页可任意组合 `cards`、`image`、`article`、`blog` 和 `faq` 区块。以下对象可加入任意 `sections` 数组。

```ts
{
  kind: 'cards',
  title: 'Tools',
  items: [
    { title: 'Example', description: 'My tool', href: 'https://example.org', image: 'img/home.svg' }
  ]
}
```

富文本由普通字符串和对象组成。例如 `['Hello ', { text: 'World', style: 'accent' }]`。可用样式有 `gradient`、`accent`、`badge`、`highlight`。链接使用 `{ text: 'Example', href: 'https://example.org' }`。所有文本按纯文本渲染。

### 博客数据源

在 [blog.ts](src/config/blog.ts) 中将 `enabled` 设为 `false` 可隐藏标签页。修改 `label` 可更改标签名，区块中的 `url` 用于跳转到博客。每个区块选择一个 `source`。从旧配置迁移时，用 `source` 替换 `api`，将原接口地址填入 `source.url`。

```ts
source: { type: 'wordpress', url: 'https://example.org/wp-json/wp/v2/posts' },
// 或使用 RSS / Atom 订阅地址
// source: { type: 'rss', url: 'https://example.org/atom.xml' },
```

浏览器会直接请求数据源。跨域时，数据源需要通过 CORS 允许主页访问。

- **WordPress** 按页请求，需向浏览器公开 `X-WP-TotalPages` 响应头以支持分页。封面使用文章特色图片。
- **RSS / Atom** 一次加载订阅文件，在浏览器中分页。只能展示订阅文件包含的文章。封面依次取自媒体缩略图、图片附件、摘要或正文中的图片，没有图片时不显示封面。

- 修改 `title`、`icon` 和 `labels` 自定义标题、图标和文案。页码文案中请保留 `{page}` 和 `{total}`。将 `labels.visit` 留空可隐藏博客链接。
- 用 `pageSize` 设置每页篇数（1–100），用 `showDate`、`showExcerpt`、`showCover` 和 `openInNewTab` 控制日期、摘要、封面和新标签页打开方式。
- 打开标签页或翻页时加载文章。`timeoutMs` 为请求超时毫秒数，`cacheDuration` 为缓存秒数（默认 1800，设为 0 可禁用）。刷新失败时保留该页上次缓存的内容。发布文章后无需重新构建主页。

## 发布

### Fork 并部署到 Vercel

1. 将 [HomePage-Next](https://github.com/xxynet/HomePage-Next/fork) Fork 到自己的 GitHub 账号。
2. 在 Fork 的仓库中编辑 [src/config/](src/config/)，将个人资料、头像、链接、项目和网站元数据替换为自己的内容。按需替换 [public/](public/) 中的图片，并将改动提交到 `main`。
3. 打开 [Vercel 新建项目页面](https://vercel.com/new)，连接 GitHub，找到自己 Fork 的仓库并点击 **Import**。如果列表中没有该仓库，请授予 Vercel 访问该仓库的权限。
4. 核对下方构建设置，点击 **Deploy**。部署完成后，打开生成的 `.vercel.app` 网址查看主页。

| 设置项 | 值 |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

无需配置环境变量。将 `main` 设为生产分支后，每次向自己仓库的 `main` 推送或合并改动，Vercel 都会自动重新部署网站。

### 部署到静态服务器

执行 `npm run build` 进行类型检查和构建。使用 `npm run preview` 在本地预览生产版本。

将 `dist/` 目录中的内容部署到静态服务器的根路径或以斜杠结尾的子目录。配置会在构建时打包，修改后需重新构建并部署。
