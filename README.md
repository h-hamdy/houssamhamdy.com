# houssamhamdy.com

Houssam Hamdy’s personal engineering website, built with Next.js App Router, React, strict TypeScript, Tailwind CSS, and customized shadcn/ui components using Radix primitives.

The current milestone is a responsive visual foundation: Home, Writing, Projects, About, and Resume, with clearly labeled preliminary content. Source Serif 4, Inter, and JetBrains Mono sit on a warm paper canvas with navy text, burnt-orange accents, and a site-wide blueprint grid. Publishing, search, and dark mode are not implemented yet.

## Local development

Use Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Verification

```sh
npm run typecheck
npm run build
```

Run `npm start` to serve a completed production build. Google font assets are downloaded during the build by `next/font` and served locally by the application; the build requires access to the font provider.

Development and production builds use Next.js’s built-in Webpack mode because the initial environment restricts the internal port binding required by Turbopack.

## Organization

- `src/app`: routes, root layout, metadata, and global design tokens.
- `src/components/layout`: shared header, responsive navigation, container, footer, and page headings.
- `src/components/ui`: source-owned Button and Sheet, adapted from shadcn/ui’s MIT-licensed new-york components.
- `src/config/navigation.ts`: shared navigation entries.
- `src/lib/utils.ts`: class composition and Tailwind conflict resolution.

Semantic design tokens live in `src/app/globals.css`. The light theme is the current default; dark-mode interaction is deferred. The mobile Sheet uses Radix Dialog for focus management, Escape dismissal, and focus restoration, without an icon or animation dependency.

Pages use Server Components by default. Browser interactions will use small, focused Client Components as needed. Feature modules and shared UI will be introduced when implemented features require them.

The application targets Vercel. No deployment or external service configuration is included yet.

## Third-party attribution

Button and Sheet are customized from [shadcn/ui](https://github.com/shadcn-ui/ui), under the MIT License:

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Agent development environment

Repository-scoped instructions: [AGENTS.md](AGENTS.md). The authoritative Revision 3 text is available under [PERSONAL_WEBSITE_SPEC_V3.md](PERSONAL_WEBSITE_SPEC_V3.md); the originally misnamed V2 file is preserved. See [agent tooling setup](tooling/agents/README.md), [architecture](docs/architecture/README.md), [decisions](docs/decisions/README.md), and [design references](docs/design/references/README.md). Agent packages are isolated from the application package.
