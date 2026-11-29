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
  languages: ["JavaScript", "TypeScript", "Python", "C#"],
  development: ["React", "Node.js", "NestJS", "Express", "FastAPI", "Laravel", ".NET"],
  databases: ["PostgreSQL", "MySQL", "SQL Server"],
  cloud: ["Docker", "GitHub Actions", "GitLab CI/CD", "Terraform", "Azure"],
  quality: ["SonarQube", "Playwright", "Jest", "NUnit"],
  architecture: ["Microservices", "DDD", "OAuth2", "JWT", "RBAC"],
};

const certifications = [
  "AI Fluency: Frameworks & Foundations",
  "Claude with Google Cloud’s Vertex AI",
  "Claude with Amazon Bedrock",
];

const portfolioContentByLocale = {
  en: {
    meta: {
      title: "Oussama Radouane | Full-stack Developer",
      description:
        "Oussama Radouane, full-stack developer in the Paris area. Explore React and Laravel development, REST microservices, and Azure infrastructure automation.",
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
      status: "Available immediately",
      cvLabel: "View CV",
      cvHref: "/CV_Oussama_Radouane_EN.pdf",
      emailLabel: "Contact",
    },
    about: {
      lead: "I build APIs",
      emphasis: "and infrastructure.",
      text: "I connected a React frontend to a Laravel B2B platform at JoyatWork. At Articode, I built REST microservices and automated Azure provisioning with Terraform.",
      metrics: [
        { value: "3 years", label: "in backend & DevOps" },
        { value: "Azure", label: "provisioned with Terraform" },
        { value: "4 interns", label: "led on a WebGL project" },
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
        title: "Full-stack developer",
        period: "Oct 2025 – Jan 2026",
        work: [
          "Built a Laravel B2B platform with JWT authentication and role-based access.",
          "Designed the MySQL schema and connected the React frontend through asynchronous API calls.",
          "Automated the delivery pipeline with GitHub Actions to reduce regressions and deployment errors.",
        ],
        tools: ["Laravel", "React", "MySQL", "GitHub Actions"],
      },
      {
        company: "Articode",
        title: "Full-stack developer",
        period: "Oct 2023 – Aug 2025",
        work: [
          "Built REST microservices and added structured JSON logs and error handling to diagnose incidents.",
          "Versioned database migrations and optimized SQL queries.",
          "Integrated SonarQube into GitLab and automated tests with Playwright and Jest.",
          "Wrote Terraform scripts to provision Azure resources.",
        ],
        tools: ["Terraform", "Azure", "GitLab", "SonarQube", "Playwright", "Jest"],
      },
      {
        company: "Articode",
        title: "Augmented reality engineer",
        period: "Jun – Oct 2023",
        work: [
          "Developed an augmented reality web application using WebGL.",
          "Led a team of four interns and wrote the technical documentation.",
        ],
        tools: ["WebGL"],
      },
      {
        company: "Zakoura Education",
        title: "Full-stack developer",
        period: "Jul – Oct 2022",
        work: [
          "Developed and reviewed REST APIs in C# with ASP.NET Core.",
          "Wrote SQL queries and provided technical support to the internal team.",
        ],
        tools: ["C#", "ASP.NET Core", "SQL"],
      },
    ],
    skills: [
      {
        title: "Languages",
        tools: skillTools.languages,
        detail: "I used C# for Zakoura Education’s APIs and Python for ReviewStream.",
      },
      {
        title: "Frontend & backend",
        tools: skillTools.development,
        detail: "At JoyatWork, the React frontend called the Laravel API asynchronously.",
      },
      {
        title: "Databases",
        tools: skillTools.databases,
        detail: "I designed JoyatWork’s MySQL schema and optimized SQL queries at Articode.",
      },
      {
        title: "DevOps & cloud",
        tools: skillTools.cloud,
        detail:
          "I provisioned Azure resources with Terraform and automated JoyatWork’s delivery pipeline.",
      },
      {
        title: "Testing & quality",
        tools: skillTools.quality,
        detail:
          "At Articode, Playwright and Jest ran automated tests alongside SonarQube checks in GitLab.",
      },
      {
        title: "Architecture & security",
        tools: skillTools.architecture,
        detail: "I implemented JWT authentication and role-based access for a B2B platform.",
      },
    ],
    educationItems: [
      {
        school: "INGETIS",
        location: "Paris, France",
        period: "Sep 2025 – Jul 2026",
        detail: "Master’s in Software Architecture and Development",
      },
      {
        school: "EMSI",
        location: "Casablanca, Morocco",
        period: "Sep 2018 – Jul 2023",
        detail: "Master’s in Computer Engineering and Networks (MIAGE)",
      },
    ],
    languages: [
      ["French", "Fluent"],
      ["English", "Fluent"],
      ["Arabic", "Native"],
    ],
    certifications,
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
      contactText:
        "I’m looking for a permanent or fixed-term role in full-stack development, backend engineering or DevOps in the Paris area.",
      career: {
        title: "Career",
        roles: "Choose a role",
        skills: "Skills",
        education: "Education",
        certifications: "Certifications",
      },
      contact: {
        title: "Contact Oussama",
        email: "Email address",
        copy: "Copy address",
        copied: "Email address copied.",
        manual: "The address is selected. Use your device’s Copy command.",
        gmail: "Compose in Gmail",
        app: "Open email app",
      },
      github: {
        loading: "Loading GitHub activity…",
        error: "GitHub activity is temporarily unavailable.",
        retry: "Try again",
        profile: "GitHub profile",
        period: "Period",
        rolling: "Last 12 months",
        months: "By month",
        days: "By day",
        view: "Activity view",
        total: "Contributions",
        active: "Active days",
        scale: "Contributions per day",
        pickDay: "Look up a day",
        monthHelp: "Select a month to jump to its busiest day.",
        source: "How GitHub counts contributions",
        dailyHelp:
          "Each square is one day. Select it to see the count, or use the arrow keys to explore.",
        noData: "No contribution days are available for this period.",
      },
    },
  },
  fr: {
    meta: {
      title: "Oussama Radouane | Développeur full stack",
      description:
        "Oussama Radouane, développeur full stack en Île-de-France. Découvrez mes projets React et Laravel, mes microservices REST et mon travail sur Azure.",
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
      emailLabel: "Contact",
    },
    about: {
      lead: "Je crée des API",
      emphasis: "et leur infrastructure.",
      text: "Chez JoyatWork, j’ai relié un frontend React à une plateforme B2B en Laravel. Chez Articode, j’ai développé des microservices REST et automatisé le provisionnement Azure avec Terraform.",
      metrics: [
        { value: "3 ans", label: "en backend et DevOps" },
        { value: "Azure", label: "provisionné avec Terraform" },
        { value: "4", label: "stagiaires encadrés sur un projet WebGL" },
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
        title: "Développeur full stack",
        period: "Oct. 2025 – janv. 2026",
        work: [
          "Développement d’une plateforme B2B en Laravel avec authentification JWT et gestion des accès par rôle (RBAC).",
          "Conception du schéma MySQL et intégration d’un frontend React avec des appels API asynchrones.",
          "Automatisation du pipeline de livraison avec GitHub Actions pour réduire les régressions et les erreurs de déploiement.",
        ],
        tools: ["Laravel", "React", "MySQL", "GitHub Actions"],
      },
      {
        company: "Articode",
        title: "Développeur full stack",
        period: "Oct. 2023 – août 2025",
        work: [
          "Développement de microservices REST, avec des logs JSON structurés et une gestion des erreurs pour diagnostiquer les incidents.",
          "Évolution des schémas de données avec des migrations versionnées et optimisation des requêtes SQL.",
          "Intégration de SonarQube dans GitLab et automatisation des tests avec Playwright et Jest.",
          "Écriture de scripts Terraform pour provisionner les ressources Azure.",
        ],
        tools: ["Terraform", "Azure", "GitLab", "SonarQube", "Playwright", "Jest"],
      },
      {
        company: "Articode",
        title: "Ingénieur en réalité augmentée",
        period: "Juin – oct. 2023",
        work: [
          "Développement d’une application web de réalité augmentée avec WebGL.",
          "Encadrement d’une équipe de quatre stagiaires et rédaction de la documentation technique.",
        ],
        tools: ["WebGL"],
      },
      {
        company: "Zakoura Education",
        title: "Développeur full stack",
        period: "Juil. – oct. 2022",
        work: [
          "Développement et revue d’API REST en C# avec ASP.NET Core.",
          "Écriture de requêtes SQL et assistance technique à l’équipe interne.",
        ],
        tools: ["C#", "ASP.NET Core", "SQL"],
      },
    ],
    skills: [
      {
        title: "Langages",
        tools: skillTools.languages,
        detail: "J’ai utilisé C# pour les API de Zakoura Education et Python pour ReviewStream.",
      },
      {
        title: "Frontend et backend",
        tools: skillTools.development,
        detail:
          "Chez JoyatWork, le frontend React communiquait avec l’API Laravel par des appels asynchrones.",
      },
      {
        title: "Bases de données",
        tools: skillTools.databases,
        detail:
          "J’ai conçu le schéma MySQL de JoyatWork et optimisé des requêtes SQL chez Articode.",
      },
      {
        title: "DevOps et cloud",
        tools: skillTools.cloud,
        detail:
          "J’ai provisionné des ressources Azure avec Terraform et automatisé les déploiements chez JoyatWork.",
      },
      {
        title: "Tests et qualité",
        tools: skillTools.quality,
        detail:
          "Chez Articode, les tests Playwright et Jest complétaient les contrôles SonarQube intégrés à GitLab.",
      },
      {
        title: "Architecture et sécurité",
        tools: skillTools.architecture,
        detail:
          "J’ai intégré l’authentification JWT et le contrôle des accès par rôle à une plateforme B2B.",
      },
    ],
    educationItems: [
      {
        school: "INGETIS",
        location: "Paris, France",
        period: "Sept. 2025 – juil. 2026",
        detail: "Master, Expert en architecture et développement logiciels",
      },
      {
        school: "EMSI",
        location: "Casablanca, Maroc",
        period: "Sept. 2018 – juil. 2023",
        detail: "Master, Ingénierie informatique et réseaux (MIAGE)",
      },
    ],
    languages: [
      ["Français", "Courant"],
      ["Anglais", "Courant"],
      ["Arabe", "Langue maternelle"],
    ],
    certifications,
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
      contactText:
        "Je recherche un CDI ou un CDD en développement full stack, backend ou DevOps en Île-de-France.",
      career: {
        title: "Parcours",
        roles: "Choisir un poste",
        skills: "Compétences",
        education: "Formation",
        certifications: "Certifications",
      },
      contact: {
        title: "Contacter Oussama",
        email: "Adresse e-mail",
        copy: "Copier l’adresse",
        copied: "Adresse e-mail copiée.",
        manual: "L’adresse est sélectionnée. Utilisez la commande Copier de votre appareil.",
        gmail: "Écrire dans Gmail",
        app: "Ouvrir ma messagerie",
      },
      github: {
        loading: "Chargement de l’activité GitHub…",
        error: "L’activité GitHub est temporairement indisponible.",
        retry: "Réessayer",
        profile: "Profil GitHub",
        period: "Période",
        rolling: "12 derniers mois",
        months: "Par mois",
        days: "Par jour",
        view: "Vue de l’activité",
        total: "Contributions",
        active: "Jours actifs",
        scale: "Contributions par jour",
        pickDay: "Choisir un jour",
        monthHelp: "Sélectionnez un mois pour voir le jour où j’ai le plus contribué.",
        source: "Comment GitHub compte les contributions",
        dailyHelp:
          "Chaque case représente un jour. Sélectionnez-la pour voir le détail, ou parcourez le calendrier avec les flèches.",
        noData: "Aucune journée de contribution disponible pour cette période.",
      },
    },
  },
};

export function getPortfolioContent(locale = DEFAULT_LOCALE) {
  return portfolioContentByLocale[locale] ?? portfolioContentByLocale[DEFAULT_LOCALE];
}
