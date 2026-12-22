import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeo } from "../seo/pages";
import { metaTags } from "../seo/tags";

/* Keeps the page's title and meta tags right while visitors move around the site.
   Text for each page lives in src/seo/pages.js. Pass overrides only for pages
   whose details come from the backend (articles and projects). */
const useSEO = (overrides) => {
  const { pathname } = useLocation();
  const details = JSON.stringify(overrides || {});

  useEffect(() => {
    const seo = getSeo(pathname, JSON.parse(details));

    document.title = seo.title;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", seo.canonical);

    metaTags(seo).forEach(([attr, name, content]) => {
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!content) {
        element?.remove();
        return;
      }
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    });
  }, [pathname, details]);
};

export default useSEO;
