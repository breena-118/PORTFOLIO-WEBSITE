// Central editable content. Facts: supplied 2026 resume; links: verified profiles/repositories.
export const profile = {
  name: 'Breena', fullName: 'Breena B J',
  role: 'Computer Science student · Developer · Creative studio co-founder',
  intro: 'I’m a Computer Science student at SRMIST, exploring the space where technology, creativity and people meet. I build software, tell stories, and co-founded Drift&Drafts to bring creative ideas into the world.',
  about: [
    'I like the moment an idea becomes something you can use, see or feel. Sometimes that means writing code. Sometimes it means finding the right words, a better layout, or a different way to tell a story.',
    'I’m studying Computer Science at SRM Institute of Science and Technology. Alongside programming and web development, I’m exploring AI, UI/UX design and undergraduate research. Student communities keep me learning from people as much as from projects. As a co-founder of Drift&Drafts, I’m also exploring entrepreneurship, brand storytelling and digital experiences.',
  ],
  githubUsername: 'breena-118', github: 'https://github.com/breena-118',
  linkedin: 'https://www.linkedin.com/in/breenabernad/',
  instagram: 'https://www.instagram.com/b_r.e.e.n.a/',
  workEmail: 'breenabernad.work@gmail.com', photo: '/images/breena-portrait-960.webp',
  resume: '/downloads/Breena-B-J-Resume.pdf',
  interests: ['Photography', 'Creative writing', 'Public speaking', 'Reading', 'Travelling', 'Movies', 'Public policy', 'Community building'],
  learning: ['Artificial intelligence', 'UI/UX design', 'Web development', 'Undergraduate research'],
};
export const skills = [
  { name: 'Programming', note: 'The foundations', items: ['Python', 'Java', 'C', 'C++', 'Tkinter', 'SQLite'] },
  { name: 'Web & interactive', note: 'Ideas, on screen', items: ['HTML', 'CSS', 'JavaScript', 'p5.js', 'p5.play', 'Netlify', 'Vercel'] },
  { name: 'Design & storytelling', note: 'A creative perspective', items: ['UI/UX design', 'Graphic design', 'Photography & editing', 'Video editing', 'Content creation'] },
  { name: 'Tools & collaboration', note: 'Building together', items: ['Git', 'GitHub', 'Arduino', 'Communication', 'Teamwork', 'Leadership'] },
];
export const journey = [
  { date: '2026 — Present', type: 'ENTREPRENEURSHIP', title: 'Co-founder & Website Developer', organization: 'Drift&Drafts', description: 'Co-founded a creative studio and designed, developed and launched its official website. Exploring creative strategy, digital experiences and collaborations.' },
  { date: '2025 — 2029', type: 'EDUCATION', title: 'Computer Science', organization: 'SRM Institute of Science and Technology', description: 'Undergraduate study in Computer Science. GPA: 9.59 / 10.' },
  { date: '2026 — Present', type: 'RESEARCH', title: 'Undergraduate Research Project', organization: 'SRM Institute of Science and Technology', description: 'Ongoing undergraduate research under faculty mentorship.' },
];
export const community = [
  { name: 'VYOMA AI', role: 'Core team' }, { name: 'Studique', role: 'Core team' },
  { name: 'F1 Community Chennai', role: 'Organiser' }, { name: 'WiitzEnd', role: 'Campus ambassador' },
  { name: 'SRM MUN Society', role: 'Delegate' }, { name: 'Zephyr Literary Club', role: 'Member' },
  { name: 'Directorate of Student Affairs & Fashion Club', role: 'Domain member' },
  { name: 'SAYS organisation', role: 'Volunteer' }, { name: 'CultEnt × Chennai', role: 'Member' },
  { name: 'VELITH × IND', role: 'Volunteer' },
];
export const recognitions = [
  { title: 'First place', context: 'TechKnow Exhibition · 2026', note: 'Soil Moisture Detector' },
  { title: 'Guest judge', context: 'Saveetha University · 2026' },
  { title: 'AI Tools Workshop', context: 'Be10x' },
];
export const certifications = ['Certified Web & Game Developer · since 2021', 'Karate certifications in Kata & Kumite'];
export const photos = [
  { path: 'breena-floral', alt: 'Breena smiling in a floral top', caption: 'A little everyday colour.' },
  { path: 'breena-campus', alt: 'Breena wearing a white shirt and blue lanyard', caption: 'A moment along the way.' },
  { path: 'breena-everyday', alt: 'Breena in a light embroidered top', caption: 'Another day, another frame.' },
];
export const allProjects = [
  {
    slug: 'drift-and-drafts', title: 'Drift&Drafts — Creative Studio Website', category: 'Web',
    kicker: 'CO-FOUNDER PROJECT · LIVE WEBSITE', featured: true, art: 'studio', status: 'Live website',
    description: 'From a blank canvas to a live digital home for the creative studio I co-founded. Designed and developed from scratch to introduce our brand, services and collaboration opportunities.',
    technology: ['Web development', 'UI/UX design', 'Brand storytelling', 'Netlify'],
    contribution: 'Designed, developed and deployed the official studio website from scratch, alongside my role as co-founder.',
    liveUrl: 'https://driftanddrafts.netlify.app/',
    details: [
      { title: 'The idea', text: 'Create a digital home for Drift&Drafts, a creative studio bringing brands, creators, ideas and experiences together.' },
      { title: 'What I built', text: 'Translated our studio identity into a website introducing the team, creative services and opportunities for client and team enquiries. The project connects visual design, storytelling and web development.' },
      { title: 'Where it stands', text: 'The website was launched on Netlify. It presents studio services, the team, a notice board for collaborations and volunteering, and studio notes. Our first projects are underway.' },
    ],
  },
  {
    slug: 'deadline-domino', title: 'Deadline Domino', category: 'Desktop Apps',
    kicker: 'COLLEGE PROJECT · APP IN DEVELOPMENT', featured: true, art: 'domino', status: 'Local prototype · App in development',
    image: '/images/deadline-domino-overview.webp', imageAlt: 'Deadline Domino desktop application overview with sample tasks and workload metrics',
    description: 'A desktop study planner that makes the ripple effect of missed study time visible. It schedules tasks around deadlines and availability, flags work that cannot fit and lets students explore recovery scenarios.',
    technology: ['Python', 'Tkinter', 'SQLite', 'PBKDF2-SHA256', 'Scheduling algorithms'],
    contribution: 'Worked on the college project and am continuing its development toward a more accessible app experience.',
    gallery: [
      { path: '/images/deadline-domino-plan.webp', alt: 'Study plan calendar with demo study sessions', caption: 'Study plan — scheduled sessions in the demo workspace.' },
      { path: '/images/deadline-domino-lab.webp', alt: 'What if lab for exploring changes to available study time', caption: 'What if lab — experiment with missed or recovered study time.' },
    ],
    details: [
      { title: 'The problem', text: 'A missed study session can affect several upcoming deadlines. The project helps students understand what still fits and where they need to recover time.' },
      { title: 'What works today', text: 'The desktop prototype includes local account creation and sign-in, separate user workspaces, project and task management, a study calendar, what-if previews, progress tracking, a focus timer, and JSON backup and CSV export.' },
      { title: 'Behind the scenes', text: 'Python and Tkinter power the interface. SQLite stores accounts and planner data locally. Passwords are salted and hashed using PBKDF2-SHA256. A deterministic earliest-deadline-first greedy algorithm allocates study sessions within available time and reports unmet work.' },
      { title: 'Current status & next steps', text: 'The prototype runs locally on a computer with Python and Tkinter. I am continuing development and exploring a future app release. Online access, cloud synchronization and a public app release are not available in this version.' },
    ],
  },
  {
    slug: 'soil-moisture-detector', title: 'Soil Moisture Detector', category: 'Hardware',
    kicker: 'FIRST PLACE · TECHKNOW 2026', featured: true, art: 'soil',
    description: 'An Arduino-based system that monitors soil conditions in real time. A hands-on connection between code and the world around us.',
    technology: ['Arduino', 'Soil sensing'], contribution: 'Built an Arduino-based soil-monitoring system.',
    details: [
      { title: 'The idea', text: 'Make soil conditions easier to observe through a system that monitors them in real time.' },
      { title: 'The build', text: 'Used Arduino to build a soil-moisture detector, bringing programming into a physical sensing project.' },
      { title: 'Recognition & next steps', text: 'Received first place at the TechKnow Exhibition 2026. IoT integration and a mobile application are future directions, rather than completed features.' },
    ],
  },
  {
    slug: 'hostel-budget-manager', title: 'Hostel Budget Manager', category: 'Web', art: 'budget', kicker: 'EVERYDAY PROBLEMS, PRACTICAL CODE',
    description: 'An expense tracker and splitter for shared hostel life: keep track of spending, manage budgets and divide group expenses.',
    technology: ['HTML', 'CSS', 'JavaScript', 'C++'],
    contribution: 'Built the web application and implemented expense splitting for roommates and group spending.',
    details: [
      { title: 'The idea', text: 'Give shared hostel spending a little more structure, with a way to track expenses and manage a common budget.' },
      { title: 'What it does', text: 'Tracks expenses and splits spending between roommates or groups. Budget tracking helps people keep an eye on financial habits and overspending.' },
      { title: 'The build', text: 'Developed using HTML, CSS, JavaScript and C++, combining web presentation with programming foundations.' },
    ],
  },
  {
    "slug": "personal-portfolio",
    "repository": "PORTFOLIO-WEBSITE",
    "title": "Personal Portfolio",
    "category": "Web",
    "art": "portfolio",
    "kicker": "2026 · PERSONAL WEBSITE",
    "status": "Live website",
    "description": "A responsive editorial portfolio bringing together my technical projects, creative work and learning journey.",
    "technology": [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Vercel"
    ],
    "contribution": "Built and maintain my personal portfolio, updating it as I learn and create new projects.",
    "url": "https://github.com/breena-118/PORTFOLIO-WEBSITE",
    "liveUrl": "https://breena-portfolio.vercel.app/",
    "details": [
      {
        "title": "The idea",
        "text": "One place to introduce my interests, technical work, education and creative practice."
      },
      {
        "title": "The build",
        "text": "A dependency-free Node.js build generates static HTML from reusable components. The site includes responsive navigation, a light and dark theme, project search and filtering, and a downloadable résumé."
      },
      {
        "title": "Deployment",
        "text": "Hosted on Vercel with source code maintained on GitHub."
      }
    ]
  },
  {
    slug: 'trex-runner', repository: 'Trex-Game', title: 'T-Rex Runner', category: 'Games', art: 'runner', kicker: 'JUMP. LEARN. REPEAT.', status: 'Learning project',
    description: 'A browser runner with jumping, obstacles, collision detection, score tracking, sound and a restart flow.',
    technology: ['JavaScript', 'p5.js', 'p5.play'],
    contribution: 'Created a browser-game learning project using sprites, game states and a continuous draw loop.',
    learning: 'Working with game states, sprite groups and a continuously running draw loop.',
    url: 'https://github.com/breena-118/Trex-Game', source: 'https://github.com/breena-118/Trex-Game/blob/main/sketch.js',
    details: [
      { title: 'The game', text: 'Jump over randomly selected obstacles, keep the run going and restart after a collision. The game tracks a score and plays sound effects.' },
      { title: 'Inside the code', text: 'The sketch uses PLAY and END states, sprite groups, a scrolling ground and a reset function. Speed increases with the score.' },
      { title: 'What I explored', text: 'Connecting keyboard input, animation, collision detection and state changes in a browser game.' },
    ],
  },
  {
    slug: 'treasure-collector', repository: 'Collecting-Treasure-Game', title: 'Treasure Collector', category: 'Games', art: 'treasure', kicker: 'A PLAYFUL EXPERIMENT', status: 'Learning project',
    description: 'A mouse-controlled game about collecting treasure, avoiding hazards and keeping the score climbing.',
    technology: ['JavaScript', 'p5.js', 'p5.play'],
    contribution: 'Created a browser-game learning project with object spawning, scoring and collision handling.',
    learning: 'Building movement, spawning objects and responding to collisions.',
    url: 'https://github.com/breena-118/Collecting-Treasure-Game', source: 'https://github.com/breena-118/Collecting-Treasure-Game/blob/main/sketch.js',
    details: [
      { title: 'The game', text: 'Move a runner with the mouse to collect cash, diamonds and jewellery. Contact with a sword ends the run.' },
      { title: 'Inside the code', text: 'A scrolling path, timed object spawning and sprite groups create the game loop. Different treasures contribute different point values.' },
      { title: 'What I explored', text: 'Mouse input, object lifetimes, collision responses and the transition between playing and game over.' },
    ],
  },
  {
    slug: 'healthcare-website', title: 'BB Healthcare Supplies', category: 'Web', art: 'healthcare', kicker: 'CLEARER DIGITAL EXPERIENCES',
    description: 'A healthcare supplies website focused on a clear structure, thoughtful branding and accessible product navigation.',
    technology: ['Web development', 'UI/UX design', 'Branding'],
    contribution: 'Developed the website with a focus on UI/UX design, branding and layout optimisation.',
    details: [
      { title: 'The idea', text: 'Create a structured, user-friendly website for BB Healthcare Supplies.' },
      { title: 'The focus', text: 'UI/UX design, branding and layout optimisation, with the aim of making products easier to navigate.' },
    ],
  },
  {
    slug: 'creative-design', title: 'Design & Branding', category: 'Creative', art: 'design', kicker: 'STORIES, IN VISUAL FORM',
    description: 'Logos, invitations, visiting cards and brand identity work, exploring how colour and layout tell a story.',
    technology: ['Graphic design', 'Visual storytelling', 'Layout'],
    contribution: 'Designed logos, invitations, visiting cards and brand identity materials.',
    details: [
      { title: 'The work', text: 'A collection of creative design and branding projects, including logos, invitations and visiting cards.' },
      { title: 'The approach', text: 'A focus on visual storytelling, colour theory and layout design across different formats.' },
    ],
  },
  {
    slug: 'hello-app', repository: 'hello-app', title: 'Hello App', category: 'Programming', art: 'terminal', kicker: 'START WITH A HELLO', status: 'Learning project',
    description: 'A small Java command-line app that greets the world or turns supplied names into a personalised greeting.',
    technology: ['Java', 'Git'], contribution: 'Practised Java basics and command-line arguments in a small public learning project.',
    learning: 'Practising command-line arguments, Java basics and a Git workflow.',
    url: 'https://github.com/breena-118/hello-app', source: 'https://github.com/breena-118/hello-app/blob/main/HelloApp.java',
    details: [
      { title: 'The app', text: 'Without arguments it prints “Hello, World!”. With names supplied on the command line, it joins them into a greeting.' },
      { title: 'What I explored', text: 'Java’s main method, command-line arguments, conditionals and String.join.' },
    ],
  },
  {
    "slug": "slingshot-physics",
    "repository": "AngryBirds",
    "title": "Slingshot Physics Game",
    "category": "Games",
    "art": "slingshot",
    "kicker": "2021 · GAME DEVELOPMENT PRACTICE",
    "status": "Learning project",
    "description": "An Angry Birds-inspired browser game exercise exploring a slingshot constraint and physics-based objects.",
    "technology": [
      "JavaScript",
      "p5.js",
      "Matter.js"
    ],
    "contribution": "Early game-development practice; the repository contains the Stage 3 constraint exercise, rather than an original commercial game.",
    "url": "https://github.com/breena-118/AngryBirds",
    "source": "https://github.com/breena-118/AngryBirds/blob/main/sketch.js",
    "details": [
      {
        "title": "The exercise",
        "text": "The repository README describes an Angry Birds Stage 3 exercise introducing a constraint."
      },
      {
        "title": "Inside the repository",
        "text": "The project contains a slingshot module, bird, pig, box, log and ground classes, plus p5.js and Matter.js browser libraries."
      }
    ]
  },
  {
    "slug": "supply-mission",
    "repository": "Project-23---SUPPLY-MISSION",
    "title": "Supply Mission",
    "category": "Games",
    "art": "supply",
    "kicker": "2021 · INTERACTIVE EXPERIMENT",
    "status": "Learning project",
    "description": "An early browser-game exercise featuring helicopter and package assets, using JavaScript and browser physics libraries.",
    "technology": [
      "JavaScript",
      "p5.js",
      "p5.play",
      "Matter.js"
    ],
    "contribution": "An early game-development learning project shared in my GitHub collection.",
    "url": "https://github.com/breena-118/Project-23---SUPPLY-MISSION",
    "source": "https://github.com/breena-118/Project-23---SUPPLY-MISSION/blob/main/sketch.js",
    "details": [
      {
        "title": "The project",
        "text": "Supply Mission includes an HTML entry point, a JavaScript sketch and helicopter and package artwork."
      },
      {
        "title": "The toolkit",
        "text": "The repository includes p5.js, p5.play and Matter.js. This is an archived learning exercise, not a current product."
      }
    ]
  },
  {
    "slug": "crumpled-balls",
    "repository": "Project---25-CRUMPLED-BALLS-",
    "title": "Crumpled Balls",
    "category": "Games",
    "art": "paper",
    "kicker": "2021 · PHYSICS PRACTICE",
    "status": "Learning project",
    "description": "A small JavaScript physics exercise with paper, dustbin and ground objects.",
    "technology": [
      "JavaScript",
      "p5.js",
      "Matter.js"
    ],
    "contribution": "Explored browser-based game development through an early practice project.",
    "url": "https://github.com/breena-118/Project---25-CRUMPLED-BALLS-",
    "source": "https://github.com/breena-118/Project---25-CRUMPLED-BALLS-/blob/main/sketch.js",
    "details": [
      {
        "title": "The project",
        "text": "The repository contains paper, dustbin and ground JavaScript modules, artwork and an HTML entry point."
      },
      {
        "title": "The toolkit",
        "text": "The files include p5.js and Matter.js. The project is part of my early game-development learning collection."
      }
    ]
  },

];
