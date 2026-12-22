import { SITE_NAME, OG_WIDTH, OG_HEIGHT } from "./pages.js";

const escapeHtml = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Every meta tag for a page, as [attribute, name, content]
export const metaTags = (seo) => {
  // Only our own share images have a known size
  const sized = seo.image.includes("/og/");
  return [
    ["name", "description", seo.description],
    ["property", "og:site_name", SITE_NAME],
    ["property", "og:locale", "en_UG"],
    ["property", "og:type", seo.type],
    ["property", "og:url", seo.url],
    ["property", "og:title", seo.title],
    ["property", "og:description", seo.description],
    ["property", "og:image", seo.image],
    ["property", "og:image:width", sized ? String(OG_WIDTH) : null],
    ["property", "og:image:height", sized ? String(OG_HEIGHT) : null],
    ["property", "og:image:alt", seo.imageAlt],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", seo.title],
    ["name", "twitter:description", seo.description],
    ["name", "twitter:image", seo.image],
    ["name", "twitter:image:alt", seo.imageAlt],
  ];
};

export const renderHead = (seo) =>
  [
    `<title>${escapeHtml(seo.title)}</title>`,
    ...(seo.canonical ? [`<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`] : []),
    ...metaTags(seo)
      .filter(([, , content]) => content)
      .map(([attr, name, content]) => `<meta ${attr}="${name}" content="${escapeHtml(content)}" />`),
  ].join("\n    ");
