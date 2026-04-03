import React from "react";

const ProgressionCard = ({ title, steps }) => {
  return (
    <div className="lg:col-span-3 bg-neutral-950/40 backdrop-blur-2xl shadow-2xl p-8 rounded-3xl border border-white/10">
      <h2 className="text-3xl font-bold text-white mb-6">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="space-y-3">
            <h3 className={`text-xl font-semibold ${index === steps.length - 1 ? "text-white" : "text-neutral-200"}`}>
              {step.title}
            </h3>
            <p className={`${index === steps.length - 1 ? "text-neutral-300" : "text-neutral-400"}`}>
              {step.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressionCard;
