import React from "react";
import JoinAssignmentHero from "./joinAssigmentHero";
import Partners from "./partners";
import ROISection from "./roiSection";
import useSEO from "../../hooks/useSEO";

const JoinTheAssignment = () => {
  useSEO();

  return (
    <div className="min-h-screen">
      <JoinAssignmentHero />
      <Partners />
      <ROISection />
    </div>
  );
};

export default JoinTheAssignment;
