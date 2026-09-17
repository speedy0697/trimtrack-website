/**
 * Generates the standalone legal pages from markdown into `public/`.
 *
 * The privacy policy and terms are long documents that must stay legally
 * accurate, so markdown in `content/` is the single source of truth and the
 * HTML is derived — never hand-edited. Vite copies `public/` verbatim, so the
 * output needs no routing and no React.
 *
 * Run via the `prebuild` script; `npm run build` picks it up automatically.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PAGES = [
    {
        slug: 'support',
        source: 'content/support.md',
        title: 'Support — TrimTrack',
        heading: 'Support',
        description:
            'Get help with TrimTrack — contact details, frequently asked questions, subscriptions, and account deletion.',
    },
    {
        slug: 'privacy',
        source: 'content/privacy.md',
        title: 'Privacy Policy — TrimTrack',
        heading: 'Privacy Policy',
        description:
            "How TrimTrack collects, uses, stores, and deletes your data, including photos processed by the AI Stylist.",
    },
    {
        slug: 'terms',
        source: 'content/terms.md',
        title: 'Terms of Service — TrimTrack',
        heading: 'Terms of Service',
        description: 'The terms you agree to when you download or use TrimTrack.',
    },
];

/** Keeps the site's saved theme choice consistent across static pages. */
const THEME_SCRIPT = `(() => {
        try {
          const saved = localStorage.getItem("trimtrack-theme");
          document.documentElement.dataset.theme =
            saved === "light" || saved === "dark"
              ? saved
              : window.matchMedia("(prefers-color-scheme: light)").matches
                ? "light"
                : "dark";
        } catch {
          document.documentElement.dataset.theme = "dark";
        }
      })();`;

/**
 * The markdown was authored for a single-page site, so cross-references are
 * in-page anchors and absolute GitHub Pages URLs. Rewrite them for the split
 * routes this script emits.
 */
function rewriteLinks(markdown) {
    return markdown
        .replaceAll('https://speedy0697.github.io/trimtrack-support/delete-account', '/delete-account')
        .replaceAll('https://speedy0697.github.io/trimtrack-support/', '/')
        .replaceAll('](#face--photo-data)', '](#face-photo-data)');
}

/**
 * marked v18 dropped built-in heading IDs, so in-page anchors would break.
 * Post-processing the rendered HTML keeps this independent of renderer API
 * churn across marked versions.
 */
function addHeadingIds(html) {
    const used = new Set();
    return html.replace(/<(h[2-6])>([\s\S]*?)<\/\1>/g, (whole, tag, inner) => {
        const text = inner.replace(/<[^>]+>/g, '');
        let slug = text
            .toLowerCase()
            .replace(/&amp;/g, '')
            .replace(/[^\w\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-');
        if (!slug) return whole;
        let unique = slug;
        let n = 1;
        while (used.has(unique)) unique = `${slug}-${n++}`;
        used.add(unique);
        return `<${tag} id="${unique}">${inner}</${tag}>`;
    });
}

function shell({ title, description, heading, body }) {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="icon" href="/trimtrack-icon.png">
<link rel="apple-touch-icon" href="/trimtrack-icon.png">
<link rel="stylesheet" href="/legal.css">
<script>${THEME_SCRIPT}</script>
</head>
<body>
<main class="legal">
  <p class="legal-back"><a href="/">← TrimTrack</a></p>
  <h1>${heading}</h1>
${body}
  <footer class="legal-footer">
    <p><a href="/">Home</a> · <a href="/support">Support</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/delete-account">Delete account</a></p>
    <p>Questions? <a href="mailto:trimtrack.support@proton.me">trimtrack.support@proton.me</a></p>
  </footer>
</main>
</body>
</html>
`;
}

let written = 0;
for (const page of PAGES) {
    const markdown = fs.readFileSync(path.join(root, page.source), 'utf8');
    const body = addHeadingIds(marked.parse(rewriteLinks(markdown)));
    const outDir = path.join(root, 'public', page.slug);
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, 'index.html');
    fs.writeFileSync(outFile, shell({ ...page, body }));
    console.log(`[legal] ${page.source} -> public/${page.slug}/index.html (${fs.statSync(outFile).size} bytes)`);
    written += 1;
}
console.log(`[legal] generated ${written} page(s)`);
