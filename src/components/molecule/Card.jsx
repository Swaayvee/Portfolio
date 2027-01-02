import Badge from "../atom/Badge";

const Card = ({ title, langage, framework, typeProjet, children }) => {
  const tech = framework ? `${langage} - ${framework}` : langage;
  const capitalizedType = typeProjet
    ? typeProjet.charAt(0).toUpperCase() + typeProjet.slice(1)
    : "";

  return (
    <div className="group w-full h-full flex flex-col items-start gap-4 border border-neutral-800 rounded-2xl bg-neutral-900/60 hover:border-neutral-600 hover:bg-neutral-900 transition-colors p-5">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="w-full flex-1 min-h-0 rounded-lg">
        <div className="w-full h-full overflow-y-auto flex flex-col">
          <div className="text-sm flex flex-col gap-y-2 px-3">
            <div className="text-base">
              <p>
                <strong>{tech}</strong>
              </p>
              {capitalizedType && (
                <div className="mt-2 text-start">
                  <Badge colorClass="bg-blue-500/10 text-blue-400 border-blue-500/20 text-[10px] tracking-[0.1em]">
                    {capitalizedType}
                  </Badge>
                </div>
              )}
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
