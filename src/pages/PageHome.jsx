import Card from "./../components/molecule/Card";
import APropos from "../components/organism/APropos";
import FuturPro from "../components/organism/FuturPro";
import Link from "./../components/atom/Link";

const projects = [
  {
    title: "Livraison e-commerce",
    langage: "À préciser",
    framework: "À préciser",
    typeProjet: "Projet scolaire",
    summary: "Conception d'un système pour organiser le parcours des commandes, de leur préparation à leur livraison.",
    contexte: "Ce projet porte sur la mise en place d'un système de livraison associé à une activité de commerce en ligne. Il faut prendre en compte le parcours d'une commande après son achat : préparation, prise en charge, acheminement et remise au client. L'objectif est de rendre ces étapes compréhensibles et de faciliter leur suivi.",
    description: "La solution doit structurer les informations utiles au traitement d'une livraison et permettre de suivre l'évolution d'une commande. La réflexion couvre les différents acteurs concernés, les états possibles d'une livraison et la circulation des informations entre la commande et son acheminement. Les fonctionnalités finales, les choix techniques et les éventuelles interfaces seront ajoutés lorsque le périmètre du projet sera confirmé.",
    link: {},
    images: {},
    competences: ["Analyse d'un besoin métier", "Modélisation d'un processus", "Structuration des données liées aux commandes", "Conception d'une solution e-commerce", "Prise en compte du suivi utilisateur"],
    bilan: "Ce projet permet de travailler sur la traduction d'un besoin métier en étapes et informations concrètes. Le bilan sera complété après la réalisation, avec les choix retenus et les difficultés rencontrées."
  },
  {
    title: "Site de l’Office du commerce",
    langage: "À préciser",
    framework: "À préciser",
    typeProjet: "Projet scolaire",
    summary: "Création d'un site pour présenter l’Office du commerce et rendre ses informations plus accessibles.",
    contexte: "Ce projet consiste à concevoir un site web pour l’Office du commerce. Le site doit aider les visiteurs à comprendre le rôle de la structure et à trouver facilement les informations qu'elle souhaite communiquer. Le contenu doit être organisé en fonction des besoins du public et des objectifs de l'Office.",
    description: "Le travail comprend la réflexion sur l'arborescence, la hiérarchie des informations et la présentation des contenus. L'interface doit rester lisible et utilisable sur différents écrans, avec une navigation simple et des pages cohérentes entre elles. Le détail des fonctionnalités, la répartition du travail, les technologies utilisées et les contraintes du commanditaire restent à confirmer pour décrire précisément la réalisation.",
    link: {},
    images: {},
    competences: ["Analyse des besoins d'un commanditaire", "Organisation et hiérarchisation des contenus", "Conception d'une arborescence", "Conception d'une interface responsive", "Communication autour d'un projet web"],
    bilan: "Ce projet met l'accent sur la compréhension d'un besoin de communication et sa traduction en une structure de site claire. Le bilan sera complété avec les retours du commanditaire et les choix réalisés pendant le développement."
  },
  {
    title: "Portfolio",
    langage: "JavaScript et JSX",
    framework: "React et TailwindCSS",
    typeProjet: "Projet scolaire",
    summary:
      "Mon site personnel et vitrine de mes projets avec un système de navigation intuitif.",
    contexte:
      "Ce portfolio a été réalisé pour présenter mes compétences et mes projets. Il utilise React 19 et Tailwind CSS v4 qui sont, pour moi, des technologies assez nouvelles. Pour me présenter numériquement dans le milieu professionnel, j'ai décidé de créer ce portfolio. Il permet de montrer mes compétences en développement web acquises au cours de mes études.",
    description:
      "Le portfolio suivant est responsive et fonctionnel sur tous les appareils mais aussi sur tous les moteurs de recherche afin d'assurer une meilleure compatibilité. Ce projet m'a appris à réaliser un effet dit 'liquid glass' mais aussi à utiliser le framework Tailwind CSS pour créer un design moderne et élégant ainsi que la bibliothèque React pour créer des composants réutilisables. Avec l'utilisation de React, j'ai aussi la décomposition atomique (composant réutilisable) et la gestion d'état avec le hook useState().",
    link: {
      site: "/",
      code: "https://github.com/Swaayvee/Portfolio",
    },
    images: {
      main: "/assets/Portfolio/general-view.png",
      code: "/assets/Portfolio/atomic-structure.png",
      other: "/assets/Portfolio/responsive.png",
    },
    competences: [
      "Décomposition atomique des composants React",
      "Gestion d'état avec les Hooks (useState, useEffect)",
      "Stylisation avancée avec Tailwind CSS v4",
      "Optimisation du référencement (SEO)",
      "Responsive design et accessibilité"
    ],
    bilan: "Ce projet a été ma première immersion dans l'écosystème React. J'ai appris à structurer un projet de manière atomique pour garantir sa scalabilité et sa maintenance."
  },
  {
    title: "To-do list",
    langage: "HTML,CSS et TypeScript",
    framework: "Angular",
    typeProjet: "Projet personnel",
    summary:
      "Application de gestion de tâches simple et efficace avec un système de date et priorité.",
    contexte:
      "Lors des grandes vacances 2024-2025, j'ai décidé de créer une application de gestion de tâches simple et efficace avec un système de date et de priorité dont l'objectif était d'apprendre un framework web, Angular. To-do List était un projet fait seul dont le but était de mettre en pratique ce que j'avais appris.",
    description:
      "Ce projet utilise donc des composants Angular appelés ’component’. Pour cela j'ai créé une application web avec un système de stockage des informations avec la base de données 'Local Storage' permettant de stocker toutes les informations côté client. Il y a aussi un système de connexion avec Gmail, cependant je n'ai pas réussi à créer un compte dont toutes les informations liées à l'utilisateur étaient gardées en fonction de son e-mail.",
    link:{
      site: "https://to-do-project-angular.firebaseapp.com/",
    },
    images: {
      main: "/assets/To-Do-Angular/generalView.png",
      code: "/assets/To-Do-Angular/codeLocalStorageToDo.png",
      other: "/assets/To-Do-Angular/editTask.png",
    },
    competences: [
      "Développement de Single Page Application (SPA)",
      "Gestion du routage avec Angular Router",
      "Persistance des données via LocalStorage",
      "Typage fort avec TypeScript",
      "Intégration de services tiers (Firebase Auth)"
    ],
    bilan: "Développer cette application m'a permis de comprendre le cycle de vie des composants Angular et l'importance du typage rigoureux avec TypeScript pour éviter les bugs au moment de l'exécution."
  },
  {
    title: "Co Vote",
    langage: "HTML et PHP",
    framework: "TailwindCSS",
    typeProjet: "Projet scolaire",
    summary:
      "Plateforme de vote similaire à un réseau social permettant de donner son avis en votant.",
    contexte:
      "Ce projet a été réalisé lors du premier semestre de l'année 2025-2026 (BUT 2ᵉ année) dans le cadre d'une SAE. Elle a pour but de mettre en pratique les connaissances acquises en PHP vues durant le même semestre. Il a aussi comme but secondaire une relation client et développeur se matérialisant en groupes de 4 à 5 personnes.",
    description:
      "Le sujet était une application web permettant de voter de différentes façons (avec différents types de vote). Pour cela on utilisait la structure MVC pour l'architecture et la méthode de travail SCRUM (méthode agile) pour l'équipe. Afin de stocker toutes les informations et de synchroniser toutes les instances de l'application, il fallait stocker toutes les données. On a donc utilisé PHP MyAdmin, qui est un système de gestion de base de données. Pour réaliser celui-ci, il fallait se coordonner pour une meilleure productivité.",
    link: {
      site: "https://webinfo.iutmontp.univ-montp2.fr/~philippote/sae3a-base/web/controleurFrontal.php",
      code: "https://gitlabinfo.iutmontp.univ-montp2.fr/sae3a/projets/lebalchm-nerrande-tourona-philippote/sae3a-base"
    },
    images: {
      main: "/assets/Co-Vote/generalView.png",
      other: "/assets/Co-Vote/configurationQuestion.png",
      code: "/assets/Co-Vote/codeFonctionAntiInjectionSQL.png"
    },
    competences: [
      "Architecture logicielle Pattern MVC",
      "Programmation Orientée Objet (POO) en PHP",
      "Sécurisation des requêtes (Blindage SQL)",
      "Gestion de base de données relationnelle (MySQL)",
      "Collaboration d'équipe en méthode Agile (SCRUM)"
    ],
    bilan: "Ce projet m'a permis de comprendre l'importance d'une architecture MVC propre pour séparer les données des vues, facilitant la maintenance d'une application complexe."
  },
  {
    title: "Pokemon TCG",
    langage: "Java",
    framework: "JavaFX",
    typeProjet: "Projet scolaire",
    summary:
      "Simulation interactive du jeu de cartes Pokémon avec interface graphique et gestion des combats.",
    contexte:
      "Réalisé au second semestre de BUT 1, ce projet s'est déroulé en deux phases distinctes : une première phase dédiée exclusivement au co-développement de la logique métier (moteur de jeu via parsing d'actions textuelles) et une seconde phase consacrée uniquement à la réalisation de l'interface graphique en JavaFX.",
    description:
      "L'application permet de simuler une partie complète entre deux joueurs. Lors de la phase 1, j'ai co-implémenté le moteur de jeu en respectant strictement les règles du TCG Pokemon. La phase 2 a consisté à concevoir une interface JavaFX dynamique capable de s'interfacer avec cette logique métier pré-existante. Ce projet a été un exercice majeur sur la séparation des responsabilités et le découplage entre le moteur de calcul et l'affichage utilisateur.",
    link: {
      code: [
        { label: "Moteur de jeu (Java)", url: "#" },
        { label: "Interface (JavaFX)", url: "#" }
      ]
    },
    images: {
      main: "/assets/PokemonTCG/main-screen.png",
      code: "/assets/PokemonTCG/code-logic.png",
      other: "/assets/PokemonTCG/diagramme_classes_squelette.png"
    },
    competences: [
      "Implémentation de règles métier complexes en Java",
      "Conception d'interfaces graphiques (IHM) avec JavaFX",
      "Séparation entre la logique du jeu et l'interface graphique",
      "Gestion d'états complexes et effets de cartes avancés",
      "Analyse et compréhension d'un code métier pré-existant"
    ],
    bilan: "Ce projet m'a appris à interfacer une UI moderne avec un moteur logique rigoureux. J'ai compris comment structurer mon code pour que chaque partie garde sa responsabilité propre."
  },
];




const PageHome = () => {
  return (
    <div className="flex flex-col gap-20 p-4 pb-10">
      <APropos />
      <FuturPro />
      <div
        className="flex flex-row flex-wrap items-center justify-around gap-y-20 gap-x-10"
        id="projects"
      >
        {projects.map((project, index) => (
          <Link
            key={index}
            to={`/project/${project.title.toLowerCase().replace(/\s+/g, "-")}`}
            state={{ ...project }}
          >
            <Card
              title={project.title}
              langage={project.langage}
              framework={project.framework}
              typeProjet={project.typeProjet}
            >
              <p className="text-neutral-400 mt-2">{project.summary}</p>
              {project.images.main && (
                <img
                  src={project.images.main}
                  alt="Aperçu"
                  className="w-full h-40 object-cover rounded-lg mt-4 border border-neutral-700"
                />
              )}
            </Card>
          </Link>
        ))}
      </div>
      <div className="flex justify-center">
        <a
          href="/assets/cv.pdf"
          download="CV_Touron_Arthur.pdf"
          className="flex items-center gap-1 border border-white p-2 rounded-lg hover:bg-white hover:text-neutral-950 transition-all duration-750"
        >
          Télécharger mon CV
        </a>
      </div>
    </div>
  );
};

export default PageHome;
