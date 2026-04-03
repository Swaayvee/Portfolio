import React from "react";

const Badge = ({ children, colorClass = "bg-blue-500/10 text-blue-400 border-blue-500/20" }) => {
  return (
    <span className={`inline-flex items-center px-4 py-1 rounded-full border text-sm font-bold tracking-widest uppercase ${colorClass}`}>
      {children}
    </span>
  );
};

export default Badge;
