import React from "react";
import useSEO from "../../../hooks/useSEO";
import SeedPortalsHero from "./components/SeedPortalsHero";
import TheEngines from "./components/TheEngines";
import StrategicConclusionCTA from "./components/StrategicConclusionCTA";

const SeedPortals = () => {
  useSEO();

  return (
    <div className="min-h-screen ">
      {/* 1. Hero Section matches DonateHero */}
      <SeedPortalsHero />

      {/* 2. Engines grid matches InvestmentTiers */}
      <TheEngines />

      {/* 3. CTA matches EmpowerAMotherToday */}
      <StrategicConclusionCTA />
    </div>
  );
};

export default SeedPortals;
