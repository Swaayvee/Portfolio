
const CompetenceCard = ({ title, icon, details, colorClass }) => {
  return (
    <div className="group relative flex flex-col gap-4 p-6 border border-neutral-700 rounded-2xl bg-neutral-900/40 hover:bg-neutral-800/60 transition-all duration-300 backdrop-blur-md">
      <div className={`absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none ${colorClass}`}></div>
      
      <div className="flex items-center gap-4">
        <span className="text-3xl p-3 bg-neutral-800 rounded-xl border border-neutral-700 shadow-inner">
          {icon}
        </span>
        <h3 className="text-2xl font-bold text-white tracking-tight">
          {title}
        </h3>
      </div>

      <div className="mt-2 space-y-3">
        <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider">Ce que j'y ai appris :</p>
        <ul className="grid grid-cols-1 gap-2">
          {details.map((detail, index) => (
            <li key={index} className="flex items-center gap-2 text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500"></span>
              {detail}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default CompetenceCard;
