import { PAGES, SITE_URL } from "../src/seo/pages.js";
import { getJson } from "./_backend.js";

/* The sitemap for Google, served at /sitemap.xml.
   New published articles and projects appear here without a redeploy. */
const entry = (path, updatedAt) => {
  const date = updatedAt ? `<lastmod>${new Date(updatedAt).toISOString()}</lastmod>` : "";
  return `  <url><loc>${SITE_URL}${path}</loc>${date}</url>`;
};

export default async function handler(req, res) {
  const [articles, projects] = await Promise.all([getJson("/articles?status=PUBLISHED"), getJson("/projects")]);

  const urls = [
    ...Object.keys(PAGES).filter((path) => !PAGES[path].canonical).map((path) => entry(path)),
    ...(articles || []).map((item) => entry(`/what-we-do/blog/${encodeURIComponent(item.slug || item.id)}`, item.updatedAt)),
    ...(projects || []).map((item) => entry(`/what-we-do/projects/list/${encodeURIComponent(item.slug || item.id)}`, item.updatedAt)),
  ];

  const complete = articles && projects;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", `public, s-maxage=${complete ? 3600 : 60}`);
  return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`);
}
