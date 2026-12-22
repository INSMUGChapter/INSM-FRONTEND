/* --- SEO SETTINGS ---
   One place for every public page's title, description and share image.
   Used by the app, by the build (link previews) and by /api (sitemap, blog and project previews),
   so keep this file free of React and browser code. */

export const SITE_URL = "https://www.insmug.org";
export const SITE_NAME = "INSM Uganda";
export const ORG_NAME = "International Network for Single Mothers Uganda Chapter";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const DEFAULT_IMAGE = "/og/home.jpg";
export const IMAGE_ALT = `${ORG_NAME} logo`;

/* --- PAGES ---
   fullTitle: use the title as it is, without adding the site name
   canonical: the main address when several addresses show the same page */
export const PAGES = {
  "/": {
    title: "INSM Uganda | Empowering Single Mothers",
    fullTitle: true,
    description:
      "INSM Uganda empowers single mothers to become an economic force through cooperatives, financial literacy and vocational training.",
    image: "/og/home.jpg",
  },
  "/who-we-are": {
    title: "Who We Are",
    description:
      "Meet the team behind the International Network for Single Mothers Uganda Chapter, our story and our roadmap for economic dignity.",
    image: "/og/who-we-are.jpg",
  },
  "/who-we-are/our-story": {
    title: "Our Story",
    description:
      "How the International Network for Single Mothers Uganda Chapter began, and why we invest in the economic power of single mothers.",
    image: "/og/who-we-are.jpg",
    canonical: "/who-we-are",
  },
  "/who-we-are/our-team": {
    title: "Our Team",
    description:
      "Meet the people leading the International Network for Single Mothers Uganda Chapter.",
    image: "/og/who-we-are.jpg",
    canonical: "/who-we-are",
  },
  "/who-we-are/the-roadmap": {
    title: "The Roadmap",
    description:
      "See the INSM Uganda roadmap for growing the economic power of single mothers across the country.",
    image: "/og/who-we-are.jpg",
    canonical: "/who-we-are",
  },
  "/what-we-do": {
    title: "What We Do",
    description:
      "Discover our Three Ropes model for single mothers in Uganda: Financial Mastery, Vocational Mastery and Family Stability.",
    image: "/og/what-we-do.jpg",
  },
  "/what-we-do/projects": {
    title: "Our Projects",
    description:
      "Explore the community projects and cooperative groups INSM Uganda supports to help single mothers build lasting incomes.",
    image: "/og/projects.jpg",
  },
  "/what-we-do/projects/list": {
    title: "All Projects",
    description:
      "Browse INSM Uganda projects by category and funding status, and choose one to support.",
    image: "/og/projects.jpg",
  },
  "/what-we-do/gallery": {
    title: "Impact Gallery",
    description:
      "Photos of cooperative meetings, financial literacy training and community growth from INSM Uganda programs.",
    image: "/og/gallery.jpg",
  },
  "/what-we-do/blog": {
    title: "Stories and Insights",
    description:
      "Stories from the field, insights and updates from the International Network for Single Mothers Uganda Chapter.",
    image: "/og/blog.jpg",
  },
  "/how-to-help/partner-with-us": {
    title: "Partner With Us",
    description:
      "Invest in the economic dignity of single mothers in Uganda. Your contribution funds cooperatives and financial literacy.",
    image: "/og/partner-with-us.jpg",
  },
  "/how-to-help/join-the-assignment": {
    title: "Join the Assignment",
    description:
      "Join INSM Uganda as a Technical Mentor, Community Equipper or Corporate Ally and help empower single mothers.",
    image: "/og/join-the-assignment.jpg",
  },
  "/how-to-help/seed-portals": {
    title: "Seed Portals and the 1k Club",
    description:
      "Join the 1k Club or fund a Parish Seed Portal, two ways to back single mothers building cooperatives in Uganda.",
    image: "/og/seed-portals.jpg",
  },
  "/how-to-help/contact-us": {
    title: "Contact Us",
    description:
      "Talk to the INSM Uganda team about partnerships, technical mentorship or bringing our work to a new district.",
    image: "/og/contact-us.jpg",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description:
      "How the International Network for Single Mothers Uganda Chapter collects, uses and protects your personal data.",
  },
  "/terms-of-use": {
    title: "Terms of Use",
    description:
      "The terms for partners, mentors, equippers and visitors using the INSM Uganda website and services.",
  },
  "/ethical-conduct": {
    title: "Ethical Conduct",
    description:
      "The ethical and compliance standards that protect INSM Uganda members, partners and funds.",
  },
};

/* --- HELPERS --- */
export const absoluteUrl = (path) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`);

export const cleanPath = (path) => path.replace(/\/+$/, "") || "/";

// Shortens long text (e.g. an article excerpt) at a word, for descriptions
export const shorten = (text, max = 155) => {
  const clean = String(text || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 3).replace(/\s+\S*$/, "")}...`;
};

// ImageKit can crop photos to the share size; other addresses are left as they are
export const shareImage = (url) => {
  if (!url.startsWith("https://ik.imagekit.io/")) return url;
  const size = `tr=w-${OG_WIDTH},h-${OG_HEIGHT},fo-auto,f-jpg,q-80`;
  return `${url}${url.includes("?") ? "&" : "?"}${size}`;
};

// Full SEO details for an address. Overrides are for pages whose details come from the backend.
export const getSeo = (path, overrides = {}) => {
  const url = cleanPath(path);
  const page = { ...(PAGES[url] || PAGES["/"]), ...overrides };
  const fullTitle = page.fullTitle && !overrides.title;
  return {
    title: fullTitle ? page.title : `${page.title} | ${SITE_NAME}`,
    description: page.description,
    image: absoluteUrl(page.image || DEFAULT_IMAGE),
    imageAlt: page.imageAlt || IMAGE_ALT,
    url: absoluteUrl(url),
    canonical: absoluteUrl(page.canonical || url),
    type: page.type || "website",
  };
};

/* --- BLOG AND PROJECT DETAILS --- */
export const articleSeo = (article, apiUrl) => ({
  title: article.title,
  description: shorten(article.excerpt || article.content) || PAGES["/what-we-do/blog"].description,
  image: article.coverImageId ? `${apiUrl}/photos/${article.coverImageId}/view` : PAGES["/what-we-do/blog"].image,
  imageAlt: article.title,
  type: "article",
  canonical: `/what-we-do/blog/${article.slug || article.id}`,
});

export const projectSeo = (project, apiUrl) => {
  const cover = project.coverImage || "";
  return {
    title: project.location ? `${project.title}, ${project.location}` : project.title,
    description: shorten(project.description || project.story) || PAGES["/what-we-do/projects"].description,
    image: cover ? shareImage(cover.startsWith("/") ? `${apiUrl}${cover}` : cover) : PAGES["/what-we-do/projects"].image,
    imageAlt: project.title,
    canonical: `/what-we-do/projects/list/${project.slug || project.id}`,
  };
};
