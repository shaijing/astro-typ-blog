# astro-typ-blog

The official [Astro blog starter](https://astro.build/themes/details/blog/), extended to publish
**[Typst](https://typst.app/)** documents alongside Markdown/MDX. `.typ` files are compiled to HTML
at build time via [`@isomtop/tyhtml-astro`](https://www.npmjs.com/package/@isomtop/tyhtml-astro)
(a Content Layer loader backed by the native Rust `@isomtop/tyhtml` engine), so Typst posts get
their own routes, show up in the post lists, and are included in the RSS feed — no extra runtime.

Features:

- ✅ Everything from the official starter: minimal styling, 100/100 Lighthouse, SEO + canonical URLs + Open Graph, sitemap, RSS
- ✅ Markdown & MDX support
- ✅ **Typst (`.typ`) support** — compiled to HTML at build time
- ✅ Typst math comes through as MathML; links, code, headings, etc. render natively
- ✅ Unified home page and feed that merge Markdown and Typst posts by date
- ✅ `draft: true` Typst posts are hidden from listings, routes, and RSS

## 🚀 Project Structure

```text
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── content/
│   │   ├── blog/              # Markdown & MDX posts  → /blog/<slug>/
│   │   └── typ/              # Typst posts (.typ)    → /typ/<slug>/
│   ├── layouts/
│   │   └── BlogPost.astro     # shared layout for both md and typ posts
│   ├── pages/
│   │   ├── index.astro        # home — merged list of all posts
│   │   ├── blog/index.astro   # markdown + typ post list
│   │   ├── typ/
│   │   │   ├── index.astro     # typst-only post list
│   │   │   └── [...slug].astro # typst post route
│   │   └── rss.xml.js          # RSS feed (md + typ merged)
│   └── content.config.ts       # `blog` and `typ` collections
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## ✍️ Authoring a Typst post

Add a `.typ` file under `src/content/typ/`. Each file declares its frontmatter in a `meta`
dictionary exposed through a `<meta>` label — the loader queries that label and validates it
against the `typ` collection schema in `src/content.config.ts`.

```typst
#let meta = (
  title: "Hello from Typst",
  description: "Optional summary used in lists and RSS.",
  pubDate: "2026-06-28",
  tags: ("intro", "typst"),
  draft: false,
)

#metadata(meta) <meta>

= First heading

Body content. Inline math $E = m c^2$ and display math both render as MathML:

$ sum_(k=1)^n k = (n (n+1)) / 2 $

See the #link("https://typst.app")[Typst docs] for the full language.
```

Schema (see `src/content.config.ts`):

| Field         | Type       | Required | Notes                                  |
| :------------ | :--------- | :------- | :------------------------------------- |
| `title`       | string     | yes      |                                        |
| `description` | string     | no       | shown in lists and RSS                 |
| `pubDate`     | date       | yes      | ISO string, coerced to `Date`          |
| `tags`        | string[]   | no       | defaults to `[]`                       |
| `draft`       | boolean    | no       | defaults to `false`; `true` hides post |

The compiled HTML is exposed as the entry `body` and rendered with `<Fragment set:html={post.body} />`
inside the shared `BlogPost` layout.

### How it's wired

The `typ` collection uses `typstLoader` in `src/content.config.ts`:

```ts
import { typstLoader } from '@isomtop/tyhtml-astro';

const typ = defineCollection({
  loader: typstLoader({
    base: './src/content/typ',
    compile: { pretty: true, bodyOnly: true, metadataLabel: 'meta' },
    silent: true,
  }),
  schema: z.object({ /* see table above */ }),
});
```

`bodyOnly: true` strips the `<!DOCTYPE>`/`<html>`/`<body>` wrapper so the output drops cleanly into
the layout. `metadataLabel: 'meta'` must match the `<meta>` label in your `.typ` files. See the
[`@isomtop/tyhtml-astro` README](https://www.npmjs.com/package/@isomtop/tyhtml-astro) for all
loader options (including `engine.fontPaths` for custom fonts).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command            | Action                                           |
| :----------------- | :----------------------------------------------- |
| `bun install`      | Installs dependencies                            |
| `bun dev`          | Starts local dev server at `localhost:4321`      |
| `bun build`        | Build your production site to `./dist/`          |
| `bun preview`      | Preview your build locally, before deploying     |
| `bun astro ...`    | Run CLI commands like `astro add`, `astro check` |

> Typst posts are compiled during `dev` and `build`. Editing a `.typ` file triggers a recompile
> on save while the dev server is running.

## 👀 Want to learn more?

- [Astro documentation](https://docs.astro.build) · [Discord](https://astro.build/chat)
- [Typst documentation](https://typst.app/docs/)
- [`@isomtop/tyhtml-astro`](https://www.npmjs.com/package/@isomtop/tyhtml-astro) — the Content Layer loader
- [`@isomtop/tyhtml`](https://www.npmjs.com/package/@isomtop/tyhtml) — the native Typst → HTML engine

## Credit

Built on the official Astro blog starter, which is based on the lovely
[Bear Blog](https://github.com/HermanMartinus/bearblog/). Typst support via
[tyhtml](https://github.com/shaijing/tyhtml-astro).
