/* ==========================================================================
   Contenu du portfolio — un seul endroit à modifier.
   Chaque monde = un pays du tableau des départs.
   Chaque ville = un arrêt sur la route, avec sa fenêtre d'informations.
   `amb` renvoie à un décor défini dans js/world.js.
   ========================================================================== */

const PROFILE = {
  name: "Annabelle Megy",
  email: "annabelle.megy@gmail.com",
  linkedin: "https://www.linkedin.com/in/annabelle-megy-515721223/",
  github: "https://github.com/Annabelle-m",
  cv: "assets/cv/Annabelle_MEGY_CV_FS_M1M2.pdf",
  role: { fr: "Développeuse full-stack en alternance", en: "Full-stack developer, work-study" },
  base: { fr: "Bordeaux · télétravail ou présentiel · permis B", en: "Bordeaux, France · remote or on-site · driving licence" },
  pitch: {
    fr: "15 ans à organiser les voyages des autres. Aujourd'hui, je construis des applications web. Je cherche une alternance M1/M2 pour continuer le voyage.",
    en: "15 years organising other people's trips. Now I build web applications. I'm looking for a Master's work-study position (M1/M2) to keep travelling."
  }
};

const UI = {
  fr: {
    departures: "Départs", time: "Heure", flight: "Vol", destination: "Destination", gate: "Porte", status: "Statut",
    onTime: "À l'heure", boarding: "Embarquement", from: "Bordeaux · BOD",
    homeKicker: "Recherche alternance M1 / M2 · Dév. full-stack", homeTitle: "Ancienne agent de voyage,<br>future développeuse full-stack.",
    homeLead: "Choisissez un vol sur le tableau. Chaque destination ouvre un monde à parcourir en scooter.",
    classic: "Version classique", immersive: "Version immersive", skip: "Passer", skipHint: "Échap pour passer",
    takeoff: "Décollage", cruise: "En vol", landing: "Atterrissage",
    toAirport: "Aéroport", toAirportLong: "Retour à l'aéroport", sound: "Son", lang: "EN",
    exitPrompt: "Bifurcation vers l'aéroport central", exitBtn: "Prendre la route de l'aéroport", exitKey: "Entrée",
    controls: "↑ avancer · ↓ freiner / reculer · ← → tourner", readingZone: "Zone de lecture",
    welcome: "Bienvenue", nextWorld: "Prochain monde", bridge: "Pont océanique", returnFlight: "Retour au terminal",
    mobileHint: "Astuce : en paysage, c'est plus confortable.", kmh: "km/h", close: "Fermer",
    copy: "Copier", copied: "Copié", cvBtn: "Télécharger mon CV",
    postcardTitle: "Écrire une carte postale", postcardName: "Votre nom", postcardMsg: "Votre message",
    postcardSend: "Ouvrir dans ma messagerie", postcardNote: "Le bouton prépare un e-mail dans votre messagerie. Si rien ne s'ouvre, copiez l'adresse ci-dessus.",
    sections: { about: "À propos", journey: "Reconversion", skills: "Compétences", experience: "Expériences", projects: "Projets", contact: "Contact" },
    seeCode: "Code", available: "Disponible pour une alternance M1/M2",
    flyLines: ["Wiiiii !", "Accrochez-vous !", "Livraison express !", "Raccourci aérien !"], flyChute: "Parachute ouvert ☂", mapHint: "Cliquez une ville pour y sauter"
  },
  en: {
    departures: "Departures", time: "Time", flight: "Flight", destination: "Destination", gate: "Gate", status: "Status",
    onTime: "On time", boarding: "Boarding", from: "Bordeaux · BOD",
    homeKicker: "Seeking work-study M1 / M2 · Full-stack dev", homeTitle: "Former travel agent,<br>future full-stack developer.",
    homeLead: "Pick a flight on the board. Each destination opens a world you explore by scooter.",
    classic: "Classic version", immersive: "Immersive version", skip: "Skip", skipHint: "Esc to skip",
    takeoff: "Take-off", cruise: "Cruising", landing: "Landing",
    toAirport: "Airport", toAirportLong: "Back to the airport", sound: "Sound", lang: "FR",
    exitPrompt: "Exit to the central airport", exitBtn: "Take the airport road", exitKey: "Enter",
    controls: "↑ go · ↓ brake / reverse · ← → steer", readingZone: "Reading zone",
    welcome: "Welcome", nextWorld: "Next world", bridge: "Ocean bridge", returnFlight: "Back to the terminal",
    mobileHint: "Tip: landscape mode is more comfortable.", kmh: "km/h", close: "Close",
    copy: "Copy", copied: "Copied", cvBtn: "Download my CV",
    postcardTitle: "Write a postcard", postcardName: "Your name", postcardMsg: "Your message",
    postcardSend: "Open in my mail app", postcardNote: "The button drafts an email in your mail app. If nothing opens, copy the address above.",
    sections: { about: "About", journey: "Career change", skills: "Skills", experience: "Experience", projects: "Projects", contact: "Contact" },
    seeCode: "Code", available: "Available for a Master's work-study (M1/M2)",
    flyLines: ["Wheeee!", "Hold on tight!", "Express delivery!", "Air shortcut!"], flyChute: "Parachute open ☂", mapHint: "Click a city to jump there"
  }
};

/* --------------------------------------------------------------------------
   Les cinq mondes, dans l'ordre de la boucle routière.
   -------------------------------------------------------------------------- */
const WORLDS = [
  {
    id: "france", section: "about", code: "CDG", flight: "AM 101", gate: "A01", time: "08:15",
    country: { fr: "France", en: "France" }, label: { fr: "À propos", en: "About me" }, accent: "#6fa8ff",
    cities: [
      {
        id: "paris", amb: "paris", name: "Paris",
        panel: {
          fr: {
            kicker: "Paris · À propos", title: "Bonjour, moi c'est Annabelle.",
            lead: "Développeuse full-stack en alternance, basée à Bordeaux. J'ai passé quinze ans à organiser des voyages avant de passer de l'autre côté de l'écran.",
            items: [
              ["Aujourd'hui", "En Bachelor Coordinateur de projets informatiques, en alternance chez DBF Automobiles à Bruges (33), sur une stack PHP natif, JavaScript, MySQL et PostgreSQL."],
              ["Objectif", "Poursuivre jusqu'au M2 en alternance dans le développement, avec une curiosité forte pour l'IA appliquée au code."],
              ["Ma façon de travailler", "Organisée, autonome, curieuse. J'aime comprendre un besoin avant d'écrire la première ligne."],
              ["Hors écran", "12 ans de gymnastique (dont 5 en sport-études), 18 ans de volley dont 6 au niveau national, et un an en Australie en PVT."]
            ],
            tags: ["Bordeaux", "Alternance", "Full-stack", "Français · Anglais"]
          },
          en: {
            kicker: "Paris · About me", title: "Hi, I'm Annabelle.",
            lead: "Full-stack developer on a work-study programme, based in Bordeaux. I spent fifteen years organising trips before moving to the other side of the screen.",
            items: [
              ["Today", "Bachelor's in IT project coordination, work-study at DBF Automobiles in Bruges (near Bordeaux), on a plain PHP, JavaScript, MySQL and PostgreSQL stack."],
              ["Goal", "Carry on to a Master's (M2) through work-study in development, with a strong interest in AI applied to code."],
              ["How I work", "Organised, autonomous, curious. I like to understand a need before writing the first line."],
              ["Off screen", "12 years of gymnastics (5 in a sports-study programme), 18 years of volleyball including 6 at national level, and a year in Australia on a working holiday visa."]
            ],
            tags: ["Bordeaux", "Work-study", "Full-stack", "French · English"]
          }
        }
      },
      {
        id: "bordeaux", amb: "bordeaux", name: "Bordeaux",
        panel: {
          fr: {
            kicker: "Bordeaux · Ma reconversion", title: "Du billet d'avion au code.",
            lead: "Ma reconversion s'est construite étape par étape, comme un itinéraire avec ses correspondances.",
            items: [
              ["2012 → 2013", "Titre professionnel Conseiller Séjours et Voyages, AFPA Bayonne."],
              ["2010 → 2025", "Quinze ans dans le tourisme : relation client, billetterie affaires, outils GDS."],
              ["2025 → 2026", "Titre professionnel Développeur Web et Web Mobile (Bac+2), La Piscine Bordeaux."],
              ["Depuis sept. 2026", "Bachelor Coordinateur de projets informatiques, en alternance chez DBF Automobiles."],
              ["Ce que je garde du voyage", "Lire une demande complexe, trouver une solution qui tient la route, respecter les délais. C'est déjà la moitié du métier de dev."]
            ],
            tags: ["DWWM · Bac+2", "Bachelor · Bac+3", "Prochaine escale : M1/M2"]
          },
          en: {
            kicker: "Bordeaux · Career change", title: "From plane tickets to code.",
            lead: "My career change was built one step at a time, like an itinerary with its connections.",
            items: [
              ["2012 → 2013", "Professional title in travel consulting, AFPA Bayonne."],
              ["2010 → 2025", "Fifteen years in tourism: customer relations, business ticketing, GDS tools."],
              ["2025 → 2026", "Web and Mobile Web Developer professional title (2-year degree level), La Piscine Bordeaux."],
              ["Since Sept 2026", "Bachelor's in IT project coordination, work-study at DBF Automobiles."],
              ["What travel taught me", "Reading a complex request, finding a solution that holds up, meeting deadlines. That's already half of a developer's job."]
            ],
            tags: ["DWWM · 2-year", "Bachelor · 3-year", "Next stop: Master's"]
          }
        }
      }
    ]
  },
  {
    id: "usa", section: "skills", code: "LAX", flight: "AM 202", gate: "B12", time: "09:40",
    country: { fr: "États-Unis", en: "United States" }, label: { fr: "Compétences", en: "Skills" }, accent: "#ff8a5b",
    cities: [
      {
        id: "losangeles", amb: "losangeles", name: "Los Angeles",
        panel: {
          fr: { kicker: "Los Angeles · Web et mobile", title: "Web et mobile",
            lead: "Je pars d'une maquette et j'en fais une page qui s'adapte à l'écran, puis une interface qui réagit, sur le web comme sur mobile.",
            items: [["HTML5 · CSS", "Mises en page responsives en Flexbox et Grid, avec Bootstrap quand le projet s'y prête."], ["JavaScript", "Manipulation du DOM, événements, appels d'API asynchrones."], ["React · Angular", "Composants, routage avec React Router, données venues d'une API. React est ce que je pratique cette année en Bachelor."], ["Node.js", "JavaScript côté serveur."], ["Mobile et jeu", "Swift, Kotlin et Unity."]],
            tags: ["HTML5", "CSS", "JavaScript", "React", "Angular", "Node.js", "Swift", "Kotlin", "Unity", "Vite", "Bootstrap"] },
          en: { kicker: "Los Angeles · Web and mobile", title: "Web and mobile",
            lead: "I start from a mock-up and turn it into a page that adapts to the screen, then into an interface that responds, on the web as on mobile.",
            items: [["HTML5 · CSS", "Responsive layouts with Flexbox and Grid, and Bootstrap when the project calls for it."], ["JavaScript", "DOM manipulation, events, asynchronous API calls."], ["React · Angular", "Components, routing with React Router, data loaded from an API. React is what I practise this year in my Bachelor's."], ["Node.js", "JavaScript on the server side."], ["Mobile and games", "Swift, Kotlin and Unity."]],
            tags: ["HTML5", "CSS", "JavaScript", "React", "Angular", "Node.js", "Swift", "Kotlin", "Unity", "Vite", "Bootstrap"] }
        }
      },
      {
        id: "newyork", amb: "newyork", name: "New York",
        panel: {
          fr: { kicker: "New York · Langages et back-end", title: "Langages et back-end",
            lead: "Java, C#, Python, PHP, JavaScript et TypeScript, avec PHP tous les jours en entreprise et Symfony sur mes projets de formation.",
            items: [["Langages", "Java, C#, Python, PHP, JavaScript et TypeScript."], ["PHP natif", "Mon outil quotidien en alternance chez DBF Automobiles."], ["Symfony", "Contrôleurs, entités Doctrine, formulaires et gabarits Twig : la base de MoovBiz Travel."], ["Comptes utilisateurs", "Inscription, connexion, sessions et réinitialisation du mot de passe par e-mail, codées sans framework dans Kanbanio."]],
            tags: ["Java", "C#", "Python", "PHP", "JavaScript", "TypeScript", "Symfony", "Twig", "MVC"] },
          en: { kicker: "New York · Languages and back-end", title: "Languages and back-end",
            lead: "Java, C#, Python, PHP, JavaScript and TypeScript, with PHP every day at work and Symfony on my training projects.",
            items: [["Languages", "Java, C#, Python, PHP, JavaScript and TypeScript."], ["Plain PHP", "My everyday tool in my work-study at DBF Automobiles."], ["Symfony", "Controllers, Doctrine entities, forms and Twig templates: the foundation of MoovBiz Travel."], ["User accounts", "Sign-up, login, sessions and password reset by email, written without a framework in Kanbanio."]],
            tags: ["Java", "C#", "Python", "PHP", "JavaScript", "TypeScript", "Symfony", "Twig", "MVC"] }
        }
      },
      {
        id: "lasvegas", amb: "lasvegas", name: "Las Vegas",
        panel: {
          fr: { kicker: "Las Vegas · Données", title: "Bases de données",
            lead: "Je modélise avant de créer les tables, puis j'écris les requêtes.",
            items: [["MySQL", "Requêtes SQL, jointures et opérations CRUD sur des bases relationnelles."], ["PostgreSQL", "Exploitation de bases MySQL et PostgreSQL en alternance."], ["MongoDB", "Base de données NoSQL orientée documents."], ["TypeORM", "ORM pour interroger la base depuis TypeScript."], ["Merise", "MCD puis MLD, pour poser les données avant le code."], ["Outils", "phpMyAdmin au quotidien, DBeaver, Doctrine et ses migrations sous Symfony."]],
            tags: ["SQL", "MySQL", "PostgreSQL", "MongoDB", "TypeORM", "Merise", "Doctrine", "phpMyAdmin", "DBeaver"] },
          en: { kicker: "Las Vegas · Data", title: "Databases",
            lead: "I model the data before creating tables, then write the queries.",
            items: [["MySQL", "SQL queries, joins and CRUD operations on relational databases."], ["PostgreSQL", "Running MySQL and PostgreSQL databases in my work-study."], ["MongoDB", "Document-oriented NoSQL database."], ["TypeORM", "ORM to query the database from TypeScript."], ["Merise", "Conceptual then logical data models, to settle the data before the code."], ["Tools", "phpMyAdmin day to day, DBeaver, Doctrine and its migrations with Symfony."]],
            tags: ["SQL", "MySQL", "PostgreSQL", "MongoDB", "TypeORM", "Merise", "Doctrine", "phpMyAdmin", "DBeaver"] }
        }
      },
      {
        id: "miami", amb: "miami", name: "Miami",
        panel: {
          fr: { kicker: "Miami · Collins Avenue · Méthodes et outils", title: "Méthodes et outils",
            lead: "Ce qui entoure le code : versionner, tester, mettre en ligne, s'organiser.",
            items: [["Git · GitHub · GitLab", "Chaque projet est versionné et publié."], ["Docker", "Conteneurisation des applications."], ["Tests et mise en ligne", "Premiers tests de bout en bout avec Playwright, déploiement sur Vercel et sur Cloudflare (Workers, pour mon assistante IA Maia)."], ["Organisation", "Méthodes Agile / Scrum et Kanban, maquettes sur Figma, suivi sur Trello."], ["À creuser", "L'IA appliquée au développement, une piste pour le master."]],
            tags: ["Git", "GitHub", "GitLab", "Docker", "Agile", "Scrum", "Playwright", "Vercel", "Cloudflare", "Figma"] },
          en: { kicker: "Miami · Collins Avenue · Methods and tools", title: "Methods and tools",
            lead: "What surrounds the code: versioning, testing, deploying, getting organised.",
            items: [["Git · GitHub · GitLab", "Every project is versioned and published."], ["Docker", "Containerisation of applications."], ["Testing and deployment", "First end-to-end tests with Playwright, deployment on Vercel and on Cloudflare (Workers, for my AI assistant Maia)."], ["Organisation", "Agile / Scrum and Kanban, mock-ups in Figma, tracking in Trello."], ["Next to explore", "AI applied to software development, a track for my Master's."]],
            tags: ["Git", "GitHub", "GitLab", "Docker", "Agile", "Scrum", "Playwright", "Vercel", "Cloudflare", "Figma"] }
        }
      }
    ]
  },
  {
    id: "japan", section: "experience", code: "HND", flight: "AM 303", gate: "C07", time: "11:05",
    country: { fr: "Japon", en: "Japan" }, label: { fr: "Expériences", en: "Experience" }, accent: "#ff6fa3",
    cities: [
      {
        id: "tokyo", amb: "tokyo", name: "Tokyo",
        panel: {
          fr: { kicker: "Tokyo · Depuis sept. 2026", title: "DBF Automobiles · Alternante développeuse",
            lead: "Bruges (33). Mon premier poste de développeuse, en parallèle de mon Bachelor.",
            items: [["Stack", "PHP natif et JavaScript, bases MySQL et PostgreSQL."], ["Rythme", "Alternance entreprise / école."], ["Ce que j'y apprends", "Travailler sur du code réel, en production, au sein d'une équipe."]],
            tags: ["PHP", "JavaScript", "MySQL", "PostgreSQL", "Alternance"] },
          en: { kicker: "Tokyo · Since Sept 2026", title: "DBF Automobiles · Work-study developer",
            lead: "Bruges, near Bordeaux. My first developer role, alongside my Bachelor's.",
            items: [["Stack", "Plain PHP and JavaScript, MySQL and PostgreSQL databases."], ["Rhythm", "Alternating between company and school."], ["What I'm learning", "Working on real production code within a team."]],
            tags: ["PHP", "JavaScript", "MySQL", "PostgreSQL", "Work-study"] }
        }
      },
      {
        id: "kyoto", amb: "kyoto", name: "Kyoto",
        panel: {
          fr: { kicker: "Kyoto · 2021 → 2025", title: "Havas Voyages · Billettiste affaires",
            lead: "Mérignac (33).",
            items: [["Missions", "Analyse et traitement de demandes complexes, recherche de solutions adaptées."], ["Transmission", "Formation des collaborateurs sur les outils métiers."], ["Côté dev", "Décortiquer un problème, tester des pistes, documenter la solution."]],
            tags: ["Analyse", "Formation", "Outils métiers"] },
          en: { kicker: "Kyoto · 2021 → 2025", title: "Havas Voyages · Business travel agent",
            lead: "Mérignac, near Bordeaux.",
            items: [["Role", "Analysing and handling complex requests, finding tailored solutions."], ["Training", "Trained colleagues on business tools."], ["The dev angle", "Breaking a problem down, testing leads, documenting the fix."]],
            tags: ["Analysis", "Training", "Business tools"] }
        }
      },
      {
        id: "osaka", amb: "osaka", name: "Osaka",
        panel: {
          fr: { kicker: "Osaka · 2018 → 2021", title: "CMS Vacances · Billettiste affaires",
            lead: "Bordeaux (33).",
            items: [["Outils techniques", "Utilisation des GDS et résolution de problèmes."], ["Mon premier « projet »", "Conception d'un système de suivi des remboursements : 35 K€ gagnés par an."], ["Côté dev", "C'est là que j'ai compris que j'aimais construire des outils."]],
            tags: ["GDS", "Résolution de problèmes", "35 K€ / an"] },
          en: { kicker: "Osaka · 2018 → 2021", title: "CMS Vacances · Business travel agent",
            lead: "Bordeaux.",
            items: [["Technical tools", "GDS systems and problem solving."], ["My first \"project\"", "Designed a refund tracking system that saved €35K a year."], ["The dev angle", "That's when I realised I loved building tools."]],
            tags: ["GDS", "Problem solving", "€35K / year"] }
        }
      },
      {
        id: "nara", amb: "nara", name: "Nara",
        panel: {
          fr: { kicker: "Nara · 2013 → 2015", title: "AGR Évasions · Agent de voyages",
            lead: "Langon (33).",
            items: [["Autonomie", "Gestion autonome de l'activité."], ["Organisation", "Priorisation des tâches et respect des délais selon les besoins clients."]],
            tags: ["Autonomie", "Priorisation", "Délais"] },
          en: { kicker: "Nara · 2013 → 2015", title: "AGR Évasions · Travel consultant",
            lead: "Langon, near Bordeaux.",
            items: [["Autonomy", "Ran the activity independently."], ["Organisation", "Prioritised tasks and met deadlines based on client needs."]],
            tags: ["Autonomy", "Prioritisation", "Deadlines"] }
        }
      },
      {
        id: "sapporo", amb: "sapporo", name: "Sapporo",
        panel: {
          fr: { kicker: "Sapporo · 2010 → 2012", title: "Telligo Cousins · Chargée clientèle",
            lead: "Bagneux (92). Là où tout a commencé.",
            items: [["Relation client", "Résolution de problèmes au quotidien."], ["Coordination", "Gestion de prestations multiples en parallèle."]],
            tags: ["Relation client", "Coordination"] },
          en: { kicker: "Sapporo · 2010 → 2012", title: "Telligo Cousins · Customer relations",
            lead: "Bagneux, near Paris. Where it all began.",
            items: [["Customer relations", "Everyday problem solving."], ["Coordination", "Handling several services in parallel."]],
            tags: ["Customer relations", "Coordination"] }
        }
      }
    ]
  },
  {
    id: "australia", section: "projects", code: "SYD", flight: "AM 404", gate: "D21", time: "13:30",
    country: { fr: "Australie", en: "Australia" }, label: { fr: "Projets", en: "Projects" }, accent: "#ffc24b",
    cities: [
      {
        id: "sydney", amb: "sydney", name: "Sydney",
        panel: {
          fr: { kicker: "Sydney · Extension de navigateur et IA", title: "MindBoard",
            lead: "Une extension Chrome et Firefox pour la veille : elle enregistre des liens, les organise sur un tableau blanc et s'appuie sur des modèles de langage gratuits.",
            items: [["Ce qu'elle fait", "Sauvegarde des pages web, résumés, cours et exercices générés par IA à partir de ses liens."], ["Technique", "API Node.js et TypeScript, base PostgreSQL, Docker Compose, modèles Groq, Gemini, Mistral et OpenRouter."], ["Ce que j'en retiens", "Brancher des modèles de langage dans une vraie application, avec une API et une base de données."]],
            tags: ["Node.js", "TypeScript", "PostgreSQL", "LLM", "Docker"], links: [["GitHub", "https://github.com/Annabelle-m/mindboard"]] },
          en: { kicker: "Sydney · Browser extension and AI", title: "MindBoard",
            lead: "A Chrome and Firefox extension for staying up to date: it saves links, organises them on a whiteboard and relies on free language models.",
            items: [["What it does", "Saves web pages, then generates summaries, courses and exercises with AI from your links."], ["Tech", "Node.js and TypeScript API, PostgreSQL database, Docker Compose, Groq, Gemini, Mistral and OpenRouter models."], ["What I learned", "Plugging language models into a real application, with an API and a database."]],
            tags: ["Node.js", "TypeScript", "PostgreSQL", "LLM", "Docker"], links: [["GitHub", "https://github.com/Annabelle-m/mindboard"]] }
        }
      },
      {
        id: "melbourne", amb: "melbourne", name: "Melbourne",
        panel: {
          fr: { kicker: "Melbourne · Application full-stack et IA", title: "Mon Dressing",
            lead: "Un styliste personnel gratuit basé sur l'IA : on numérise sa garde-robe en photos et l'application compose des tenues avec les vêtements que l'on possède.",
            items: [["Ce qu'elle fait", "L'IA détecte la catégorie, les couleurs et la saison de chaque vêtement, génère des tenues et propose un chat avec un styliste IA."], ["Technique", "React, API FastAPI, base Supabase et IA multimodale Gemini."], ["Usage", "Application web pensée pour le mobile, installable comme une PWA."]],
            tags: ["React", "FastAPI", "Supabase", "Gemini", "PWA"], links: [["Voir le site", "https://mondressing-seven.vercel.app"], ["GitHub", "https://github.com/Annabelle-m/mon_dressing"]] },
          en: { kicker: "Melbourne · Full-stack and AI application", title: "Mon Dressing",
            lead: "A free AI-powered personal stylist: you scan your wardrobe from photos and the app builds outfits from the clothes you own.",
            items: [["What it does", "AI detects each garment's category, colours and season, generates outfits and offers a chat with an AI stylist."], ["Tech", "React, FastAPI API, Supabase database and Gemini multimodal AI."], ["Use", "A mobile-first web app, installable as a PWA."]],
            tags: ["React", "FastAPI", "Supabase", "Gemini", "PWA"], links: [["View the site", "https://mondressing-seven.vercel.app"], ["GitHub", "https://github.com/Annabelle-m/mon_dressing"]] }
        }
      },
      {
        id: "brisbane", amb: "brisbane", name: "Brisbane",
        panel: {
          fr: { kicker: "Brisbane · API et architecture", title: "Helpdesk",
            lead: "Une application de gestion de tickets de support, avec une API REST et une interface web.",
            items: [["Back end", "API Node.js, Express et TypeScript, base PostgreSQL, authentification JWT."], ["Architecture", "Clean Architecture, droits fondés sur un bitmask de permissions, e-mails et audit déclenchés par des événements."], ["Front end", "Interface React avec Vite."]],
            tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "JWT", "Clean Architecture"], links: [["GitHub", "https://github.com/Annabelle-m/helpdesk_api"]] },
          en: { kicker: "Brisbane · API and architecture", title: "Helpdesk",
            lead: "A support ticket management application, with a REST API and a web interface.",
            items: [["Back end", "Node.js, Express and TypeScript API, PostgreSQL database, JWT authentication."], ["Architecture", "Clean Architecture, permissions based on a bitmask, emails and audit triggered by events."], ["Front end", "React interface built with Vite."]],
            tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "JWT", "Clean Architecture"], links: [["GitHub", "https://github.com/Annabelle-m/helpdesk_api"]] }
        }
      },
      {
        id: "goldcoast", amb: "goldcoast", name: "Gold Coast",
        panel: {
          fr: { kicker: "Gold Coast · Projet de fin de formation", title: "MoovBiz Travel",
            lead: "Une application Symfony pour organiser les déplacements professionnels. Mon ancien métier, version code.",
            items: [["Ce qu'elle fait", "Les collaborateurs demandent des vols, les administrateurs les valident, avec un budget suivi par collaborateur et des notifications par e-mail."], ["Technique", "PHP 8, Symfony 6.4, Doctrine, Twig, MySQL et tests PHPUnit."], ["Démarche", "Maquettes Figma, modélisation Merise, méthode Agile. Projet de fin d'année du titre DWWM."]],
            tags: ["Symfony", "PHP", "Doctrine", "MySQL", "Twig"], links: [["GitHub", "https://github.com/Annabelle-m/moovbiz-travel"]] },
          en: { kicker: "Gold Coast · Final training project", title: "MoovBiz Travel",
            lead: "A Symfony application to organise business travel. My former job, rewritten in code.",
            items: [["What it does", "Employees request flights, admins approve them, with a budget tracked per employee and email notifications."], ["Tech", "PHP 8, Symfony 6.4, Doctrine, Twig, MySQL and PHPUnit tests."], ["Approach", "Figma mock-ups, Merise data modelling, Agile method. Final project of my web developer diploma (DWWM)."]],
            tags: ["Symfony", "PHP", "Doctrine", "MySQL", "Twig"], links: [["GitHub", "https://github.com/Annabelle-m/moovbiz-travel"]] }
        }
      },
      {
        id: "uluru", amb: "uluru", name: "Uluru",
        panel: {
          fr: { kicker: "Uluru · Projet personnel", title: "Ce portfolio",
            lead: "Un portfolio-jeu qui relie mon ancien métier au nouveau. J'ai passé un an en Australie en PVT : il fallait bien un détour par ici.",
            items: [["Technique", "JavaScript sans framework, moteur 3D en WebGL écrit pour l'occasion, contenu bilingue piloté par les données."], ["Idée", "Chaque pays du tableau des départs est une section de mon CV."]],
            tags: ["JavaScript", "WebGL", "i18n", "UX"], links: [["GitHub", "https://github.com/Annabelle-m/portfolio-immersif"]] },
          en: { kicker: "Uluru · Personal project", title: "This portfolio",
            lead: "A game-like portfolio linking my former job to my new one. I spent a year in Australia on a working holiday visa, so a detour here felt right.",
            items: [["Tech", "Framework-free JavaScript, a WebGL 3D engine written for the occasion, data-driven bilingual content."], ["Idea", "Each country on the departures board is a section of my CV."]],
            tags: ["JavaScript", "WebGL", "i18n", "UX"], links: [["GitHub", "https://github.com/Annabelle-m/portfolio-immersif"]] }
        }
      }
    ]
  },
  {
    id: "namibia", section: "contact", code: "WDH", flight: "AM 505", gate: "E05", time: "16:50",
    country: { fr: "Namibie", en: "Namibia" }, label: { fr: "Contact", en: "Contact" }, accent: "#ff9d5c",
    cities: [
      {
        id: "windhoek", amb: "windhoek", name: "Windhoek", contact: true,
        panel: {
          fr: { kicker: "Windhoek · Contact", title: "On se parle ?",
            lead: "Je cherche une alternance M1/M2 en développement. Écrivez-moi, je réponds vite.",
            items: [["Basée à", "Bordeaux · télétravail ou présentiel · permis B."]],
            tags: ["Alternance M1/M2", "Développement", "Bordeaux"] },
          en: { kicker: "Windhoek · Contact", title: "Shall we talk?",
            lead: "I'm looking for a Master's work-study position (M1/M2) in development. Drop me a line, I reply quickly.",
            items: [["Based in", "Bordeaux, France · remote or on-site · driving licence."]],
            tags: ["Master's work-study", "Development", "Bordeaux"] }
        }
      },
      {
        id: "sossusvlei", amb: "sossusvlei", name: "Sossusvlei", postcard: true,
        panel: {
          fr: { kicker: "Sossusvlei · Dernière escale", title: "Prochaine destination : votre équipe.",
            lead: "Sous le ciel le plus étoilé du monde, une carte postale à m'envoyer.",
            items: [], tags: [] },
          en: { kicker: "Sossusvlei · Last stop", title: "Next destination: your team.",
            lead: "Under the starriest sky on Earth, a postcard to send me.",
            items: [], tags: [] }
        }
      }
    ]
  }
];

/* Textes propres à la v2 (réseau routier et hub) */
Object.assign(UI.fr, {
  shortcutPrompt: "Hub central · retour à l'accueil", shortcutBtn: "Prendre la bretelle", shortcutArmed: "Bretelle sélectionnée", shortcutSide: { 1: "serrez à droite", "-1": "serrez à gauche" },
  hubTitle: "Hub central · Correspondances", hubLead: "D'ici, toutes les destinations sont à un trajet. Où allez-vous ?", hubHome: "Terminal · retour à l'accueil",
  continueHint: "↑ pour reprendre la route", closeAndGo: "Reprendre la route", noGL: "Votre navigateur ne permet pas l'affichage 3D. La version classique s'ouvre à la place.",
  controls: "↑ avancer · ↓ freiner / reculer · ← → se décaler", loading: "Chargement du décor…", hallLoading: "Préparation du voyage…", hallEnter: "Entrer dans l'aéroport"
});
Object.assign(UI.en, {
  shortcutPrompt: "Central hub · back home", shortcutBtn: "Take the exit", shortcutArmed: "Exit selected", shortcutSide: { 1: "keep right", "-1": "keep left" },
  hubTitle: "Central hub · Connections", hubLead: "From here, every destination is one ride away. Where to next?", hubHome: "Terminal · back to home",
  continueHint: "↑ to get back on the road", closeAndGo: "Back on the road", noGL: "Your browser can't display 3D. Opening the classic version instead.",
  controls: "↑ go · ↓ brake / reverse · ← → move across", loading: "Loading scenery…", hallLoading: "Getting ready to travel…", hallEnter: "Enter the airport"
});
