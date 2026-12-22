import fs from "node:fs";
import path from "node:path";
import { PAGES, getSeo } from "../src/seo/pages.js";
import { renderHead } from "../src/seo/tags.js";

/* WhatsApp, Facebook, LinkedIn and X do not run JavaScript, so they only see the HTML file.
   This writes one HTML file per public page, each with its own title, description and image. */
const START = "<!-- seo:start -->";
const END = "<!-- seo:end -->";

const withHead = (html, seo) => {
  const start = html.indexOf(START);
  const end = html.indexOf(END);
  if (start < 0 || end < 0) throw new Error("index.html is missing its seo:start and seo:end comments");
  return `${html.slice(0, start + START.length)}\n    ${renderHead(seo)}\n    ${html.slice(end)}`;
};

export default function seo() {
  let outDir;
  return {
    name: "insm-seo",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: (html) => withHead(html, getSeo("/")),
    writeBundle() {
      const html = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      Object.keys(PAGES)
        .filter((page) => page !== "/")
        .forEach((page) => {
          const folder = path.join(outDir, page);
          fs.mkdirSync(folder, { recursive: true });
          fs.writeFileSync(path.join(folder, "index.html"), withHead(html, getSeo(page)));
        });

      // Used for every other address (single articles, projects, portals). It names no main
      // address, so Google does not mistake those pages for copies of the home page.
      const shell = { ...getSeo("/"), url: null, canonical: null };
      fs.writeFileSync(path.join(outDir, "shell.html"), withHead(html, shell));
    },
  };
}
