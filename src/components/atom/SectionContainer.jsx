import React from "react";

const SectionContainer = ({ children, id, className = "" }) => {
  return (
    <section
      id={id}
      className={`flex flex-col gap-6 p-6 md:p-9 border border-neutral-800 rounded-2xl bg-neutral-900/50 ${className}`}
    >
      {children}
    </section>
  );
};

export default SectionContainer;
