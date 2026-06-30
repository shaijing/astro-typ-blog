#let meta = (
  title: "Hello from Typst in astro-typ-blog",
  description: "A first post compiled by tyhtml + Astro Content Layer.",
  pubDate: "2026-06-28",
  tags: ("intro", "tyhtml", "astro"),
  draft: false,
)

#metadata(meta) <meta>

= A typst post inside an existing markdown blog

This post sits next to the existing `#text(fill: red)[markdown]` posts in
`src/content/typ/`, compiled by *tyhtml*, surfaced through an Astro
Content Layer loader.

== Math + links + code

Inline math $E = m c^2$ and display math both come through as MathML:

$ sum_(k=1)^n k = (n (n+1)) / 2 $

See the #link("https://typst.app")[Typst docs] for the full language.
