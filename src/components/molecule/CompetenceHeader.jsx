import React from "react";
import Badge from "../atom/Badge";

const CompetenceHeader = ({ title, badgeText, description, infoText }) => {
  return (
    <header className="relative flex flex-col gap-6 text-center md:text-left">
      <div className="flex flex-col md:flex-row md:items-end gap-4">
        <h1 className="text-4xl md:text-6xl font-extrabold bg-linear-to-r from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent leading-tight">
          {title}
        </h1>
        {badgeText && <Badge>{badgeText}</Badge>}
      </div>

      <div className="max-w-3xl space-y-4">
        {description && (
          <p className="text-neutral-300 text-xl font-light leading-relaxed">
            {description}
          </p>
        )}
        {infoText && (
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-950/40 backdrop-blur-xl border border-white/10 text-neutral-400 shadow-2xl">
            <span className="material-symbols-outlined text-emerald-500 mt-1">info</span>
            <p className="text-sm md:text-base leading-relaxed">
              {infoText}
            </p>
          </div>
        )}
      </div>
    </header>
  );
};

export default CompetenceHeader;
