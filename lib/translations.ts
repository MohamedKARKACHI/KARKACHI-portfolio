export type Project = {
  title: string
  description: string
  technologies: string[]
  image?: string
  website?: string
  appStore?: string
  code?: string
}

// What stays the same in every language: pictures, technologies, links.
const projects = {
  karkachiPhone: {
    image: "/projects/karkachi-phone.webp",
    technologies: ["SwiftUI", "Next.js"],
    website: "https://www.karkachiphone.com",
    appStore: "https://apps.apple.com/ma/app/karkachi-phone/id6849677116",
  },
  bousseta: {
    image: "/projects/bousseta.webp",
    technologies: ["React", "Capacitor", "Node.js", "MySQL"],
    website: "https://www.boutiquecouturerabat.me",
    appStore: "https://apps.apple.com/ma/app/bousseta-couture-marrakech/id6850360022",
  },
  littleMountain: {
    image: "/projects/little-mountain.webp",
    technologies: ["SwiftUI", "Three.js", "Node.js", "PostgreSQL"],
  },
  riad: {
    image: "/projects/riad.webp",
    technologies: ["React Native", "Expo", "Supabase"],
  },
  quai57: {
    image: "/projects/le-quai-57.webp",
    technologies: ["Three.js", "Node.js", "Express", "PostgreSQL"],
  },
  assiya: {
    image: "/projects/jardins-assiya.webp",
    technologies: ["Astro", "Tailwind CSS", "Three.js"],
    website: "https://reservation.jardins-dassiya.com",
  },
  busTracking: {
    technologies: ["Next.js", "Spring Boot", "YOLOv8", "WebSocket", "Mapbox", "MySQL"],
    code: "https://github.com/MohamedKARKACHI/bus-tracking-system-3",
  },
  sigap: {
    technologies: ["Spring Boot", "Elasticsearch", "JWT", "Docker", "MySQL"],
    website: "https://sigap-eight.vercel.app/",
  },
  uml: {
    technologies: ["Spring Boot", "React.js", "Vite", "MySQL"],
  },
  jsonXml: {
    technologies: ["Spring Boot", "React.js", "Vite", "MySQL"],
    website: "https://json-xml-amber.vercel.app/",
  },
} satisfies Record<string, Omit<Project, "title" | "description">>

const skills = {
  languages: ["Java", "TypeScript", "JavaScript", "Swift", "Python", "PHP", "C++", "SQL"],
  frontend: ["React", "Next.js", "Angular", "Astro", "Three.js", "Tailwind CSS", "HTML", "CSS"],
  mobile: ["SwiftUI", "WidgetKit", "Capacitor", "React Native", "Expo"],
  backend: ["Spring Boot", "Node.js", "Express", "Nest.js", "Laravel", "Django"],
  databases: ["PostgreSQL", "MySQL", "MongoDB", "MariaDB", "SQL Server", "Elasticsearch"],
  cloud: ["Docker", "Kubernetes", "AWS", "Azure", "Heroku", "Vercel"],
  testing: ["Cypress", "Playwright", "JUnit"],
  tools: ["Git", "GitHub", "VS Code", "Xcode", "UML", "Photoshop", "Illustrator"],
}

export const translations = {
  en: {
    nav: {
      about: "About",
      education: "Education",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      certifications: "Certifications",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      role: "Full Stack & Mobile Developer",
      description:
        "I work on a real-estate CRM, and I build iPhone apps and the websites that go with them. Spring Boot, Angular, React and Swift.",
      downloadCv: "Download CV",
      contactMe: "Contact Me",
    },
    about: {
      title: "About Me",
      role: "Full Stack & Mobile Developer, Software Test & Quality Engineer",
      description:
        "I am a software developer in Marrakech. I trained as an engineer at EMSI and finished with an internship at HPS, where I automated end-to-end tests for the PowerCARD payment platform. Today I work on a real-estate CRM and build websites and mobile apps. Two of my iPhone apps are live on the App Store.",
      experienceTitle: "Professional Experience",
      projectsTitle: "Projects",
      skillsTitle: "Technical Skills",
      skillsSubtitle: "Technical expertise and tools",
      certificationsTitle: "Certifications & Conferences",
      certificationsSubtitle: "Professional development and industry events",
      courseraTitle: "Coursera Certifications",
      website: "Website",
      code: "Source code",
      experience: [
        {
          period: "Mar. 2026 – Aug. 2026",
          title: "Software Test & Quality Intern (final-year project)",
          company: "HPS",
          description:
            "Automated end-to-end non-regression tests for the PowerCARD payment platform, and built a dashboard that writes the test scripts with AI: a new test takes 3 to 5 minutes instead of 30 to 60. Technologies: Cypress, React, Node.js, SQLite, Docker.",
        },
        {
          period: "July 2025 – Sept. 2025",
          title: "Full Stack Developer Intern",
          company: "Z.H MAC Negos",
          description:
            "Created 86 secure REST APIs with authentication, filters, cache, and complete logging. Designed an optimized, scalable back-end architecture ready for production. Technologies: Java, Spring Boot, Spring Security, JWT, MySQL.",
        },
        {
          period: "July 2024 – Sept. 2024",
          title: "Full Stack Developer Intern",
          company: "FIZAZI & ASSOCIES",
          description:
            "Designed, developed, and configured a web application to manage Excel files, providing tables and statistics with calculations, as well as exporting results in Excel or Word format. Dashboards allow visualization of results. Technologies: React.js, MongoDB, Excel, MERN Stack.",
        },
        {
          period: "July 2023 – Aug. 2023",
          title: "Full Stack Developer Intern",
          company: "Ciment du Maroc",
          description:
            "Designed, Developed, and Configured a Desktop application to manage employee complaints and responses. Technologies: Power Apps, Power BI, Excel, SQL Server.",
        },
      ],
      projectGroups: [
        {
          title: "Mobile apps",
          items: [
            {
              ...projects.karkachiPhone,
              title: "Karkachi Phone",
              description:
                "The app of a phone shop in Marrakech: catalogue, side-by-side comparison, cart and repair requests sent on WhatsApp. English, French and Arabic.",
            },
            {
              ...projects.bousseta,
              title: "Bousseta Couture",
              description:
                "Catalogue of a Moroccan couture atelier: caftans, djellabas and gandouras, with made-to-measure requests on WhatsApp. Website, app and back office.",
            },
            {
              ...projects.littleMountain,
              title: "Little Mountain",
              description:
                "3D tour of an 18-villa estate: fly over the plots, walk inside a villa, read the floor plans and follow a purchase.",
            },
            {
              ...projects.riad,
              title: "Riad Lapis Lazuli",
              description:
                "Booking app for a riad in the Marrakech medina: rooms, calendar, payment and messages, with an admin space for the team.",
            },
          ],
        },
        {
          title: "Websites",
          items: [
            {
              ...projects.quai57,
              title: "Le Quai 57",
              description:
                "Website of a 57-apartment residence: 3D model of the building, live availability, floor plans and brochure.",
            },
            {
              ...projects.assiya,
              title: "Les Jardins d'Assiya",
              description:
                "Website for eight villas with private pools: 3D tour, plans, film and contact on WhatsApp. French, English and Arabic.",
            },
          ],
        },
        {
          title: "Academic projects",
          items: [
            {
              ...projects.busTracking,
              title: "Bus Tracking System",
              description:
                "Live bus tracking on a map, ticket booking, and depot access by number-plate recognition.",
            },
            {
              ...projects.sigap,
              title: "SIGAP, absence management",
              description: "Attendance system based on the detection of Bluetooth MAC addresses.",
            },
            {
              ...projects.uml,
              title: "UML class diagram tool",
              description: "Web application to draw UML class diagrams visually.",
            },
            {
              ...projects.jsonXml,
              title: "JSON/XML converter",
              description: "Web application that converts files between JSON and XML.",
            },
          ],
        },
      ],
      skillCategories: [
        { category: "Languages", skills: skills.languages },
        { category: "Frontend", skills: skills.frontend },
        { category: "Mobile", skills: skills.mobile },
        { category: "Backend", skills: skills.backend },
        { category: "Databases", skills: skills.databases },
        { category: "Cloud & DevOps", skills: skills.cloud },
        { category: "Testing", skills: skills.testing },
        { category: "Tools", skills: skills.tools },
      ],
    },
    projects: {
      title: "Featured Projects",
      viewProject: "View Project",
      sourceCode: "Source Code",
    },
    education: {
      title: "Education",
      subtitle: "Academic background and qualifications",
      items: [
        {
          degree: "Engineering Cycle in Computer Science and Networks",
          field: "Computer Science and Networks",
          school: "EMSI, Marrakech",
          location: "Marrakech, Morocco",
          period: "2023 - 2026",
        },
        {
          degree: "Specialized Technician Diploma",
          field: "Digital Infrastructure Option Cloud Computing",
          school: "OFPPT, SYBANTIC",
          location: "Marrakech, Morocco",
          period: "2021 - 2023",
        },
      ],
    },
    contact: {
      title: "Get In Touch",
      description:
        "Have a website, a mobile app or a business tool to build? Write to me and let's talk about it.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      sendEmail: "Send Email",
      viewLinkedin: "View LinkedIn",
      viewGithub: "View GitHub",
      scanLinkedin: "Scan to connect",
      scanGithub: "Scan to view code",
      linkedinProfile: "LinkedIn Profile",
      githubProfile: "GitHub Profile",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with Next.js & Tailwind CSS",
    },
  },
  fr: {
    nav: {
      about: "À propos",
      education: "Formation",
      skills: "Compétences",
      experience: "Expérience",
      projects: "Projets",
      certifications: "Certifications",
      contact: "Contact",
    },
    hero: {
      greeting: "Bonjour, je suis",
      role: "Développeur Full Stack & Mobile",
      description:
        "Je travaille sur un CRM immobilier, et je réalise des applications iPhone et les sites web qui vont avec. Spring Boot, Angular, React et Swift.",
      downloadCv: "Télécharger CV",
      contactMe: "Me Contacter",
    },
    about: {
      title: "À propos de moi",
      role: "Développeur Full Stack & Mobile, Ingénieur Test & Qualité Logicielle",
      description:
        "Je suis développeur logiciel à Marrakech. J'ai suivi le cycle ingénieur de l'EMSI, terminé par un stage chez HPS où j'ai automatisé les tests de bout en bout de la plateforme de paiement PowerCARD. Aujourd'hui je travaille sur un CRM immobilier et je réalise des sites web et des applications mobiles. Deux de mes applications iPhone sont en ligne sur l'App Store.",
      experienceTitle: "Expériences Professionnelles",
      projectsTitle: "Projets",
      skillsTitle: "Compétences Techniques",
      skillsSubtitle: "Expertise technique et outils",
      certificationsTitle: "Certifications & Conférences",
      certificationsSubtitle: "Développement professionnel et événements",
      courseraTitle: "Certifications Coursera",
      website: "Site web",
      code: "Code source",
      experience: [
        {
          period: "Mars 2026 – Août 2026",
          title: "Stagiaire Test & Qualité Logicielle (PFE)",
          company: "HPS",
          description:
            "Automatisation des tests de non-régression de bout en bout de la plateforme de paiement PowerCARD, et réalisation d'un tableau de bord qui écrit les scripts de test avec l'IA : un nouveau test prend 3 à 5 minutes au lieu de 30 à 60. Technologies : Cypress, React, Node.js, SQLite, Docker.",
        },
        {
          period: "Juil. 2025 – Sept. 2025",
          title: "Stagiaire Développeur Full Stack",
          company: "Z.H MAC Negos",
          description:
            "Création de 86 API REST sécurisées et performantes avec authentification, filtres, cache et logging complet. Conception d’une architecture back-end optimisée, scalable et prête pour la production. Technologies : Java, Spring Boot, Spring Security, JWT, MySQL.",
        },
        {
          period: "Juil. 2024 – Sept. 2024",
          title: "Stagiaire Développeur Full Stack",
          company: "FIZAZI & ASSOCIES",
          description:
            "Conception, développement et configuration d'une application web pour gérer les fichiers Excel, fournir des tableaux et des statistiques avec des calculs, ainsi que l'exportation des résultats sous format Excel ou Word. Des tableaux de bord permettent de visualiser les résultats. Technologies : React.js, MongoDB, Excel, MERN Stack.",
        },
        {
          period: "Juil. 2023 – Août 2023",
          title: "Stagiaire Développeur Full Stack",
          company: "Ciment du Maroc",
          description:
            "Conception, Développement et Configuration d'une application Desktop pour gérer les réclamations et les réponses des employés. Technologies : Power Apps, Power BI, Excel, SQL Server.",
        },
      ],
      projectGroups: [
        {
          title: "Applications mobiles",
          items: [
            {
              ...projects.karkachiPhone,
              title: "Karkachi Phone",
              description:
                "L'application d'un magasin de téléphones à Marrakech : catalogue, comparateur, panier et demandes de réparation envoyées sur WhatsApp. Français, anglais et arabe.",
            },
            {
              ...projects.bousseta,
              title: "Bousseta Couture",
              description:
                "Le catalogue d'un atelier de couture marocaine : caftans, djellabas et gandouras, avec demande sur mesure par WhatsApp. Site, application et back-office.",
            },
            {
              ...projects.littleMountain,
              title: "Little Mountain",
              description:
                "Visite 3D d'un domaine de 18 villas : survol des parcelles, intérieur d'une villa, plans et suivi d'un achat.",
            },
            {
              ...projects.riad,
              title: "Riad Lapis Lazuli",
              description:
                "Application de réservation d'un riad dans la médina de Marrakech : chambres, calendrier, paiement et messages, avec un espace admin pour l'équipe.",
            },
          ],
        },
        {
          title: "Sites web",
          items: [
            {
              ...projects.quai57,
              title: "Le Quai 57",
              description:
                "Site d'une résidence de 57 appartements : maquette 3D de l'immeuble, disponibilités en direct, plans et brochure.",
            },
            {
              ...projects.assiya,
              title: "Les Jardins d'Assiya",
              description:
                "Site de huit villas avec piscine privée : visite 3D, plans, film et contact sur WhatsApp. Français, anglais et arabe.",
            },
          ],
        },
        {
          title: "Projets académiques",
          items: [
            {
              ...projects.busTracking,
              title: "Bus Tracking System",
              description:
                "Suivi des bus en direct sur une carte, réservation de billets et accès au dépôt par reconnaissance de plaques.",
            },
            {
              ...projects.sigap,
              title: "SIGAP, gestion des absences",
              description: "Système de présence basé sur la détection des adresses MAC Bluetooth.",
            },
            {
              ...projects.uml,
              title: "Outil de diagramme de classes UML",
              description: "Application web pour dessiner visuellement des diagrammes de classes UML.",
            },
            {
              ...projects.jsonXml,
              title: "Convertisseur JSON/XML",
              description: "Application web qui convertit des fichiers entre JSON et XML.",
            },
          ],
        },
      ],
      skillCategories: [
        { category: "Langages", skills: skills.languages },
        { category: "Frontend", skills: skills.frontend },
        { category: "Mobile", skills: skills.mobile },
        { category: "Backend", skills: skills.backend },
        { category: "Bases de données", skills: skills.databases },
        { category: "Cloud & DevOps", skills: skills.cloud },
        { category: "Tests", skills: skills.testing },
        { category: "Outils", skills: skills.tools },
      ],
    },
    projects: {
      title: "Projets Réalisés",
      viewProject: "Voir le projet",
      sourceCode: "Code Source",
    },
    education: {
      title: "Formation Académique",
      subtitle: "Parcours académique et diplômes",
      items: [
        {
          degree: "Cycle Ingénieur en Informatique et Réseaux",
          field: "Informatique et Réseaux",
          school: "EMSI, Marrakech",
          location: "Marrakech, Maroc",
          period: "2023 - 2026",
        },
        {
          degree: "Diplôme Technicien Spécialisé",
          field: "Infrastructure Digitale Option Cloud Computing",
          school: "OFPPT, SYBANTIC",
          location: "Marrakech, Maroc",
          period: "2021 - 2023",
        },
      ],
    },
    contact: {
      title: "Contactez-moi",
      description:
        "Un site web, une application mobile ou un outil de gestion à construire ? Écrivez-moi, on en parle.",
      email: "Email",
      phone: "Téléphone",
      location: "Localisation",
      sendEmail: "Envoyer un Email",
      viewLinkedin: "Voir LinkedIn",
      viewGithub: "Voir GitHub",
      scanLinkedin: "Scanner pour se connecter",
      scanGithub: "Scanner pour voir le code",
      linkedinProfile: "Profil LinkedIn",
      githubProfile: "Profil GitHub",
    },
    footer: {
      rights: "Tous droits réservés.",
      builtWith: "Construit avec Next.js & Tailwind CSS",
    },
  },
}

export type Language = "en" | "fr"
