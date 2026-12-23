export type Project = {
  title: string
  description: string
  technologies: string[]
  picture?: string // public/projects/<picture>.webp, and <picture>-1.webp for its phone screen
  website?: string
  appStore?: string
  code?: string
}

// What stays the same in every language: pictures, technologies, links.
const projects = {
  crm: {
    picture: "crm",
    technologies: ["Spring Boot", "Angular", "PostgreSQL", "SwiftUI", "AWS S3"],
  },
  vertex: {
    picture: "vertex",
    technologies: ["Swift", "Kotlin", "Three.js", "Node.js", "PostgreSQL"],
    website: "https://vertex-altarys.vercel.app",
    appStore: "https://apps.apple.com/ma/app/vertex-altarys/id6846929423",
  },
  karkachiPhone: {
    picture: "karkachi",
    technologies: ["SwiftUI", "Next.js"],
    website: "https://www.karkachiphone.com",
    appStore: "https://apps.apple.com/ma/app/karkachi-phone/id6849677116",
  },
  bousseta: {
    picture: "bousseta",
    technologies: ["React", "Capacitor", "Node.js", "MySQL"],
    website: "https://www.boutiquecouturerabat.me",
    appStore: "https://apps.apple.com/ma/app/bousseta-couture-marrakech/id6850360022",
  },
  littleMountain: {
    picture: "mountain",
    technologies: ["SwiftUI", "Three.js", "Node.js", "PostgreSQL"],
    website: "https://www.altaryslittlemountain.com",
  },
  riad: {
    picture: "riad",
    technologies: ["React Native", "Expo", "Supabase"],
  },
  quai57: {
    picture: "quai",
    technologies: ["Three.js", "Node.js", "Express", "PostgreSQL"],
    website: "https://www.lequai57-altarys.com",
  },
  assiya: {
    picture: "assiya",
    technologies: ["Astro", "Tailwind CSS", "Three.js"],
    website: "https://reservation.jardins-dassiya.com",
  },
  busTracking: {
    picture: "bus",
    technologies: ["Next.js", "Spring Boot", "YOLOv8", "WebSocket", "Mapbox", "MySQL"],
    code: "https://github.com/MohamedKARKACHI/bus-tracking-system-3",
  },
  sigap: {
    picture: "sigap",
    technologies: ["Spring Boot", "Elasticsearch", "JWT", "Docker", "MySQL"],
    website: "https://sigap-eight.vercel.app/",
  },
  uml: {
    technologies: ["Spring Boot", "React.js", "Vite", "MySQL"],
  },
  jsonXml: {
    picture: "json-xml",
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
  leads: ["Landing pages", "SEO", "UTM tracking", "Meta Pixel", "Google Ads tags", "WhatsApp Business"],
  tools: ["Git", "GitHub", "VS Code", "Xcode", "UML", "Photoshop", "Illustrator"],
}

// The screens that slide past in each part of the work.
const screens = {
  crm: ["crm-6", "crm-2", "crm-3", "crm-4", "crm-5", "crm-1", "crm-7", "crm-8"],
  homes: ["vertex-1", "mountain-2", "vertex-site", "mountain-3", "vertex-2", "quai-site", "mountain-1", "quai-1"],
  leads: ["assiya-1", "assiya-2", "assiya-site", "assiya-3", "assiya-4"],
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
      role: "Full Stack & Mobile Developer",
      description:
        "I build business software, iPhone apps and websites, and the landing pages that bring in leads.",
      certified: "Oracle Certified Professional, Java SE 17",
      downloadCv: "Download CV",
      contactMe: "Contact Me",
    },
    about: {
      role: "Full Stack & Mobile Developer, Software Test & Quality Engineer",
      // one text in four parts: about.tsx puts his photo, the Oracle medal and the icons of his two apps between them
      statement: [
        "I am a software developer",
        "in Marrakech. I trained as an engineer at EMSI, finished with an internship at HPS, and I am an Oracle Certified Professional",
        "in Java. For five months I have been at Altarys Group Immo, working on its CRM and building its apps and websites. I also do lead generation. My two personal iPhone apps",
        "are live on the App Store.",
      ],
      experienceTitle: "Professional Experience",
      projectsTitle: "Projects",
      skillsTitle: "Technical Skills",
      website: "Website",
      code: "Source code",
      experience: [
        {
          // shortcut: the five months are written by hand here and in the statement, change them when they no longer hold
          mark: "5 MONTHS",
          period: "Aug. 2026 – Present, 5 months",
          title: "Full Stack & Mobile Developer",
          company: "Altarys Group Immo",
          description:
            "A real-estate developer in Marrakech. In five months I have worked on its CRM with the team, and built the apps and websites that show its homes in 3D. Technologies: Spring Boot, Angular, PostgreSQL, SwiftUI, Node.js, Three.js.",
          works: [
            {
              mark: "CRM",
              title: "Altarys CRM",
              description:
                "The software the company runs on: leads, WhatsApp, reservations, payments. It is a team project, and these parts are mine:",
              points: [
                ["After-sales", "One conversation between the buyer and the team, with photos, PDFs, voice notes and quotes"],
                ["Client portal", "Its screens in five languages"],
                ["HR", "Employee files, generated documents, leave, badges and clock-in"],
                ["Daily work", "The week calendar, the lead pipeline and the dashboard"],
                ["Payments", "Instalments split into tranches"],
                ["Trash", "What was deleted comes back whole"],
                ["iPhone app", "SwiftUI, with alerts and a home-screen widget"],
              ],
              note: "The screens show demo data.",
              screens: screens.crm,
            },
            {
              mark: "3D",
              title: "Homes to visit in 3D",
              description: "Apps and websites where a buyer walks through a home before it is built.",
              points: [
                ["Vertex Altarys", "Eleven projects on a 3D map of Marrakech, live on the App Store"],
                ["Little Mountain", "Fly over 18 villas, then enter one room by room"],
                ["Le Quai 57", "A building of 57 apartments, with live availability"],
              ],
              screens: screens.homes,
            },
          ],
        },
        {
          mark: "LEADS",
          period: "External project",
          title: "Lead generation",
          company: "Les Jardins d’Assiya",
          description:
            "The reservation site of an estate of eight villas with private pools: 3D tour, plans and film. Technologies: Astro, Tailwind CSS, Three.js.",
          works: [
            {
              mark: "LEADS",
              title: "A landing page made for ads",
              description: "It turns a click into a WhatsApp conversation.",
              points: [
                ["Audience", "Three versions of the page, each in French, English and Arabic"],
                ["Tracking", "A reference in every request says which version it came from"],
                ["WhatsApp", "Brochure, call, video call or visit, with the message already written"],
              ],
              screens: screens.leads,
            },
          ],
        },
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
          title: "Altarys Group Immo",
          items: [
            {
              ...projects.crm,
              title: "Altarys CRM",
              description:
                "The software of a real-estate developer: leads, WhatsApp, reservations, payments, after-sales, and a client portal in five languages. A team project, shown with demo data.",
            },
            {
              ...projects.vertex,
              title: "Vertex Altarys",
              description:
                "Eleven real-estate projects on a 3D map of Marrakech. Buyers follow their building site, payments and documents, with alerts and a home-screen widget.",
            },
            {
              ...projects.littleMountain,
              title: "Little Mountain",
              description:
                "3D tour of an 18-villa estate: fly over the plots, walk inside a villa, read the floor plans and follow a purchase.",
            },
            {
              ...projects.quai57,
              title: "Le Quai 57",
              description:
                "Website of a 57-apartment residence: 3D model of the building, live availability, floor plans and brochure.",
            },
          ],
        },
        {
          title: "External project",
          items: [
            {
              ...projects.assiya,
              title: "Les Jardins d’Assiya",
              description:
                "Website for eight villas with private pools: 3D tour, plans, film and contact on WhatsApp. French, English and Arabic.",
            },
          ],
        },
        {
          title: "Personal projects",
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
              ...projects.riad,
              title: "Riad Lapis Lazuli",
              description:
                "Booking app for a riad in the Marrakech medina: rooms, calendar, payment and messages, with an admin space for the team.",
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
        { category: "Lead generation", skills: skills.leads },
        { category: "Tools", skills: skills.tools },
      ],
    },
    tunnel: {
      title: "Real screens, no mock-ups.",
      text: "A CRM, a phone shop, a couture atelier, a riad, villas to visit in 3D.",
    },
    projects: {
      title: "Apps and websites",
    },
    certifications: {
      verify: "See the certificate",
      oracle: "Oracle’s professional-level certification in Java, earned on 7 November 2025.",
      previous: "Previous certificate",
      next: "Next certificate",
    },
    education: {
      title: "Education",
      degrees: "Degrees",
      conferences: "Conferences",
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
      title: "Let’s talk",
      description:
        "Have a website, a mobile app or a business tool to build, or leads to bring in? Write to me and let’s talk about it.",
    },
    footer: {
      rights: "All rights reserved.",
      imagery: "Satellite pictures: Esri, Maxar, Earthstar Geographics.",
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
      role: "Développeur Full Stack & Mobile",
      description:
        "Je réalise des logiciels de gestion, des applications iPhone et des sites web, et les landing pages qui apportent des leads.",
      certified: "Oracle Certified Professional, Java SE 17",
      downloadCv: "Télécharger CV",
      contactMe: "Me Contacter",
    },
    about: {
      role: "Développeur Full Stack & Mobile, Ingénieur Test & Qualité Logicielle",
      statement: [
        "Je suis développeur logiciel",
        "à Marrakech. J’ai suivi le cycle ingénieur de l’EMSI, terminé par un stage chez HPS, et je suis Oracle Certified Professional",
        "en Java. Depuis cinq mois je suis chez Altarys Group Immo : je travaille sur son CRM et je réalise ses applications et ses sites web. Je fais aussi de la génération de leads. Mes deux applications iPhone personnelles",
        "sont en ligne sur l’App Store.",
      ],
      experienceTitle: "Expériences Professionnelles",
      projectsTitle: "Projets",
      skillsTitle: "Compétences Techniques",
      website: "Site web",
      code: "Code source",
      experience: [
        {
          mark: "5 MOIS",
          period: "Août 2026 – Aujourd’hui, 5 mois",
          title: "Développeur Full Stack & Mobile",
          company: "Altarys Group Immo",
          description:
            "Un promoteur immobilier de Marrakech. En cinq mois, j’ai travaillé sur son CRM avec l’équipe, et réalisé les applications et les sites qui montrent ses logements en 3D. Technologies : Spring Boot, Angular, PostgreSQL, SwiftUI, Node.js, Three.js.",
          works: [
            {
              mark: "CRM",
              title: "Altarys CRM",
              description:
                "Le logiciel de travail de la société : leads, WhatsApp, réservations, paiements. C’est un projet d’équipe, et ces parties sont les miennes :",
              points: [
                ["Après-vente", "Une seule conversation entre l’acquéreur et l’équipe, avec photos, PDF, messages vocaux et devis"],
                ["Portail client", "Ses écrans en cinq langues"],
                ["RH", "Dossiers des employés, documents générés, congés, badges et pointage"],
                ["Quotidien", "Le calendrier de la semaine, le pipeline des leads et le tableau de bord"],
                ["Paiements", "Les échéances découpées en tranches"],
                ["Corbeille", "Ce qui a été supprimé revient entier"],
                ["App iPhone", "SwiftUI, avec alertes et widget sur l’écran d’accueil"],
              ],
              note: "Les écrans montrent des données fictives.",
              screens: screens.crm,
            },
            {
              mark: "3D",
              title: "Des logements à visiter en 3D",
              description: "Des applications et des sites où l’acquéreur entre dans son logement avant qu’il soit construit.",
              points: [
                ["Vertex Altarys", "Onze projets sur une carte 3D de Marrakech, en ligne sur l’App Store"],
                ["Little Mountain", "Survoler 18 villas, puis en visiter une pièce par pièce"],
                ["Le Quai 57", "Un immeuble de 57 appartements, avec les disponibilités en direct"],
              ],
              screens: screens.homes,
            },
          ],
        },
        {
          mark: "LEADS",
          period: "Projet externe",
          title: "Génération de leads",
          company: "Les Jardins d’Assiya",
          description:
            "Le site de réservation d’un domaine de huit villas avec piscines privées : visite en 3D, plans et film. Technologies : Astro, Tailwind CSS, Three.js.",
          works: [
            {
              mark: "LEADS",
              title: "Une landing page faite pour la publicité",
              description: "Elle transforme un clic en conversation WhatsApp.",
              points: [
                ["Public", "Trois versions de la page, chacune en français, en anglais et en arabe"],
                ["Suivi", "Une référence dans chaque demande dit de quelle version elle vient"],
                ["WhatsApp", "Brochure, rappel, visio ou visite, avec le message déjà écrit"],
              ],
              screens: screens.leads,
            },
          ],
        },
        {
          period: "Mars 2026 – Août 2026",
          title: "Stagiaire Test & Qualité Logicielle (PFE)",
          company: "HPS",
          description:
            "Automatisation des tests de non-régression de bout en bout de la plateforme de paiement PowerCARD, et réalisation d’un tableau de bord qui écrit les scripts de test avec l’IA : un nouveau test prend 3 à 5 minutes au lieu de 30 à 60. Technologies : Cypress, React, Node.js, SQLite, Docker.",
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
            "Conception, développement et configuration d’une application web pour gérer les fichiers Excel, fournir des tableaux et des statistiques avec des calculs, ainsi que l’exportation des résultats sous format Excel ou Word. Des tableaux de bord permettent de visualiser les résultats. Technologies : React.js, MongoDB, Excel, MERN Stack.",
        },
        {
          period: "Juil. 2023 – Août 2023",
          title: "Stagiaire Développeur Full Stack",
          company: "Ciment du Maroc",
          description:
            "Conception, Développement et Configuration d’une application Desktop pour gérer les réclamations et les réponses des employés. Technologies : Power Apps, Power BI, Excel, SQL Server.",
        },
      ],
      projectGroups: [
        {
          title: "Altarys Group Immo",
          items: [
            {
              ...projects.crm,
              title: "Altarys CRM",
              description:
                "Le logiciel d’un promoteur immobilier : leads, WhatsApp, réservations, paiements, service après-vente, et un portail client en cinq langues. Un projet d’équipe, montré avec des données fictives.",
            },
            {
              ...projects.vertex,
              title: "Vertex Altarys",
              description:
                "Onze projets immobiliers sur une carte 3D de Marrakech. L’acquéreur suit son chantier, ses paiements et ses documents, avec des alertes et un widget sur l’écran d’accueil.",
            },
            {
              ...projects.littleMountain,
              title: "Little Mountain",
              description:
                "Visite 3D d’un domaine de 18 villas : survol des parcelles, intérieur d’une villa, plans et suivi d’un achat.",
            },
            {
              ...projects.quai57,
              title: "Le Quai 57",
              description:
                "Site d’une résidence de 57 appartements : maquette 3D de l’immeuble, disponibilités en direct, plans et brochure.",
            },
          ],
        },
        {
          title: "Projet externe",
          items: [
            {
              ...projects.assiya,
              title: "Les Jardins d’Assiya",
              description:
                "Site de huit villas avec piscine privée : visite 3D, plans, film et contact sur WhatsApp. Français, anglais et arabe.",
            },
          ],
        },
        {
          title: "Projets personnels",
          items: [
            {
              ...projects.karkachiPhone,
              title: "Karkachi Phone",
              description:
                "L’application d’un magasin de téléphones à Marrakech : catalogue, comparateur, panier et demandes de réparation envoyées sur WhatsApp. Français, anglais et arabe.",
            },
            {
              ...projects.bousseta,
              title: "Bousseta Couture",
              description:
                "Le catalogue d’un atelier de couture marocaine : caftans, djellabas et gandouras, avec demande sur mesure par WhatsApp. Site, application et back-office.",
            },
            {
              ...projects.riad,
              title: "Riad Lapis Lazuli",
              description:
                "Application de réservation d’un riad dans la médina de Marrakech : chambres, calendrier, paiement et messages, avec un espace admin pour l’équipe.",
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
        { category: "Génération de leads", skills: skills.leads },
        { category: "Outils", skills: skills.tools },
      ],
    },
    tunnel: {
      title: "De vrais écrans, pas des montages.",
      text: "Un CRM, un magasin de téléphones, un atelier de couture, un riad, des villas à visiter en 3D.",
    },
    projects: {
      title: "Applis et sites web",
    },
    certifications: {
      verify: "Voir le certificat",
      oracle: "La certification Java de niveau professionnel d’Oracle, obtenue le 7 novembre 2025.",
      previous: "Certificat précédent",
      next: "Certificat suivant",
    },
    education: {
      title: "Formation Académique",
      degrees: "Diplômes",
      conferences: "Conférences",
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
      title: "Parlons-en",
      description:
        "Un site web, une application mobile ou un outil de gestion à construire, des leads à trouver ? Écrivez-moi, on en parle.",
    },
    footer: {
      rights: "Tous droits réservés.",
      imagery: "Images satellite : Esri, Maxar, Earthstar Geographics.",
    },
  },
}

export type Language = "en" | "fr"
