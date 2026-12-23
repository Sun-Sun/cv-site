/* ==========================================================================
   MAHMOOD MARZOOQ — PORTFOLIO DATA MODULE
   All CV details structured cleanly for easy future updates.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Mahmood Marzooq',
    role: 'Full-Stack & Backend Software Engineer',
    location: 'Adliya, Bahrain',
    email: 'mahmood.marzooq@gmail.com',
    phone: '+973 3633 4429',
    github: 'https://github.com/Sun-Sun',
    gitea: 'https://learn.reboot01.com/git/mmarzooq',
    linkedin: 'https://www.linkedin.com/in/mahmood-marzooq-522b5773'
  },

  quests: [
    {
      id: 'q1',
      code: 'QUEST 01 // ORIGIN',
      status: 'COMPLETED',
      yearShort: '2014',
      shortLabel: 'BSc (Hons) CS',
      org: 'University of Chester · United Kingdom',
      title: 'BSc (Hons) Computer Science',
      dates: 'Graduated 2014',
      coords: { x: 80, y: 145 },
      color: '#38bdf8',
      bullets: [
        'Completed Honours degree in Computer Science, establishing strong foundations in algorithms, software engineering, and systems design.',
        'Founded the University Futsal Society and scaled it to 70+ active members within its first year.',
        'Co-Captained the University Volleyball Team, growing student participation by 100%.'
      ],
      tags: ['Computer Science', 'Algorithms', 'Systems Foundations', 'Leadership']
    },
    {
      id: 'q2',
      code: 'QUEST 02 // BUILDER',
      status: 'COMPLETED',
      yearShort: '2014–16',
      shortLabel: 'Vitee · Sr Dev',
      org: 'Vitee · Bahrain',
      title: 'Senior Full-Stack & Mobile Developer',
      dates: 'Oct 2014 – Mar 2016',
      coords: { x: 240, y: 86 },
      color: '#60a5fa',
      bullets: [
        'Designed, built, and optimized backend PHP services and relational database queries supporting high-traffic event ticketing transactions.',
        'Developed web and mobile applications while establishing cross-platform coding standards to improve long-term maintainability.',
        'Collaborated closely on feature scoping, product roadmaps, and structured beta testing cycles to iterate on performance and UX.'
      ],
      tags: ['PHP', 'MySQL', 'Mobile Apps', 'High-Traffic Ticketing', 'Cross-Platform Standards']
    },
    {
      id: 'q3',
      code: 'QUEST 03 // ARCHITECT',
      status: 'ACTIVE ROLE',
      yearShort: '2016–Now',
      shortLabel: 'Octave · Solutions',
      org: 'Octave · Bahrain',
      title: 'Senior Solutions & Technical Proposal Manager',
      dates: 'Mar 2016 – Present',
      coords: { x: 405, y: 124 },
      color: '#818cf8',
      bullets: [
        'Partnered with software engineers and enterprise stakeholders across Oil & Gas, Utilities, and Petrochemical sectors to define system architectures, software specifications, and technical integration plans.',
        'Engineered internal workflow templates and automation tools that standardized technical documentation and significantly reduced solution turnaround times across global teams.',
        'Led end-to-end technical and commercial solution bids in the multi-million Euro/USD range across EMEA and MENA, contributing to enterprise contract wins exceeding $5M in the EU.'
      ],
      tags: ['Enterprise Architecture', 'System Specifications', 'Workflow Automation', '$5M+ EU Wins', 'EMEA & MENA']
    },
    {
      id: 'q4',
      code: 'QUEST 04 // SYSTEMS MASTERY',
      status: 'IN PROGRESS',
      yearShort: '2025–26',
      shortLabel: 'Reboot01 Intensive',
      org: 'Reboot01 Coding Institute (01 Edu) · Bahrain',
      title: 'Full-Stack & Systems Software Development Program',
      dates: 'Apr 2025 – Present',
      coords: { x: 560, y: 64 },
      color: '#c084fc',
      bullets: [
        'Intensive peer-to-peer, project-based software engineering curriculum focused on Go, JavaScript/TypeScript, Rust, graph algorithms, and real-time full-stack architecture.',
        'Built zero-dependency SPA/Virtual DOM frameworks, multiplayer WebSocket games, containerized Go social platforms, GraphQL SVG dashboards, and Edmonds-Karp network-flow solvers from scratch.',
        'Continuously shipping maintainable, low-dependency software with strict peer code audits and versioned migrations.'
      ],
      tags: ['Go (Golang)', 'JavaScript (ES6+)', 'Rust', 'WebSockets', 'GraphQL', 'Docker']
    }
  ],

  specs: {
    balanced: {
      title: 'LOADOUT // BALANCED FULL-STACK',
      // Order matches 6 radar axes: [Backend/Go, Frontend, Real-Time, Algorithms, Systems, Delivery]
      values: [94, 90, 92, 88, 91, 93],
      bars: [
        { key: 'backend', label: 'Backend & Go', score: 94, tone: 'blue', skills: ['Go (Golang)', 'SQL (SQLite, MySQL)', 'REST APIs', 'Concurrent Backend Systems', 'PHP', 'Node.js'] },
        { key: 'frontend', label: 'Frontend & SPA', score: 90, tone: 'violet', skills: ['JavaScript (ES6+)', 'Custom SPA / Virtual DOM', 'HTML5 & CSS3', 'UI/UX Prototyping (Figma)'] },
        { key: 'realtime', label: 'Real-Time & WS', score: 92, tone: 'blue', skills: ['WebSockets (Gorilla)', 'GraphQL', 'Automated Bots', 'JWT Authentication'] },
        { key: 'algorithms', label: 'Graphs & Logic', score: 88, tone: 'violet', skills: ['Graph & Pathfinding Algorithms', 'Rust', 'C++'] },
        { key: 'systems', label: 'Systems & Arch', score: 91, tone: 'blue', skills: ['Docker', 'Relational Schema Migrations', 'System Design', 'Git / Gitea'] },
        { key: 'delivery', label: 'Enterprise Delivery', score: 93, tone: 'violet', skills: ['Agile / Scrum', 'Technical Documentation', 'Cross-Platform Standards'] }
      ]
    },
    systems: {
      title: 'LOADOUT // GO & DISTRIBUTED SYSTEMS',
      values: [97, 80, 95, 93, 96, 89],
      bars: [
        { key: 'backend', label: 'Go & Concurrency', score: 97, tone: 'blue', skills: ['Go (Golang)', 'Concurrent Backend Systems', 'Rust', 'C++'] },
        { key: 'systems', label: 'Containers & Schema', score: 96, tone: 'violet', skills: ['Docker', 'Relational Schema Migrations', 'SQL (SQLite, MySQL)', 'System Design'] },
        { key: 'realtime', label: 'WebSockets & Auth', score: 95, tone: 'blue', skills: ['WebSockets (Gorilla)', 'JWT Authentication', 'REST APIs', 'GraphQL'] },
        { key: 'algorithms', label: 'Graph Pathfinding', score: 93, tone: 'violet', skills: ['Graph & Pathfinding Algorithms', 'Automated Bots'] },
        { key: 'delivery', label: 'Tech Architecture', score: 89, tone: 'blue', skills: ['Technical Documentation', 'Git / Gitea', 'Agile / Scrum'] },
        { key: 'frontend', label: 'Client Integration', score: 80, tone: 'violet', skills: ['JavaScript (ES6+)', 'Node.js'] }
      ]
    },
    frontend: {
      title: 'LOADOUT // FRONTEND & INTERACTIVE UI',
      values: [84, 96, 93, 84, 85, 92],
      bars: [
        { key: 'frontend', label: 'Custom SPA / VDOM', score: 96, tone: 'blue', skills: ['Custom SPA / Virtual DOM', 'JavaScript (ES6+)', 'HTML5 & CSS3'] },
        { key: 'realtime', label: 'Live Game & Chat UX', score: 93, tone: 'violet', skills: ['WebSockets (Gorilla)', 'GraphQL', 'Node.js'] },
        { key: 'delivery', label: 'UI/UX & Standards', score: 92, tone: 'blue', skills: ['UI/UX Prototyping (Figma)', 'Cross-Platform Standards', 'Agile / Scrum'] },
        { key: 'systems', label: 'API Integration', score: 85, tone: 'violet', skills: ['REST APIs', 'JWT Authentication', 'Git / Gitea'] },
        { key: 'backend', label: 'Full-Stack Bridge', score: 84, tone: 'blue', skills: ['Go (Golang)', 'PHP', 'Swift'] },
        { key: 'algorithms', label: 'Data Viz & Physics', score: 84, tone: 'violet', skills: ['Graph & Pathfinding Algorithms'] }
      ]
    }
  },

  skillGroups: [
    {
      title: 'Languages',
      items: ['Go (Golang)', 'JavaScript (ES6+)', 'Rust', 'SQL (SQLite, MySQL)', 'PHP', 'C++', 'Swift', 'HTML5 & CSS3']
    },
    {
      title: 'Web & Architecture',
      items: ['Custom SPA / Virtual DOM', 'WebSockets (Gorilla)', 'GraphQL', 'REST APIs', 'Node.js', 'Docker', 'Git / Gitea']
    },
    {
      title: 'Core Engineering',
      items: ['Concurrent Backend Systems', 'Graph & Pathfinding Algorithms', 'Relational Schema Migrations', 'JWT Authentication', 'Automated Bots']
    },
    {
      title: 'Practices & Design',
      items: ['Agile / Scrum', 'Technical Documentation', 'System Design', 'Cross-Platform Standards', 'UI/UX Prototyping (Figma)']
    }
  ],

  projects: [
    {
      id: 'bomberman',
      slot: 'SLOT 01',
      year: '2026',
      title: 'Bomberman DOM & Custom SPA Mini-Framework',
      subtitle: 'Zero-dependency Virtual DOM framework + real-time multiplayer Bomberman',
      summary: 'Built a custom reactive frontend framework from scratch and powered a live WebSocket multiplayer Bomberman arena directly on top of it.',
      categories: ['frontend', 'realtime'],
      stack: ['JavaScript (ES6+)', 'Custom SPA / Virtual DOM', 'WebSockets (Gorilla)', 'HTML5 & CSS3'],
      repoAccess: 'request',
      repoUrl: null,
      repoLabel: 'Source Code on Request',
      accessNote: 'Hosted on private Reboot01 Gitea — source code & live walkthrough available on request.',
      bullets: [
        'Architected a zero-dependency frontend JavaScript framework featuring declarative/virtual DOM abstraction, reactive state management, client-side routing, and custom event delegation.',
        'Built a real-time multiplayer Bomberman game directly on top of the custom framework, synchronizing player movement, bomb detonation physics, collision detection, and live lobby chat over WebSockets.'
      ]
    },
    {
      id: 'social-network',
      slot: 'SLOT 02',
      year: '2026',
      title: 'Social Network — Full-Stack Community Platform',
      subtitle: 'Containerized Go + SQLite social app with live chat & follower graphs',
      summary: 'Full-stack community platform with session auth, public/private access controls, group events, real-time messaging, and Dockerized deployment.',
      categories: ['go', 'realtime', 'frontend'],
      stack: ['Go (Golang)', 'JavaScript (ES6+)', 'SQL (SQLite, MySQL)', 'WebSockets (Gorilla)', 'Docker', 'Relational Schema Migrations'],
      repoAccess: 'request',
      repoUrl: null,
      repoLabel: 'Source Code on Request',
      accessNote: 'Hosted on private Reboot01 Gitea — source code & live walkthrough available on request.',
      bullets: [
        'Engineered a full-stack social web application with session-based authentication, public/private profile access controls, follower graphs, group event coordination, and real-time private and group messaging.',
        'Designed versioned SQLite database migrations and containerized the backend and frontend services with Docker for reproducible deployment.'
      ]
    },
    {
      id: 'graphql-dashboard',
      slot: 'SLOT 03',
      year: '2026',
      title: 'GraphQL Student Analytics Dashboard',
      subtitle: 'JWT-authenticated GraphQL client with custom data-driven SVG telemetry',
      summary: 'Interactive developer analytics dashboard rendering dynamic SVG charts for XP progression, code audit ratios, and project completion metrics.',
      categories: ['frontend'],
      stack: ['GraphQL', 'JavaScript (ES6+)', 'JWT Authentication', 'HTML5 & CSS3'],
      repoAccess: 'request',
      repoUrl: null,
      repoLabel: 'Source Code on Request',
      accessNote: 'Hosted on private Reboot01 Gitea — source code & live walkthrough available on request.',
      bullets: [
        'Developed an interactive developer analytics dashboard querying a GraphQL API with JWT authentication.',
        'Rendered dynamic, data-driven SVG charts visualizing XP progression, code audit ratios, and project completion metrics without heavy charting libraries.'
      ]
    },
    {
      id: 'realtime-forum',
      slot: 'SLOT 04',
      year: '2026',
      title: 'Real-Time Forum & Live Presence Engine',
      subtitle: 'Single-page forum & instant messenger powered by Gorilla WebSockets',
      summary: 'SPA discussion forum and instant chat platform featuring persistent history, live online/offline presence, and typing-in-progress indicators.',
      categories: ['go', 'realtime', 'frontend'],
      stack: ['Go (Golang)', 'JavaScript (ES6+)', 'SQL (SQLite, MySQL)', 'WebSockets (Gorilla)', 'Concurrent Backend Systems'],
      repoAccess: 'request',
      repoUrl: null,
      repoLabel: 'Source Code on Request',
      accessNote: 'Hosted on private Reboot01 Gitea — source code & live walkthrough available on request.',
      bullets: [
        'Built a single-page real-time discussion forum and instant messaging platform backed by Go and SQLite.',
        'Implemented persistent chat history, live online/offline presence tracking, and real-time typing-in-progress indicators over Gorilla WebSockets.'
      ]
    },
    {
      id: 'lem-in',
      slot: 'SLOT 05',
      year: '2025',
      title: 'Lem-in — Network-Flow & Pathfinding Optimizer',
      subtitle: 'BFS & Edmonds-Karp multi-agent graph routing solver in Go',
      summary: 'Graph traversal and max-flow optimization engine routing concurrent multi-agent traffic across complex graphs in the minimum number of turns.',
      categories: ['go', 'algorithms'],
      stack: ['Go (Golang)', 'Graph & Pathfinding Algorithms', 'Concurrent Backend Systems'],
      repoAccess: 'request',
      repoUrl: null,
      repoLabel: 'Source Code on Request',
      accessNote: 'Hosted on private Reboot01 Gitea — source code & live walkthrough available on request.',
      bullets: [
        'Implemented a graph traversal and network-flow optimization solver in Go using BFS and Edmonds-Karp pathfinding algorithms.',
        'Optimized disjoint path selection and turn scheduling to route multi-agent traffic across complex colony graphs in the minimum number of turns.'
      ]
    },
    {
      id: 'groupie-tracker',
      slot: 'SLOT 06',
      year: '2025',
      title: 'Groupie Tracker & Geospatial Visualizations',
      subtitle: 'Full-stack Go web service with multi-criteria search & tour timelines',
      summary: 'Consumes external artist and tour REST APIs to deliver interactive multi-criteria filtering, timelines, and geospatial tour visualizations.',
      categories: ['go', 'frontend'],
      stack: ['Go (Golang)', 'REST APIs', 'HTML5 & CSS3'],
      repoAccess: 'request',
      repoUrl: null,
      repoLabel: 'Source Code on Request',
      accessNote: 'Hosted on private Reboot01 Gitea — source code & live walkthrough available on request.',
      bullets: [
        'Created a full-stack Go web service consuming external artist and tour REST APIs with resilient server-side handling.',
        'Built multi-criteria search filtering alongside interactive timeline and location visualizations.'
      ]
    },
    {
      id: 'discord-bot',
      slot: 'SLOT 07',
      year: 'GitHub',
      title: 'Custom Discord Automation Bot',
      subtitle: 'Event-driven Node.js bot for custom commands & server workflows',
      summary: 'Event-driven Discord automation bot handling custom command parsing, automated server workflows, and external API integrations.',
      categories: ['algorithms', 'realtime'],
      stack: ['Node.js', 'JavaScript (ES6+)', 'Automated Bots', 'REST APIs'],
      repoAccess: 'public',
      repoUrl: 'https://github.com/Sun-Sun',
      repoLabel: 'View on GitHub',
      accessNote: null,
      bullets: [
        'Developed and maintained an event-driven Discord bot handling custom command parsing and modular handler routing.',
        'Automated community server workflows and integrated external REST APIs for live utility responses.'
      ]
    }
  ]
};
