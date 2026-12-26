// WhatsApp and calls
export const PHONE = "+212 7 81 21 20 47"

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
  frontend: ["React", "Next.js", "Angular", "Astro", "Three.js", "Tailwind CSS"],
  mobile: ["SwiftUI", "WidgetKit", "Capacitor", "React Native", "Expo"],
  backend: ["Spring Boot", "Node.js", "Express", "Nest.js", "Laravel", "Django"],
  databases: ["PostgreSQL", "MySQL", "MongoDB", "MariaDB", "SQL Server", "Elasticsearch"],
  cloud: ["Docker", "Kubernetes", "AWS", "Azure", "Heroku", "Vercel"],
  testing: ["Cypress", "Playwright", "JUnit"],
  leads: ["Landing pages", "SEO", "UTM tracking", "Meta Pixel", "Google Ads tags", "WhatsApp Business"],
  tools: ["Git", "Xcode", "Photoshop", "Illustrator"],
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
    },
    about: {
      role: "Full Stack & Mobile Developer, Software Test & Quality Engineer",
      // one text in four parts: about.tsx puts his photo, the Oracle medal and the icons of his two apps between them
      statement: [
        "I design and build software",
        "in Marrakech: the CRM a company runs on, the app its clients carry, the landing page that brings them in. I am an Oracle Certified Professional",
        "in Java. Among the companies I have worked with: Altarys Group Immo and HPS. Among my apps, Karkachi Phone and Bousseta Couture",
        "are live on the App Store.",
      ],
      experienceTitle: "Professional Experience",
      projectsTitle: "Projects",
      skillsTitle: "Technical Skills",
      website: "Website",
      code: "Source code",
      experience: [
        {
          mark: "2026",
          period: "Since 2026",
          title: "Full Stack & Mobile Developer",
          company: "Altarys Group Immo",
          description:
            "A real-estate developer in Marrakech. I work on its CRM with the team, and build the apps and websites that show its homes in 3D. Technologies: Spring Boot, Angular, PostgreSQL, SwiftUI, Node.js, Three.js.",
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
          period: "2026",
          title: "Test automation",
          company: "HPS",
          description:
            "End-to-end non-regression tests for the PowerCARD payment platform, and a dashboard that writes the test scripts with AI: a new test takes 3 to 5 minutes instead of 30 to 60. Technologies: Cypress, React, Node.js, SQLite, Docker.",
        },
        {
          period: "2025",
          title: "Back end and APIs",
          company: "Z.H MAC Negos",
          description:
            "A back end ready for production: 86 secure REST APIs, with authentication, filters, cache and complete logging. Technologies: Java, Spring Boot, Spring Security, JWT, MySQL.",
        },
        {
          period: "2024",
          title: "Web application",
          company: "FIZAZI & ASSOCIES",
          description:
            "The firm’s Excel files in one web application: calculations, tables and statistics, dashboards, and results exported to Excel or Word. Technologies: React.js, MongoDB, Excel, MERN Stack.",
        },
        {
          period: "2023",
          title: "Desktop application",
          company: "Ciment du Maroc",
          description:
            "The employees’ complaints and the answers given to them, followed in one application. Technologies: Power Apps, Power BI, Excel, SQL Server.",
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
          title: "Other projects",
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
      title: "Among my apps and websites",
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
        },
        {
          degree: "Specialized Technician Diploma",
          field: "Digital Infrastructure Option Cloud Computing",
          school: "OFPPT, SYBANTIC",
          location: "Marrakech, Morocco",
        },
      ],
    },
    contact: {
      title: "Let’s talk",
      description:
        "Have a website, a mobile app or a business tool to build, or leads to bring in? Write to me on WhatsApp and let’s talk about it.",
      message: "Hello Mohamed, I saw your portfolio.",
    },
    agency: {
      title: "Your brand, in focus",
      text: "MMK Digital Agency, in Marrakech. We build your website and your app, shoot your videos and photos, and run your social media.",
      save: "Save the contact",
      message: "Hello MMK, I would like to talk about a project.",
      tradesTitle: "What we do",
      // in the order of the words around the lens
      trades: [
        { name: "Development", text: "Websites, landing pages, mobile apps and business software." },
        { name: "Community management", text: "Your Instagram and Facebook pages kept alive: ideas, posts and stories." },
        { name: "Videography", text: "Filming and editing: reels, places and products." },
        { name: "Photography", text: "Products, places and portraits, made for your website and your pages." },
      ],
      works: "Already live",
      contact: "Let’s talk about your project",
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
    },
    about: {
      role: "Développeur Full Stack & Mobile, Ingénieur Test & Qualité Logicielle",
      statement: [
        "Je conçois et je développe des logiciels",
        "à Marrakech : le CRM d’une société, l’application que ses clients ont en poche, la landing page qui les amène. Je suis Oracle Certified Professional",
        "en Java. Parmi les sociétés avec lesquelles j’ai travaillé : Altarys Group Immo et HPS. Parmi mes applications, Karkachi Phone et Bousseta Couture",
        "sont en ligne sur l’App Store.",
      ],
      experienceTitle: "Expériences Professionnelles",
      projectsTitle: "Projets",
      skillsTitle: "Compétences Techniques",
      website: "Site web",
      code: "Code source",
      experience: [
        {
          mark: "2026",
          period: "Depuis 2026",
          title: "Développeur Full Stack & Mobile",
          company: "Altarys Group Immo",
          description:
            "Un promoteur immobilier de Marrakech. Je travaille sur son CRM avec l’équipe, et je réalise les applications et les sites qui montrent ses logements en 3D. Technologies : Spring Boot, Angular, PostgreSQL, SwiftUI, Node.js, Three.js.",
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
          period: "2026",
          title: "Automatisation des tests",
          company: "HPS",
          description:
            "Les tests de non-régression de bout en bout de la plateforme de paiement PowerCARD, et un tableau de bord qui écrit les scripts de test avec l’IA : un nouveau test prend 3 à 5 minutes au lieu de 30 à 60. Technologies : Cypress, React, Node.js, SQLite, Docker.",
        },
        {
          period: "2025",
          title: "Back-end et API",
          company: "Z.H MAC Negos",
          description:
            "Un back-end prêt pour la production : 86 API REST sécurisées, avec authentification, filtres, cache et journalisation complète. Technologies : Java, Spring Boot, Spring Security, JWT, MySQL.",
        },
        {
          period: "2024",
          title: "Application web",
          company: "FIZAZI & ASSOCIES",
          description:
            "Les fichiers Excel du cabinet dans une seule application web : calculs, tableaux et statistiques, tableaux de bord, et résultats exportés en Excel ou en Word. Technologies : React.js, MongoDB, Excel, MERN Stack.",
        },
        {
          period: "2023",
          title: "Application de bureau",
          company: "Ciment du Maroc",
          description:
            "Les réclamations des employés et les réponses données, suivies dans une seule application. Technologies : Power Apps, Power BI, Excel, SQL Server.",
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
          title: "Autres projets",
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
      title: "Parmi mes applis et sites web",
    },
    certifications: {
      verify: "Voir le certificat",
      oracle: "La certification Java de niveau professionnel d’Oracle, obtenue le 7 novembre 2025.",
      previous: "Certificat précédent",
      next: "Certificat suivant",
    },
    education: {
      title: "Formation",
      degrees: "Diplômes",
      conferences: "Conférences",
      items: [
        {
          degree: "Cycle Ingénieur en Informatique et Réseaux",
          field: "Informatique et Réseaux",
          school: "EMSI, Marrakech",
          location: "Marrakech, Maroc",
        },
        {
          degree: "Diplôme Technicien Spécialisé",
          field: "Infrastructure Digitale Option Cloud Computing",
          school: "OFPPT, SYBANTIC",
          location: "Marrakech, Maroc",
        },
      ],
    },
    contact: {
      title: "Parlons-en",
      description:
        "Un site web, une application mobile ou un outil de gestion à construire, des leads à trouver ? Écrivez-moi sur WhatsApp, on en parle.",
      message: "Bonjour Mohamed, j’ai vu votre portfolio.",
    },
    agency: {
      title: "Votre marque, mise au point",
      text: "MMK Digital Agency, à Marrakech. Nous créons votre site et votre application, nous réalisons vos vidéos et vos photos, et nous animons vos réseaux sociaux.",
      save: "Ajouter le contact",
      message: "Bonjour MMK, j’aimerais parler d’un projet.",
      tradesTitle: "Nos métiers",
      trades: [
        { name: "Développement", text: "Sites web, landing pages, applications mobiles et logiciels de gestion." },
        { name: "Community management", text: "Vos pages Instagram et Facebook bien vivantes : idées, publications et stories." },
        { name: "Vidéo", text: "Tournage et montage : reels, lieux et produits." },
        { name: "Photo", text: "Produits, lieux et portraits, pour votre site et vos réseaux." },
      ],
      works: "Déjà en ligne",
      contact: "Parlons de votre projet",
    },
    footer: {
      rights: "Tous droits réservés.",
      imagery: "Images satellite : Esri, Maxar, Earthstar Geographics.",
    },
  },
}

export type Language = "en" | "fr"
