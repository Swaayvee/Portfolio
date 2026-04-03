import React from "react";

const IconBox = ({ icon, colorVariant = "blue" }) => {
  const variants = {
    blue: "from-blue-500/20 to-purple-500/20",
    emerald: "from-emerald-500/20 to-teal-500/20",
    neutral: "from-neutral-700/20 to-neutral-500/20"
  };

  return (
    <span className={`p-1 bg-neutral-800 rounded bg-linear-to-br border border-neutral-700 ${variants[colorVariant] || variants.neutral}`}>
      {icon}
    </span>
  );
};

export default IconBox;
