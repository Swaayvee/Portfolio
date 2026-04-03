import React from "react";
import SectionContainer from "../atom/SectionContainer";

const InfoSection = ({ title, icon, iconColorClass, children }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
      <span className={`material-symbols-outlined ${iconColorClass}`}>{icon}</span>
      {title}
    </h3>
    <div className="space-y-4 text-sm text-neutral-400">
      {children}
    </div>
  </div>
);

const TimelineItem = ({ title, colorClass, highlight = false }) => (
  <li className={`relative before:absolute before:-left-[21px] before:top-3 before:h-2 before:w-2 before:rounded-full ${colorClass}`}>
    <strong className={`text-sm ${highlight ? 'text-neutral-200' : 'text-neutral-200'}`}>{title}</strong>
  </li>
);

const APropos = () => {
  const imageProfile = "";

  return (
    <SectionContainer id="about">
      <h1 className="text-4xl font-bold bg-linear-to-r from-white to-neutral-400 bg-clip-text text-transparent pb-4 border-b border-neutral-800">
        A propos
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
        {imageProfile !== "" && (
          <div className="relative group shrink-0">
            <div className="absolute -inset-1 bg-linear-to-r from-neutral-600 to-neutral-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-square w-64 overflow-hidden rounded-full border-4 border-neutral-800 shadow-2xl">
              <div className="relative flex h-full w-full items-center justify-center">
                <img
                  src="/assets/photoProfile.jpg"
                  className="absolute inset-0 h-full w-full object-cover"
                  alt="photo de profile"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-6 text-neutral-300 leading-relaxed text-lg w-full">
          <p className="font-light italic text-white text-xl border-l-4 border-neutral-500 pl-4 py-1">
            "Futur développeur polyvalent, passionné par le développement web et le design."
          </p>

          <div className="space-y-6">
            <p>
              Je m'appelle <strong className="text-white">Arthur Touron</strong> et je suis actuellement étudiant en deuxième année de Bachelor Universitaire de Technologie (BUT) Informatique à Sète, au sein du parcours <strong className="text-white">RACDV</strong> (Réalisation d'Applications : Conception, Développement, Validation).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <InfoSection title="Traits de personnalité" icon="psychology" iconColorClass="text-blue-400">
                <p>
                  D'un naturel <strong className="text-neutral-200">autonome</strong> et <strong className="text-neutral-200">persévérant</strong>, j'aime décomposer les problèmes complexes pour en comprendre les mécanismes profonds. Cette approche analytique m'a permis d'appréhender de nouveaux frameworks, comme React ou Angular, en explorant leur documentation technique au-delà des simples tutoriels.
                </p>
                <p>
                  Ma <strong>discipline</strong> personnelle et mon sens de l'<strong>organisation</strong> me permettent de mener de front mes projets de SAÉ tout en approfondissant mes connaissances personnelles. Je sais <strong className="text-neutral-200">prioriser</strong> mes objectifs pour garantir la qualité et le respect des délais, des valeurs que je considère comme essentielles pour mon futur métier de développeur.
                </p>
              </InfoSection>

              <InfoSection title="Centres d'intérêt" icon="sports_basketball" iconColorClass="text-emerald-400">
                <p>
                  Passionné par la <strong>musique</strong> et adepte du <strong>basketball</strong> en loisir, j'apprécie les moments de détente qui demandent à la fois concentration et rythme.
                </p>
                <p>
                  Les <strong>jeux vidéo</strong> occupent également une place dans mon temps libre, m'ayant initialement ouvert les portes de l'informatique avant de laisser place à une passion plus concrète pour le développement.
                </p>
              </InfoSection>
            </div>

            <div>
              <p className="font-semibold text-white mb-2">Mon parcours académique :</p>
              <ul className="space-y-2 ml-4 relative border-l border-neutral-700 pl-4">
                <TimelineItem title="Bac général - Spécialités Mathématiques et NSI" colorClass="before:bg-neutral-500" />
                <TimelineItem title="BUT Informatique (2ème année) - IUT de Montpellier-Sète" colorClass="before:bg-neutral-200" highlight={true} />
              </ul>
            </div>

            <p className="text-sm md:text-base">
              Le choix du BUT Informatique s'est imposé par sa dimension concrète. La combinaison de la théorie classique et des <strong>SAE (Situation d'Apprentissage et d'Évaluation)</strong> m'offre un cadre idéal pour transformer des concepts abstraits en solutions logicielles tangibles et performantes.
            </p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
};

export default APropos;
