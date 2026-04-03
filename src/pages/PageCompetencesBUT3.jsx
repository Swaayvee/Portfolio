
import CompetenceHeader from "../components/molecule/CompetenceHeader";
import ProgressionCard from "../components/molecule/ProgressionCard";
import CompetenceCard from "../components/molecule/CompetenceCard";

const PageCompetencesBUT3 = () => {
  const competencies = [
    {
      title: "Compétence 3 : Administrer des systèmes informatiques",
      icon: "🖥️",
      details: [
        "Déploiement de machines virtuelles interconnectées sur Hyper-V",
        "Hébergement et configuration de serveurs Web Apache",
        "Installation et gestion d'un serveur de versioning Git",
        "Configuration d'infrastructures réseaux virtualisées",
        "Conteneurisation de services et orchestration de stacks (Docker / Docker Compose)"
      ],
      colorClass: "bg-blue-600"
    },
    {
      title: "Compétence 4 : Gérer des données de l'information",
      icon: "🗄️",
      details: [
        "Normalisation avancée de bases de données (Formes normales FN1 à FN3)",
        "Modélisation conceptuelle à l'aide de l'outil Casey de Lobel",
        "Optimisation de schémas relationnels lors de la SAE S4",
        "Requêtage SQL et gestion de données via DBeaver (PostgreSQL)",
        "Administration de bases de données (Oracle, PostgreSQL)",
        "Garantie de l'intégrité et de la cohérence des données"
      ],
      colorClass: "bg-emerald-600"
    },
    {
      title: "Compétence 6 : Collaborer au sein d'une équipe",
      icon: "👥",
      details: [
        "Mise en œuvre de la méthode agile SCRUM (SAE Co-Vote)",
        "Planification et suivi des tâches sur Trello",
        "Rythme de travail par Sprints et réunions de rétrospective",
        "Gestion d'une relation client avec un professeur référent",
        "Utilisation intensive de Git pour le travail collaboratif"
      ],
      colorClass: "bg-purple-600"
    },
  ];

  const progressionSteps = [
    {
      title: "BUT 1 / BUT 2 (Actuel)",
      content: "Période socle pour acquérir les bases en développement, systèmes, réseaux et bases de données."
    },
    {
      title: "BUT 3 (Année prochaine)",
      content: (
        <>
          Spécialisation <strong>RACDV</strong> : Focus sur le cycle de vie applicatif complet, de la conception à la validation.
        </>
      )
    }
  ];

  return (
    <div className="flex flex-col gap-12 p-4 md:p-8 max-w-7xl mx-auto animate-in fade-in duration-700 slide-in-from-bottom-5">
      <CompetenceHeader
        title="Référentiel de Compétences"
        badgeText="Niveau 2 Validé"
        description={(
          <>
            Mes deux premières années en <strong>BUT Informatique</strong> m'ont permis de consolider un socle technique complet sur l'ensemble du référentiel national.
          </>
        )}
        infoText={(
          <>
            En choisissant le parcours <strong className="text-neutral-200 uppercase tracking-tight">Réalisation d'Applications (RACDV)</strong> pour ma 3ème année, les trois compétences suivantes ne sont plus approfondies, marquant la fin de leur progression académique au profit de ma spécialisation.
          </>
        )}
      />

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {competencies.map((comp, index) => (
            <CompetenceCard
              key={index}
              title={comp.title}
              icon={comp.icon}
              details={comp.details}
              colorClass={comp.colorClass}
            />
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <ProgressionCard
          title="Ma progression en BUT Informatique"
          steps={progressionSteps}
        />
      </section>

      <div className="flex justify-center mt-8">
        <a
          href="/"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-100 text-neutral-900 font-bold hover:bg-neutral-300 transition-all duration-300"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Retour au reste du portfolio
        </a>
      </div>
    </div>
  );
};

export default PageCompetencesBUT3;
