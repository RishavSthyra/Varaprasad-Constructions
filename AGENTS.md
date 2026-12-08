# Project rules

- Preserve the original design, copy, URLs, form rules and interactions.
- Original source lives in the sibling `varaprasad_website_files` folder; do not edit it.
- Keep `.env.local` and `private/` confidential. Never log lead data or secrets.
- Run enquiry tests against mock Sheets and temporary CSV storage, never live leads.
- Use the installed Next.js docs at `node_modules/next/dist/docs/` before changing
  framework APIs. This project uses Next.js 16 App Router with two root layouts.
- Keep ordinary document navigation unless the animation/runtime lifecycle is
  explicitly migrated and tested for client-side routing.
- Verify with `npm test`, `npm run build`, and the browser suite.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
