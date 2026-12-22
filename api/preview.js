import { PAGES, getSeo, articleSeo, projectSeo } from "../src/seo/pages.js";
import { renderHead } from "../src/seo/tags.js";
import { API_URL, getJson } from "./_backend.js";

/* Link previews for single articles and projects.
   vercel.json sends only link preview bots here (WhatsApp, Facebook, X and so on).
   Visitors and search engines always get the normal site. */
const TYPES = {
  blog: { list: "/what-we-do/blog", endpoint: "/articles", toSeo: articleSeo, isPublic: (item) => item.status === "PUBLISHED" },
  project: { list: "/what-we-do/projects/list", endpoint: "/projects", toSeo: projectSeo, isPublic: () => true },
};

export default async function handler(req, res) {
  const type = TYPES[req.query.type];
  const id = String(req.query.id || "");
  if (!type || !id) return res.status(404).send("Not found");

  const item = await getJson(`${type.endpoint}/${encodeURIComponent(id)}`);
  const found = item && type.isPublic(item);
  // Missing or unreachable: fall back to the preview of the list page
  const seo = found
    ? getSeo(`${type.list}/${encodeURIComponent(id)}`, type.toSeo(item, API_URL))
    : getSeo(type.list, PAGES[type.list]);

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", found ? "public, s-maxage=600, stale-while-revalidate=86400" : "no-store");
  return res.status(200).send(`<!doctype html>
<html lang="en" prefix="og: https://ogp.me/ns#">
  <head>
    <meta charset="UTF-8" />
    ${renderHead(seo)}
  </head>
  <body></body>
</html>
`);
}
