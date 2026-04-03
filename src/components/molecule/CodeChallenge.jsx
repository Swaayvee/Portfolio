import React from "react";

const CodeChallenge = ({ title, description, code }) => {
  return (
    <div className="bg-neutral-900/40 border border-neutral-800 rounded-3xl overflow-hidden backdrop-blur-xl transition-all hover:bg-neutral-900/60 group shadow-2xl">
      <div className="p-6 md:p-8 border-b border-neutral-800/50">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-emerald-400 transition-colors tracking-tight">
            {title}
          </h3>
        </div>
        <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
          {description}
        </p>
      </div>
      <div className="bg-neutral-950/80 p-5 md:p-7 font-mono text-xs md:text-sm overflow-x-auto relative">
        <div className="absolute top-4 right-4 flex gap-1.5 opacity-30">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
        </div>
        <pre className="text-neutral-300 leading-relaxed custom-scrollbar">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};

export default CodeChallenge;
