# Paketfix architecture asset

`paketfix-architecture.mmd` is the editable source. `mermaid.config.json` sets compact
spacing, SVG text labels and an embedded dark palette. The image inherits the host
page's `color-scheme`; there is no Mermaid runtime dependency.

Using the existing offline Mermaid CLI (12.2.0, Mermaid 12.3.0), regenerate with:

```sh
/home/hussam/.local/share/opencode-mermaid/node_modules/.bin/mmdc -i docs/design/diagrams/paketfix-architecture.mmd -o public/projects/paketfix/diagrams/architecture.svg -c docs/design/diagrams/mermaid.config.json -b transparent
node tooling/diagrams/finalize-paketfix-svg.mjs
```

The final step lets the SVG's embedded dark styles override generated inline colors.
Keep Chromium's sandbox enabled. No package installation is required in this workspace.
