# Adding a moment

Copy `content/templates/moment.mdx` into `content/moments/<slug>.mdx`. Each local MDX
file supplies its story and metadata; the index and detail routes discover it
automatically. No route or component changes are needed for a new story.

Required frontmatter: `title`, `slug` (lowercase words separated by hyphens),
`description`, `publishedAt` (YYYY-MM-DD or null for drafts), and `draft` (boolean).
Optional `cover` is a local asset path and requires a descriptive `coverAlt`.
Unknown fields, invalid dates and duplicate slugs fail validation. Never invent dates.

Use `##` headings within the story. Shared MDX components include `Figure`,
`ArchitectureDiagram`, `Callout`, `Video`, `Terminal` and technology badges.

```mdx
<Figure src="/moments/your-moment/photo.webp" alt="Describe the photo" caption="An optional caption." />
```

Store photos in `public/moments/<slug>/`. Use images you want to publish; preserve
useful alternative text. MDX is trusted local code, never submitted or remote content.

Drafts are previewable in development and have noindex metadata. To publish, supply
the actual publication date and set `draft: false`, then rebuild/deploy. Production
excludes drafts from listings and static routes. Unknown slugs return 404. Restart
the development server if a newly added route is not discovered immediately.

Experience and Education are intentionally concise pages using the owner's supplied
case studies. Add verified roles, dates or qualifications directly to their pages
when supplied; no employment dates or degree claims have been inferred.
