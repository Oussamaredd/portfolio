import { DEFAULT_LOCALE } from "../lib/portfolioLocale";

const githubUrl = "https://github.com/Oussamaredd";
const githubActivity = { username: "Oussamaredd", profileUrl: githubUrl };

const identity = {
  name: "Oussama Radouane",
  imageSrc: "/profile-images/oussama-cv.webp",
  email: "radouaneoussama998@gmail.com",
  socialLinks: [
    { label: "GitHub", icon: "github", href: githubUrl },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/oussama-radouane" },
  ],
};

const navigation = (labels) =>
  ["home", "about", "projects", "experience", "skills", "education", "github"].map((id, index) => ({
    href: `#${id}`,
    label: labels[index],
  }));

const ecoTrack = {
  title: "EcoTrack",
  cover: "/project-images/ecotrack-route.webp",
  demo: "https://ecotrack-jmj.pages.dev/",
  source: `${githubUrl}/EcoTrack`,
  docs: "https://oussamaredd.github.io/EcoTrack/",
  stack: ["React", "NestJS", "PostgreSQL", "Expo"],
};

const projects = {
  reviews: { title: "ReviewStream", repo: "ReviewStream", stack: "Kafka · Spark · Hive · FastAPI" },
  booking: { repo: "partage-et-vie-equipment-reservation", stack: "Symfony · Vue 3 · PHPUnit" },
  gallery: { repo: "PhotoSharingApplication", stack: "C# · ASP.NET MVC 5 · SQL Server" },
  banking: { repo: "algoan-playwright", stack: "TypeScript · Playwright · GitHub Actions" },
};

const skillTools = {
  application: "Laravel, NestJS, React, Vue, TypeScript, C#",
  data: "PostgreSQL, MySQL, Redis, Kafka, Spark",
  delivery: "Terraform, Ansible, Docker, Kubernetes, GitHub Actions",
  quality: "Playwright, PHPUnit, SonarQube, Prometheus, Grafana",
};

const portfolioContentByLocale = {
  en: {
    meta: {
      title: "Oussama Radouane | Full-stack Developer",
      description:
        "Explore Oussama Radouane’s full-stack and DevOps work, from Laravel booking APIs to automated infrastructure. Based in the Paris area.",
    },
    navItems: navigation([
      "Home",
      "Profile",
      "Selected work",
      "Experience",
      "Skills",
      "Education",
      "GitHub",
    ]),
    sectionTitles: {
      about: "Profile",
      projects: "Selected work",
      experience: "Experience",
      skills: "Technical skills",
      education: "Education & languages",
      github: "GitHub activity",
    },
    profile: {
      ...identity,
      role: "Full-stack developer",
      location: "Asnières-sur-Seine, France",
      status: "Available for work",
      cvLabel: "View CV",
      cvHref: "/CV_Oussama_Radouane_EN.pdf",
      emailLabel: "Email me",
    },
    about: {
      lead: "I build APIs",
      emphasis: "and infrastructure.",
      text: "At JoyatWork, I built Laravel booking services. At Articode, I automated deployments and set up monitoring for microservices.",
      metrics: [
        { value: "3 years", label: "in backend & DevOps" },
        { value: "−30%", label: "response time on selected APIs" },
        { value: "−40%", label: "infrastructure deployment time" },
      ],
    },
    featured: {
      ...ecoTrack,
      category: "Academic project · Urban logistics",
      summary:
        "Residents report full bins, managers plan routes, and field teams confirm pickups in this web and mobile prototype.",
      coverAlt:
        "An illustrated collection route winding through a miniature Parisian neighborhood at night.",
      demoLabel: "Open demo",
      sourceLabel: "Source code",
      detailsLabel: "See the product",
      docsLabel: "Technical documentation",
      imageLabel: "Open full-size image",
      views: [
        {
          src: "/project-images/ecotrack-dashboard.webp",
          title: "Manager dashboard",
          caption: "Reports, routes and collection zones in one planning view.",
        },
        {
          src: "/project-images/ecotrack-mobile.webp",
          title: "Citizen mobile app",
          caption: "Residents report a container and follow their report history.",
        },
      ],
    },
    projects: [
      {
        ...projects.reviews,
        category: "Data engineering",
        summary:
          "Brings historical and streaming product reviews into one table for a Vue analytics dashboard.",
      },
      {
        ...projects.booking,
        title: "Equipment booking",
        category: "Business applications",
        summary:
          "A reservation exercise for Partage et Vie that checks availability and rejects overlapping bookings.",
      },
      {
        ...projects.gallery,
        title: "Nature Gallery",
        category: "Web development",
        summary:
          "A photo-sharing application with uploads, search and a paginated gallery backed by SQL Server.",
      },
      {
        ...projects.banking,
        title: "Bank consent tests",
        category: "Test automation",
        summary:
          "Two Chromium scenarios cover consent and bank selection in the Algoan demo. Failure videos and traces help diagnose regressions.",
      },
    ],
    experiences: [
      {
        company: "JoyatWork",
        title: "Software Engineer",
        period: "Oct 2025 – Jan 2026",
        detail:
          "Built Laravel APIs for a B2B booking platform, with role-based access and MySQL migrations. Caching and query changes cut response times on selected endpoints by 30%.",
        tools: "Laravel · MySQL · GitHub Actions",
      },
      {
        company: "Articode",
        title: "Software Engineer",
        period: "Oct 2023 – Aug 2025",
        detail:
          "Worked on REST microservices and automated infrastructure provisioning with Terraform and Ansible, cutting deployment time by 40%. Added service monitoring with Prometheus and Grafana.",
        tools: "Terraform · Ansible · Kubernetes · Grafana",
      },
      {
        company: "Articode",
        title: "Augmented Reality Engineer",
        period: "Jun – Oct 2023",
        detail:
          "Coordinated a team of four interns building a WebGL application and documented implementation decisions for the handover.",
        tools: "WebGL · Technical documentation",
      },
      {
        company: "Fondation Zakoura Education",
        title: "Software Engineer",
        period: "Jul – Oct 2022",
        detail:
          "Developed .NET API endpoints and SQL queries for internal education tools and supported the teams using them.",
        tools: ".NET · SQL",
      },
    ],
    skills: [
      {
        title: "Applications",
        detail: "Build web interfaces and the APIs behind them.",
        tools: skillTools.application,
      },
      {
        title: "Data systems",
        detail: "Model transactional data, tune queries and process event streams.",
        tools: skillTools.data,
      },
      {
        title: "Delivery",
        detail: "Provision infrastructure and automate releases.",
        tools: skillTools.delivery,
      },
      {
        title: "Quality & monitoring",
        detail: "Test critical paths and make service behavior observable.",
        tools: skillTools.quality,
      },
    ],
    educationItems: [
      {
        school: "INGETIS",
        location: "Paris, France",
        period: "2025 – 2026",
        detail: "Master’s program in Software Architecture and Application Development",
      },
      {
        school: "EMSI",
        location: "Casablanca, Morocco",
        period: "2018 – 2023",
        detail: "Engineering degree in Computer Science and Networks (MIAGE)",
      },
    ],
    languages: "French and English (fluent) · Arabic (native)",
    githubActivity,
    ui: {
      brand: "Engineering portfolio",
      home: "Back to top",
      nav: "Portfolio sections",
      menu: "Menu",
      close: "Close",
      localeNav: "Language",
      skip: "Skip to content",
      social: "Professional profiles",
      languages: "Languages",
      moreProjects: "More projects",
      repoLabel: "View source on GitHub",
      projectCount: "projects",
      featuredLabel: "Featured project",
      contactTitle: "Get in touch",
      contactText: "For full-stack, backend and DevOps roles in the Paris area.",
      github: {
        idleTitle: "Contribution activity",
        idleDescription: "Browse my recent work on GitHub.",
        errorTitle: "Browse my contributions on GitHub.",
        profileLabel: "Open GitHub profile",
        legendLess: "Less",
        legendMore: "More",
        learnMoreLabel: "How GitHub counts contributions",
        learnMoreUrl:
          "https://docs.github.com/en/account-and-profile/concepts/contributions-visible-on-your-profile",
        yearSelectorAriaLabel: "Contribution years",
      },
    },
  },
  fr: {
    meta: {
      title: "Oussama Radouane | Développeur full stack",
      description:
        "Découvrez les projets full stack et DevOps d’Oussama Radouane, des API de réservation Laravel à l’automatisation d’infrastructure. Basé en Île-de-France.",
    },
    navItems: navigation([
      "Accueil",
      "Profil",
      "Projets",
      "Expérience",
      "Compétences",
      "Formation",
      "GitHub",
    ]),
    sectionTitles: {
      about: "Profil",
      projects: "Projets choisis",
      experience: "Expérience",
      skills: "Compétences techniques",
      education: "Formation et langues",
      github: "Activité GitHub",
    },
    profile: {
      ...identity,
      role: "Développeur full stack",
      location: "Asnières-sur-Seine, France",
      status: "Disponible dès maintenant",
      cvLabel: "Voir le CV",
      cvHref: "/CV_Oussama_Radouane_CDI.pdf",
      emailLabel: "M’écrire",
    },
    about: {
      lead: "Je crée des API",
      emphasis: "et leur infrastructure.",
      text: "Chez JoyatWork, j’ai développé des API de réservation en Laravel. Chez Articode, j’ai automatisé les déploiements et mis en place la supervision de microservices.",
      metrics: [
        { value: "3 ans", label: "en backend et DevOps" },
        { value: "−30 %", label: "de temps de réponse sur certaines API" },
        { value: "−40 %", label: "de temps de déploiement de l’infrastructure" },
      ],
    },
    featured: {
      ...ecoTrack,
      category: "Projet d’études · Logistique urbaine",
      summary:
        "Les habitants signalent les bacs pleins, les responsables planifient les tournées et les agents confirment les collectes dans ce prototype web et mobile.",
      coverAlt:
        "Illustration d’un itinéraire de collecte dans une maquette de quartier parisien, de nuit.",
      demoLabel: "Voir la démo",
      sourceLabel: "Code source",
      detailsLabel: "Voir l’application",
      docsLabel: "Documentation technique",
      imageLabel: "Ouvrir l’image en grand",
      views: [
        {
          src: "/project-images/ecotrack-dashboard.webp",
          title: "Tableau de bord",
          caption: "Les signalements, tournées et zones de collecte réunis pour la planification.",
        },
        {
          src: "/project-images/ecotrack-mobile.webp",
          title: "Application citoyenne",
          caption: "Les habitants signalent un bac et retrouvent l’historique de leurs demandes.",
        },
      ],
    },
    projects: [
      {
        ...projects.reviews,
        category: "Ingénierie des données",
        summary:
          "Réunit avis historiques et avis en temps réel dans une même table pour alimenter un tableau de bord Vue.",
      },
      {
        ...projects.booking,
        title: "Réservation de matériel",
        category: "Applications métier",
        summary:
          "Un exercice pour Partage et Vie qui vérifie les disponibilités et refuse les réservations qui se chevauchent.",
      },
      {
        ...projects.gallery,
        title: "Nature Gallery",
        category: "Développement web",
        summary:
          "Une galerie photo avec ajout d’images, recherche, pagination et stockage dans SQL Server.",
      },
      {
        ...projects.banking,
        title: "Tests de consentement bancaire",
        category: "Tests automatisés",
        summary:
          "Deux scénarios Chromium couvrent le consentement et le choix de banque dans la démo Algoan. Les vidéos et traces facilitent le diagnostic des échecs.",
      },
    ],
    experiences: [
      {
        company: "JoyatWork",
        title: "Ingénieur logiciel",
        period: "Oct. 2025 – janv. 2026",
        detail:
          "Développement d’API Laravel pour une plateforme de réservation B2B, avec contrôle d’accès par rôles et migrations MySQL. Le cache et l’optimisation des requêtes ont réduit de 30 % le temps de réponse de certaines API.",
        tools: "Laravel · MySQL · GitHub Actions",
      },
      {
        company: "Articode",
        title: "Ingénieur logiciel",
        period: "Oct. 2023 – août 2025",
        detail:
          "Développement de microservices REST et automatisation du provisionnement avec Terraform et Ansible, réduisant de 40 % le temps de déploiement de l’infrastructure. Mise en place de la supervision avec Prometheus et Grafana.",
        tools: "Terraform · Ansible · Kubernetes · Grafana",
      },
      {
        company: "Articode",
        title: "Ingénieur en réalité augmentée",
        period: "Juin – oct. 2023",
        detail:
          "Coordination de quatre stagiaires pour développer une application WebGL et rédaction de la documentation technique pour la passation.",
        tools: "WebGL · Documentation technique",
      },
      {
        company: "Fondation Zakoura Education",
        title: "Ingénieur logiciel",
        period: "Juil. – oct. 2022",
        detail:
          "Développement d’API .NET et de requêtes SQL pour les outils éducatifs internes, avec un accompagnement technique des équipes.",
        tools: ".NET · SQL",
      },
    ],
    skills: [
      {
        title: "Applications",
        detail: "Développer des interfaces web et leurs API.",
        tools: skillTools.application,
      },
      {
        title: "Données",
        detail: "Modéliser les données, optimiser les requêtes et traiter les flux d’événements.",
        tools: skillTools.data,
      },
      {
        title: "Déploiement",
        detail: "Provisionner l’infrastructure et automatiser les mises en production.",
        tools: skillTools.delivery,
      },
      {
        title: "Qualité et supervision",
        detail: "Tester les parcours critiques et suivre le comportement des services.",
        tools: skillTools.quality,
      },
    ],
    educationItems: [
      {
        school: "INGETIS",
        location: "Paris, France",
        period: "2025 – 2026",
        detail: "Cursus de master en architecture et développement de logiciels et d’applications",
      },
      {
        school: "EMSI",
        location: "Casablanca, Maroc",
        period: "2018 – 2023",
        detail: "Diplôme d’ingénieur en informatique et réseaux (MIAGE)",
      },
    ],
    languages: "Français et anglais courants · Arabe, langue maternelle",
    githubActivity,
    ui: {
      brand: "Portfolio d’ingénieur",
      home: "Retour en haut",
      nav: "Rubriques du portfolio",
      menu: "Menu",
      close: "Fermer",
      localeNav: "Langue",
      skip: "Aller au contenu",
      social: "Profils professionnels",
      languages: "Langues",
      moreProjects: "Autres projets",
      repoLabel: "Voir le code sur GitHub",
      projectCount: "projets",
      featuredLabel: "Projet à découvrir",
      contactTitle: "Me contacter",
      contactText: "Pour un poste en développement full stack, backend ou DevOps en Île-de-France.",
      github: {
        idleTitle: "Contributions",
        idleDescription: "Retrouvez mes travaux récents sur GitHub.",
        errorTitle: "Retrouvez mes contributions sur GitHub.",
        profileLabel: "Ouvrir le profil GitHub",
        legendLess: "Moins",
        legendMore: "Plus",
        learnMoreLabel: "Comment GitHub compte les contributions",
        learnMoreUrl:
          "https://docs.github.com/en/account-and-profile/concepts/contributions-visible-on-your-profile",
        yearSelectorAriaLabel: "Années de contribution",
      },
    },
  },
};

export function getPortfolioContent(locale = DEFAULT_LOCALE) {
  return portfolioContentByLocale[locale] ?? portfolioContentByLocale[DEFAULT_LOCALE];
}
