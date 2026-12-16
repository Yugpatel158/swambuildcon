import React from "react";

const ProjectStatusBadge = ({ status }) => {
  if (status === "ongoing") {
    return (
      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] bg-navy-950/80 backdrop-blur-md text-white border border-gold-300/35 shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-gold-300 shadow-[0_0_8px_rgba(207,220,235,0.9)]" />
        Ongoing Project
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] bg-navy-950/80 backdrop-blur-md text-gold-200 border border-gold-400/35 shadow-lg">
      <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_8px_rgba(168,191,214,0.85)]" />
      Completed Landmark
    </span>
  );
};

export default ProjectStatusBadge;
