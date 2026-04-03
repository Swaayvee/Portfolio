import React from "react";

const SectionContainer = ({ children, id, className = "" }) => {
  return (
    <section
      id={id}
      className={`flex flex-col gap-6 p-8 border border-neutral-600 rounded-2xl bg-neutral-900/90 shadow-xl backdrop-blur-sm ${className}`}
    >
      {children}
    </section>
  );
};

export default SectionContainer;
