# HomePage-Next

**English** | [简体中文](README.zh-CN.md)

HomePage-Next is a static personal homepage built with Vue 3, TypeScript, and Vite. It’s a rewrite of [HomePage](https://github.com/xxynet/HomePage).

## Run locally

Tested with Node.js 24. From the project root, install the dependencies and start the development server.

```sh
npm ci
npm run dev
```

Press `Ctrl+C` to stop the server.

## Configuration

[src/config/index.ts](src/config/index.ts) combines the site settings. Edit the `tabs` array to reorder or remove tabs. Remove `profile` to hide the sidebar.

| File | What it controls |
| --- | --- |
| [site.ts](src/config/site.ts) | Page metadata, sound effects, and footer |
| [theme.ts](src/config/theme.ts) | Theme settings, icons, and tooltips for switching themes |
| [profile.ts](src/config/profile.ts) | Sidebar, greeting, social links, and contribution graph |
| [projects.ts](src/config/projects.ts) | Project card groups and skills graphic |
| [intro.ts](src/config/intro.ts) | Personal introduction, interests, and language proficiency |
| [blog.ts](src/config/blog.ts) | WordPress or RSS feed, display options, and labels |
| [faq.ts](src/config/faq.ts) | Questions and answers |

See [types/config.ts](src/types/config.ts) and [types/content.ts](src/types/content.ts) for field types. Store images and sounds in `public/` and reference them with relative paths such as `img/blog.svg`. Import built-in icons from [assets/icons](src/assets/icons). Use only trusted URLs.

Edit [themes.css](src/assets/styles/themes.css) for colors, `main.css` for shared styles, and `responsive.css` for responsive layouts. All three files are in the same directory.

| Field | Usage |
| --- | --- |
| `meta` | Set the page language, browser title, description, keywords, and favicon. |
| `profile` | Set the avatar, personal details, tags, and timeline. Omit this field to hide the sidebar. |
| `header` | Set the greeting, introductory lines, social links, and contribution graph. Omit `banner` to hide the graph. |
| `profile.countdown` | Set to `true` to show elapsed progress and time remaining for the current year, month and day in the visitor’s local time. Set to `false` or omit to hide. |
| `tabs` | Each tab has a `label` and `sections`. Navigation hides automatically when only one tab remains. |
| `footer` | Supply rich text or use an empty array to hide the footer. |
| `sounds` | Omit an individual sound to disable it, or use `{}` to disable all sounds. |
| `theme` | Set `enabled` to show or hide the theme button. Each entry in `actions` specifies the icon and tooltip for the theme the button switches to. Set `defaultMode` to `auto`, `light`, or `dark`. On page load, `auto` uses the local hour and the `nightStart` and `nightEnd` settings. A manual selection takes precedence and is stored in `localStorage` under `homepage-theme`. |

Each tab can combine `cards`, `image`, `article`, `blog`, and `faq` sections. Add the following object to any `sections` array.

```ts
{
  kind: 'cards',
  title: 'Tools',
  items: [
    { title: 'Example', description: 'My tool', href: 'https://example.org', image: 'img/home.svg' }
  ]
}
```

Rich text combines strings and objects, as in `['Hello ', { text: 'World', style: 'accent' }]`. Supported styles are `gradient`, `accent`, `badge`, and `highlight`. For links, use `{ text: 'Example', href: 'https://example.org' }`. Text is rendered as plain text.

### Blog sources

In [blog.ts](src/config/blog.ts), set `enabled` to `false` to hide the tab. Change `label` for the tab name and the section's `url` for the blog link. Choose one `source` in that section. When migrating from the previous configuration, replace `api` with `source` and reuse the endpoint as `source.url`.

```ts
source: { type: 'wordpress', url: 'https://example.org/wp-json/wp/v2/posts' },
// Or use an RSS or Atom feed
// source: { type: 'rss', url: 'https://example.org/atom.xml' },
```

The browser fetches the source directly. Cross-origin sources must allow requests from your homepage via CORS.

- **WordPress** loads one page per request. Expose the `X-WP-TotalPages` response header for pagination. Covers use featured images.
- **RSS / Atom** loads the feed once and paginates its entries locally. Only entries included in the feed are available. Covers come from media thumbnails, image enclosures, or images in the summary or content, when available.

- Customize `title`, `icon`, and `labels`. Keep `{page}` and `{total}` in the page counter. An empty `labels.visit` hides the blog link.
- Set `pageSize` (1–100), `showDate`, `showExcerpt`, `showCover`, and `openInNewTab`.
- Posts load when you open the tab or change pages. Set `timeoutMs` in milliseconds and `cacheDuration` in seconds (default 1800, 0 disables caching). If a refresh fails, the last saved copy of that page stays visible. Publishing a post requires no homepage rebuild.

## Deployment

### Fork and deploy to Vercel

1. [Fork HomePage-Next](https://github.com/xxynet/HomePage-Next/fork) to your GitHub account.
2. In your fork, edit [src/config/](src/config/) to replace the profile, avatar, links, projects, and site metadata with your own. Update any images in [public/](public/) and commit your changes to `main`.
3. Open [Vercel New Project](https://vercel.com/new), connect GitHub, and click **Import** next to your fork. If it is missing, grant Vercel access to the fork.
4. Check the build settings below, then click **Deploy**. Open the generated `.vercel.app` URL to review your site.

| Setting | Value |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

No environment variables are required. With `main` set as the production branch, Vercel automatically redeploys your site whenever you push or merge changes to `main` in your fork.

### Deploy to a static host

Run `npm run build` to check types and build the site. Use `npm run preview` to inspect the production build locally.

Deploy the contents of `dist/` to a static host at the site root or under a subdirectory with a trailing slash. Configuration is bundled at build time, so rebuild and redeploy after making changes.
