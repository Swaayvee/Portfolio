import React from "react";
import SectionContainer from "../atom/SectionContainer";
import IconBox from "../atom/IconBox";

const FuturProItem = ({ icon, colorVariant, title, children }) => (
  <div className="flex-1 space-y-4">
    <h3 className="text-xl font-semibold text-white flex items-center gap-2">
      <IconBox icon={icon} colorVariant={colorVariant} />
      {title}
    </h3>
    <p className="pl-2 border-l border-neutral-800 text-sm">
      {children}
    </p>
  </div>
);

const FuturPro = () => {
  return (
    <SectionContainer id="professionalProject">
      <h2 className="text-4xl font-bold bg-linear-to-r from-white to-neutral-400 bg-clip-text text-transparent pb-4 border-b border-neutral-800">
        Mes projets après le BUT
      </h2>

      <div className="flex flex-col md:flex-row gap-8 text-neutral-300 text-lg leading-relaxed">
        <FuturProItem icon="🏢" colorVariant="blue" title="Expertise en Entreprise">
          Dès l'obtention de mon diplôme, mon ambition première est d'intégrer une agence de développement ou une ESN spécialisée dans les <strong>innovations web</strong>. Je souhaite m'immerger dans des environnements de production exigeants pour perfectionner ma maîtrise du cycle de vie logiciel (parcours <strong>RACDV</strong>) et contribuer à des projets d'envergure. Mon intérêt particulier pour le développement Front-End et le design moderne me pousse à rechercher des défis où l'expérience utilisateur est primordiale.
        </FuturProItem>

        <FuturProItem icon="🚀" colorVariant="emerald" title="Freelance & Entrepreneuriat">
          En complément, je développe une activité de <strong>Freelance</strong> pour accompagner des porteurs de projets dans leur transition numérique. Cette démarche me permet de cultiver une polyvalence rare : de la relation client au déploiement technique, en passant par la gestion administrative. C'est pour moi un laboratoire idéal pour tester de nouvelles technologies et forger mon autonomie entrepreneuriale, avec l'idée de structurer un jour ma propre entité.
        </FuturProItem>
      </div>

      <div className="mt-4 p-6 rounded-xl bg-linear-to-r from-neutral-800/80 to-neutral-900/80 border border-neutral-700/50 text-center italic text-neutral-300 shadow-inner">
        "Mon ambition est de bâtir un parcours équilibré, alliant la rigueur méthodologique du monde de l'entreprise à la liberté créative de l'entrepreneuriat."
      </div>
    </SectionContainer>
  );
};

export default FuturPro;
