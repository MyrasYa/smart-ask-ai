import { copyFile, mkdir } from "node:fs/promises";

const assets = [
  ["node_modules/motion/dist/motion.js", "public/assets/vendor/motion.js"],
  ["node_modules/allo-font/fonts/webfonts/AlloVariable.woff2", "public/assets/fonts/allo-variable.woff2"],
  ["node_modules/glisse/dist/styles.css", "public/assets/vendor/glisse.css"],
  ["node_modules/lucide/dist/umd/lucide.min.js", "public/assets/vendor/lucide.min.js"],
  [
    "node_modules/marked/lib/marked.umd.js",
    "public/assets/vendor/marked.min.js",
  ],
  [
    "node_modules/@highlightjs/cdn-assets/highlight.min.js",
    "public/assets/vendor/highlight.min.js",
  ],
  [
    "node_modules/@highlightjs/cdn-assets/styles/monokai-sublime.min.css",
    "public/assets/vendor/monokai-sublime.min.css",
  ],
  [
    "node_modules/dompurify/dist/purify.min.js",
    "public/assets/vendor/purify.min.js",
  ],
];

await mkdir("public/assets/vendor", { recursive: true });
await Promise.all(assets.map(([source, target]) => copyFile(source, target)));
