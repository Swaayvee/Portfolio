import Card from "./../components/molecule/Card";
import APropos from "../components/organism/APropos";
import FuturPro from "../components/organism/FuturPro";
import Link from "./../components/atom/Link";

const projects = [
  {
    title: "Apprentissage du COBOL",
    period: "Depuis novembre 2026 · En cours",
    langage: "COBOL",
    framework: "Projet personnel · Depuis novembre 2026",
    typeProjet: "Projet personnel · Depuis novembre 2026 · En cours",
    summary: "Découverte progressive du COBOL comme défi personnel autour d'un langage peu maîtrisé.",
    contexte: "J'ai commencé à apprendre le COBOL par curiosité et comme défi personnel. Le fait que peu de personnes le maîtrisent et qu'il existe un marché autour de cette technologie m'a donné envie de m'y intéresser.",
    description: "Je découvre actuellement les bases du langage et j'en suis aux conditions et aux structures de sélection de type SWITCH/CASE. L'objectif est de progresser étape par étape et, à terme, de pouvoir écrire et comprendre de petits programmes en COBOL. Ce projet est en cours : les notions et réalisations seront complétées au fil de mon apprentissage.",
    codeFile: "/assets/COBOL/operations.cob",
    link: {},
    images: { code: "/assets/Cobol/code-operation.png" },
    competences: ["Découverte de la syntaxe COBOL", "Écriture de conditions", "Utilisation de structures de sélection", "Apprentissage autonome d'un nouveau langage"],
    bilan: "Apprentissage en cours. La capture du programme commenté et le fichier source illustrent les notions déjà travaillées."
  },
  {
    title: "Stage — RelayFlow",
    langage: "JavaScript",
    framework: "Next.js, React, Tailwind CSS et MongoDB",
    typeProjet: "Stage · S4 · 24 juin – 19 août 2026",
    summary: "Conception et développement de RelayFlow, une application web de gestion et de suivi de livraisons e-commerce.",
    contexte: "Stage réalisé au LIRMM, dans l'équipe SLICE, du 24 juin au 19 août 2026. Le sujet initial portait sur l'automatisation d'un drone, puis le stage a été réorienté vers RelayFlow, une application web destinée à gérer le parcours d'une livraison, de sa création à la remise du colis au client. Les besoins ont été précisés progressivement avec le tuteur, en l'absence de cahier des charges complet.",
    description: "J'ai conçu et développé une application prenant en compte plusieurs rôles (commerçant, livreur, manager, super manager et client), différents modes d'attribution, le suivi public, la géolocalisation, le calcul d'itinéraires, les signalements, la messagerie et les notifications. J'ai également participé à la conception de l'architecture et du modèle de données ainsi qu'à la création d'une API REST destinée à une application métier externe. Une difficulté importante a été de sécuriser cette API : contrôler l'authentification, les rôles et les actions autorisées, et filtrer les données selon l'utilisateur. Le projet a été testé et déployé ; certaines limites et pistes de reprise sont documentées dans le rapport.",
    link: {},
    images: {
      main: "/assets/Stage-RelayFlow/page-commercant.png",
      other: "/assets/Stage-RelayFlow/suivi-public.png",
      code: "/assets/Stage-RelayFlow/code-statut-livraison.png",
    },
    competences: ["Analyse et formalisation progressive des besoins", "Conception d'architecture et de modèles de données", "Développement front-end avec React, Next.js et Tailwind CSS", "Développement d'API REST et logique métier", "Persistance avec MongoDB et MongoDB Atlas", "Tests, sécurité et gestion des rôles", "Cartographie et géolocalisation avec Leaflet, OpenStreetMap et OSRM"],
    bilan: "Ce stage a confirmé mon intérêt pour le développement. J'ai découvert le fonctionnement d'un laboratoire de recherche et le travail avec des délais courts : certaines modifications devaient être réalisées en un ou deux jours, parfois en reprenant une grande partie du site. Le contexte et les complications du stage ne représentent pas entièrement le fonctionnement habituel d'une entreprise, mais cette expérience m'a appris à m'adapter, à prioriser et à avancer sur un projet web complexe."
  },
  {
    title: "Site de l’Office du commerce",
    period: "S5 · 2026-2027",
    langage: "JavaScript et PHP",
    framework: "React, Symfony, PostgreSQL, Docker et Traefik",
    typeProjet: "SAÉ · S5 · En cours",
    summary: "Portail numérique pour orienter commerçants, artisans, porteurs de projet et communes vers les services de l'Office.",
    contexte: "SAÉ réalisée en équipe de cinq à l'IUT de Montpellier-Sète pour l'Office du Commerce et de l'Artisanat Hérault Méditerranée. Le portail doit centraliser l'accès aux dispositifs d'accompagnement, aux démarches d'installation, aux ressources, aux actualités, aux événements et aux demandes de contact.",
    description: "Le projet est en cours de réalisation. Le portail est conçu comme une porte d'entrée vers les services de l'Office, avec une navigation organisée selon les besoins des commerçants, artisans, porteurs de projet, communes et visiteurs. L'architecture sépare un front-end React d'une API REST Symfony en PHP ; les données sont gérées dans PostgreSQL. Docker sert à conteneuriser les services et Traefik est prévu comme reverse proxy. Le cahier des charges prend aussi en compte l'accessibilité, l'adaptation mobile, l'écoconception et la protection des données.",
    link: {},
    images: {},
    competences: ["Analyse d'un cahier des charges et des besoins d'un commanditaire", "Conception d'une architecture front-end et API", "Développement avec React et Symfony", "Modélisation et gestion de données avec PostgreSQL", "Conteneurisation avec Docker", "Travail en équipe et prise en compte des contraintes d'accessibilité et de RGPD"],
    bilan: "Projet en cours. Il me permet de travailler en équipe sur un portail destiné à un commanditaire réel, depuis l'analyse des besoins jusqu'à la conception et au développement d'une solution complète. Le bilan sera enrichi à mesure que le projet avance."
  },
  {
    title: "Portfolio",
    period: "S3 · En évolution",
    langage: "JavaScript et JSX",
    framework: "React et TailwindCSS",
    typeProjet: "Projet personnel · S3 · En évolution",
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
    period: "Juillet – août 2025",
    langage: "HTML,CSS et TypeScript",
    framework: "Angular",
    typeProjet: "Projet personnel · juillet – août 2025",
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
    period: "S3 · 2025-2026",
    langage: "HTML et PHP",
    framework: "TailwindCSS",
    typeProjet: "SAÉ · S3 · 2025-2026",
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
    period: "BUT 1 · S2",
    langage: "Java",
    framework: "JavaFX",
    typeProjet: "Projet scolaire · BUT 1 · S2",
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
      <section id="projects" className="mx-auto w-full max-w-7xl space-y-8 px-2">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">Sélection</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white">Mes projets</h2>
          <p className="text-neutral-400">Projets récents et réalisations précédentes, avec leur contexte et les technologies utilisées.</p>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
        {[...projects].sort((a, b) => {
          const order = ["Apprentissage du COBOL", "Site de l’Office du commerce", "Stage — RelayFlow", "Portfolio", "Co Vote", "To-do list", "Pokemon TCG"];
          return order.indexOf(a.title) - order.indexOf(b.title);
        }).map((project) => (
          <Link
            key={project.title}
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
      </section>
    </div>
  );
};

export default PageHome;
