import Badge from "../atom/Badge";

const Card = ({ title, langage, framework, typeProjet, children }) => {
  const tech = framework ? `${langage} - ${framework}` : langage;
  const capitalizedType = typeProjet
    ? typeProjet.charAt(0).toUpperCase() + typeProjet.slice(1)
    : "";

  return (
    <div className="w-[max(350px,100dvw/4)] h-[max(350px,100dvw/4)] flex flex-col items-start justify-start gap-4 border border-neutral-600 rounded-2xl bg-neutral-900/90 backdrop-blur-sm hover:scale-[1.02] hover:border-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 opacity-90 hover:opacity-100 p-6 md:p-8">
      <h2 className="text-xl font-bold pl-4">{title}</h2>
      <div className="bg-neutral-800 w-full flex-1 min-h-0 rounded-lg p-2 py-3 no-scollbar">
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
