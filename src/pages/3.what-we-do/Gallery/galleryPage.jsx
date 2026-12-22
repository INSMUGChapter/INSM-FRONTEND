import React from "react";
import GalleryHero from "./galleryHero";
import GalleryGrid from "./galleryGrid";
import useSEO from "../../../hooks/useSEO";

const Gallery = () => {
  useSEO();

  return (
    <main className="w-full min-h-screen bg-brand-white">
      <GalleryHero />
      <GalleryGrid />
    </main>
  );
};

export default Gallery;
