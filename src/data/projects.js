/**
 * Structured portfolio project catalog.
 * Contains the six exact projects with verified titles, focus areas, and explicit
 * placeholders for missing details. Zero metrics, features, or screenshots are fabricated.
 */

export const PROJECT_CATEGORIES = [
  'All',
  'Systems & Operations',
  'Computer Vision',
  'Algorithms',
]

export const PROJECTS = [
  {
    id: 'intelligrid',
    index: '001',
    title: 'IntelliGrid',
    subtitle: 'Intelligent EV Charging Orchestration Platform.',
    category: 'Systems & Operations',
    year: '2026',
    aspectRatio: '16 / 10',
    editorialLayout: 'feature-left',
    accentTone: 'sage',
    plateVariant: 'intelligrid',
    imageSrc: '/assets/intelligrid-homepage.webp',
    fallbackSrc: '/assets/intelligrid-homepage.jpg',
    imageAlt:
      'IntelliGrid homepage showcasing the live EV charging network map across India and charger statistics',
    gallery: [
      {
        id: 'homepage',
        label: 'Homepage · Live Network Map',
        imageSrc: '/assets/intelligrid-homepage.webp',
        fallbackSrc: '/assets/intelligrid-homepage.jpg',
        imageAlt:
          'IntelliGrid homepage showcasing the live EV charging network map across India and charger statistics',
      },
      {
        id: 'dashboard',
        label: 'My EV · Personal Dashboard',
        imageSrc: '/assets/intelligrid-dashboard.webp',
        fallbackSrc: '/assets/intelligrid-dashboard.jpg',
        imageAlt:
          'IntelliGrid My EV dashboard displaying charging statistics, upcoming bookings, and favourite stations',
      },
    ],
    stack: ['React', 'Node.js', 'Express.js', 'SQLite', 'Supabase', 'MapLibre GL', 'Groq Qwen 27B'],
    summary:
      "IntelliGrid unifies India's fragmented EV charging ecosystem—station discovery, reservations, queues, trip planning, one wallet, and community charger hosting—in one platform.",
    caseStudy: {
      tagline: 'One account. One live charging map. One wallet. One platform.',
      overview:
        'IntelliGrid is an intelligent EV charging orchestration platform built to simplify the EV charging experience in India. By bringing multiple charging networks, public and private charging stations, reservations, route planning and payments into one unified ecosystem, IntelliGrid aims to make EV charging more accessible, reliable and convenient.',
      problemStatement: [
        "India's EV charging infrastructure is expanding, but the user experience remains fragmented. Drivers often need multiple applications, separate prepaid wallets and different accounts to access charging networks.",
        'Unreliable charger availability, range anxiety during long-distance journeys, inconsistent pricing and limited access to private charging infrastructure create additional friction.',
        'IntelliGrid addresses these challenges through a unified platform that connects charger discovery, reservations, payments and intelligent journey planning.',
      ],
      ourApproach:
        'We designed IntelliGrid around six interconnected modules, all operating through a shared account, charging map, wallet and API.',
      approachModules: [
        {
          num: '01',
          name: 'Booking',
          status: 'Implemented',
          description:
            'A smart reservation engine that allows drivers to reserve charging connectors in half-hour intervals. It checks operating hours, existing reservations, ongoing sessions and queue conditions to prevent booking conflicts.',
        },
        {
          num: '02',
          name: 'Moving Chargers',
          status: 'Proposed Extension',
          description:
            'A proposed mobile charging service that dispatches charging vans to EV drivers who cannot reach a charging station. The matching logic considers road ETA, current assignments and available energy capacity.',
        },
        {
          num: '03',
          name: 'Plan a Trip',
          status: 'Implemented',
          description:
            'An intelligent route-planning engine that simulates battery consumption across real roads and recommends charging stations, restaurants and overnight accommodation based on vehicle requirements.',
        },
        {
          num: '04',
          name: 'One Wallet',
          status: 'Implemented · v1 OCPI Simulated',
          description:
            'A unified wallet designed to support charging payments across different operators and community charging hosts. It maintains transaction records, wallet balances and GST invoices.',
        },
        {
          num: '05',
          name: 'AI Chatbot',
          status: 'Implemented',
          description:
            'A multilingual conversational assistant that allows users to discover chargers, book slots, manage queues, check wallet balances and plan trips through text or voice.',
        },
        {
          num: '06',
          name: 'Hosting',
          status: 'Implemented',
          description:
            'A peer-to-peer charging marketplace where individuals, hotels and businesses can list their idle charging infrastructure and earn from charging sessions.',
        },
      ],
      approachClosing:
        'All six modules are designed to operate as part of one integrated ecosystem.',
      keyFeatures: [
        'Unified Charger Discovery — Explore multiple charging networks through one interactive map.',
        'Smart Booking Engine — Reserve charging slots with availability checks and conflict prevention.',
        'Live Queue Management — Join queues remotely, monitor waiting times and manage your position.',
        'Intelligent Trip Planner — Simulate battery consumption and recommend charging and overnight stops.',
        'Unified Wallet — Manage top-ups, charging payments, transaction history and GST invoices.',
        'AI Voice Assistant — Interact through English, Hindi, Marathi and Hinglish using text or voice.',
        'Community Charger Hosting — Allow individuals and businesses to list idle chargers and earn revenue.',
        'Installable PWA — Access IntelliGrid through a mobile-friendly application with offline support.',
      ],
      technologyStack: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Framer Motion',
        'Node.js',
        'Express.js',
        'SQLite',
        'Supabase',
        'PostgreSQL',
        'JWT',
        'scrypt',
        'MapLibre GL',
        'OpenStreetMap',
        'CARTO',
        'OSRM',
        'Photon',
        'Groq',
        'Qwen 27B',
        'Whisper Large v3',
        'Web Speech API',
        'Vercel',
        'PWA',
        'GitHub',
      ],
      stackGroups: [
        { label: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'] },
        { label: 'Backend', items: ['Node.js', 'Express.js'] },
        { label: 'Database', items: ['SQLite', 'Supabase', 'PostgreSQL'] },
        { label: 'Authentication', items: ['JWT', 'scrypt'] },
        {
          label: 'Mapping & Routing',
          items: ['MapLibre GL', 'OpenStreetMap', 'CARTO', 'OSRM', 'Photon'],
        },
        {
          label: 'AI & Speech',
          items: ['Groq', 'Qwen 27B', 'Whisper Large v3', 'Web Speech API'],
        },
        { label: 'Deployment', items: ['Vercel', 'PWA', 'GitHub'] },
      ],
      systemArchitecture:
        'IntelliGrid follows a client-server architecture with a shared REST API connecting its web and mobile experiences.',
      architectureLayers: [
        {
          layer: 'Frontend',
          details: 'React, Vite, Tailwind CSS and Framer Motion.',
        },
        {
          layer: 'Mapping',
          details:
            'MapLibre GL, OpenStreetMap and CARTO for interactive maps, with OSRM for road routing and Photon for location search.',
        },
        {
          layer: 'Backend',
          details:
            'Node.js and Express.js providing REST APIs for authentication, stations, bookings, queues, charging sessions, wallet operations, trip planning and administration.',
        },
        {
          layer: 'Authentication',
          details: 'JWT-based authentication with scrypt password hashing.',
        },
        {
          layer: 'Database',
          details:
            'SQLite for server-local reads and Supabase PostgreSQL as the permanent data store, supported by a synchronization layer.',
        },
        {
          layer: 'AI Integration',
          details:
            'Groq-powered Qwen 27B for conversational actions and Whisper Large v3 for speech recognition.',
        },
        {
          layer: 'Deployment',
          details: 'Vercel hosting with an installable Progressive Web App.',
        },
      ],
      challengesAndLearnings:
        'Developing IntelliGrid required solving problems beyond the frontend experience.',
      challengeItems: [
        {
          title: 'Booking Concurrency',
          details:
            'Preventing multiple drivers from reserving the same connector required availability revalidation and locked booking operations.',
        },
        {
          title: 'Data Consistency',
          details:
            'Maintaining synchronized data between server-local SQLite databases and Supabase PostgreSQL required a dedicated synchronization approach.',
        },
        {
          title: 'Route Intelligence',
          details:
            'EV trip planning required considering vehicle-specific energy consumption, battery reserves, charging availability, driving hours and overnight stops.',
        },
        {
          title: 'Financial Integrity',
          details:
            'The wallet system uses an append-only transaction ledger, balance tracking and database-level constraints to prevent overdrafts.',
        },
        {
          title: 'AI Reliability',
          details:
            "The conversational assistant follows the same authentication and validation rules as the application's normal operations. Financial actions require user confirmation.",
        },
      ],
      challengesClosing:
        'The biggest learning was understanding how interconnected systems must coordinate data, infrastructure, security and user experience to deliver a reliable platform.',
      metrics: [
        {
          value: '6',
          label: 'Interconnected platform modules',
          badge: 'ARCHITECTURE',
        },
        {
          value: '590',
          label: 'Real charger locations (OpenStreetMap)',
          badge: 'ACTUAL SOURCED',
        },
        {
          value: '~10,000',
          label: 'Stations stated target map coverage',
          badge: 'PLATFORM TARGET',
        },
        {
          value: '4',
          label: 'Conversational languages (EN · HI · MR · Hinglish)',
          badge: 'MULTILINGUAL AI',
        },
      ],
      accuracyNotes: [
        'Booking, trip planning, wallet, chatbot and hosting represent implemented platform functionality.',
        'Moving Chargers is explicitly designed as a proposed service extension.',
        'OCPI operator payment settlement is simulated in Version 1 (no live charging hardware or external settlement claimed).',
      ],
      links: {
        githubUrl: null,
        liveDemoUrl: 'https://intelligrid-ev.vercel.app',
      },
    },
  },
  {
    id: 'integrated-cargo-system',
    index: '002',
    title: 'Integrated Cargo System',
    subtitle: 'Intelligent Cargo Loading & Route Planning.',
    category: 'Algorithms',
    domainLabel: 'Data Structures & Algorithms / Logistics Optimization',
    year: '[Year pending]',
    aspectRatio: '16 / 10',
    editorialLayout: 'feature-right',
    accentTone: 'ochre',
    plateVariant: 'cargo',
    imageSrc: '/assets/cargo-landing.webp',
    fallbackSrc: '/assets/cargo-landing.jpg',
    imageAlt:
      'Integrated Cargo System landing page featuring FODS C-Engine route topology across Pune, Mumbai, Nashik, Satara, and Kolhapur',
    gallery: [
      {
        id: 'landing',
        label: 'Landing Page',
        imageSrc: '/assets/cargo-landing.webp',
        fallbackSrc: '/assets/cargo-landing.jpg',
        imageAlt:
          'Integrated Cargo System landing page featuring FODS C-Engine route topology across Pune, Mumbai, Nashik, Satara, and Kolhapur',
      },
      {
        id: 'dashboard',
        label: 'Operations Dashboard',
        imageSrc: '/assets/cargo-dashboard.webp',
        fallbackSrc: '/assets/cargo-dashboard.jpg',
        imageAlt:
          'Integrated Cargo System Operations Dashboard displaying cargo status distribution, fleet overview, and logistics analytics',
      },
      {
        id: 'optimization',
        label: 'Cargo Optimization Interface',
        imageSrc: '/assets/cargo-optimization.webp',
        fallbackSrc: '/assets/cargo-optimization.jpg',
        imageAlt:
          'Integrated Cargo System optimization interface comparing truck candidates, knapsack scoring breakdown, and selected packages',
      },
    ],
    stack: [
      'Binary Knapsack Optimization',
      'Priority Queue',
      'Package Prioritization',
      'Fleet Management',
      'Graph Representation',
      "Dijkstra's Shortest Path Algorithm",
      'Route Planning',
      'Delivery Management',
    ],
    summary:
      'An intelligent cargo management and route optimization system that uses fundamental data structures and algorithms to optimize package selection, truck capacity utilization and multi-destination delivery routes.',
    caseStudy: {
      overview:
        'An intelligent cargo management and route optimization system that uses fundamental data structures and algorithms to optimize package selection, truck capacity utilization and multi-destination delivery routes. [Editable placeholder — add extended project overview here.]',
      problemStatement:
        '[Editable placeholder — define the cargo packing constraints, priority scheduling, and route-planning problem addressed.]',
      ourApproach:
        '[Editable placeholder — describe how binary knapsack allocation, priority queues, and shortest-path routing work together.]',
      keyFeatures: [
        'Binary Knapsack Optimization & Package Prioritization across fleet trucks',
        "Graph Representation & Dijkstra's Shortest Path Algorithm for multi-destination routes",
        '[Editable placeholder — add additional key feature details here]',
      ],
      technologyStack: [
        'Binary Knapsack Optimization',
        'Priority Queue',
        "Dijkstra's Shortest Path Algorithm",
        'Graph Representation',
        '[Editable placeholder — add implementation stack details]',
      ],
      systemArchitecture:
        '[Editable placeholder — document optimization engine modules, graph structures, and dashboard integration.]',
      challengesAndLearnings:
        '[Editable placeholder — note key engineering challenges and algorithmic takeaways.]',
      links: {
        githubUrl: null,
        liveDemoUrl: null,
      },
    },
  },
  {
    id: 'airport-operations-management-system',
    index: '003',
    title: 'Airport Operations Management System',
    subtitle: 'Full-Stack Airport Operations & Database Management.',
    category: 'Systems & Operations',
    domainLabel: 'Full-Stack Development / Database Management Systems',
    year: '[Year pending]',
    aspectRatio: '16 / 10',
    editorialLayout: 'feature-left',
    accentTone: 'terracotta',
    plateVariant: 'airport',
    imageSrc: '/assets/airport-control-center.webp',
    fallbackSrc: '/assets/airport-control-center.jpg',
    imageAlt:
      'Airport Operations Control Center displaying live flight telemetry, gate availability, passenger volume, FIDS, and terminal gate matrix',
    gallery: [
      {
        id: 'control-center',
        label: 'Airport Operations Control Center',
        imageSrc: '/assets/airport-control-center.webp',
        fallbackSrc: '/assets/airport-control-center.jpg',
        imageAlt:
          'Airport Operations Control Center displaying live flight telemetry, gate availability, passenger volume, FIDS, and terminal gate matrix',
      },
      {
        id: 'flight-deck',
        label: 'Flight Deck Command & Dispatch',
        imageSrc: '/assets/airport-flight-deck.webp',
        fallbackSrc: '/assets/airport-flight-deck.jpg',
        imageAlt:
          'Flight Deck Command & Dispatch pilot dashboard displaying active flight assignment AI101, assigned aircraft, and cockpit crew',
      },
      {
        id: 'passenger-hub',
        label: 'Passenger Flight & Baggage Hub',
        imageSrc: '/assets/airport-passenger-hub.webp',
        fallbackSrc: '/assets/airport-passenger-hub.jpg',
        imageAlt:
          'Passenger Flight & Baggage Hub self-service portal showing booked flights, tracked bags, and terminal gate details',
      },
    ],
    stack: [
      'Role-Based Dashboards',
      'Flight Management',
      'Airport and Gate Management',
      'Passenger and Ticket Management',
      'Baggage Tracking',
      'Crew and Aircraft Management',
      'MySQL Database Integration',
      'Backend API Architecture',
    ],
    summary:
      'An Airport Operations Management System designed to centralize and manage airport operations, including flights, airlines, aircraft, passengers, tickets, baggage, gates and crew.',
    caseStudy: {
      overview:
        'An Airport Operations Management System designed to centralize and manage airport operations, including flights, airlines, aircraft, passengers, tickets, baggage, gates and crew. [Editable placeholder — add extended project overview here.]',
      problemStatement:
        '[Editable placeholder — describe multi-role airport coordination and relational data integrity challenges.]',
      ourApproach:
        '[Editable placeholder — outline how role-based portals and MySQL schema orchestration streamline airport operations.]',
      keyFeatures: [
        'Role-Based Dashboards for Control Center, Flight Deck Pilots, and Passengers',
        'End-to-end Flight, Gate, Ticket, Baggage, Crew, and Aircraft Management',
        '[Editable placeholder — add additional verified workflow details here]',
      ],
      technologyStack: [
        'MySQL Database Integration',
        'Backend API Architecture',
        'Role-Based Dashboards',
        '[Editable placeholder — add frontend / backend framework details]',
      ],
      systemArchitecture:
        '[Editable placeholder — document relational MySQL tables, API routes, and role permissions.]',
      challengesAndLearnings:
        '[Editable placeholder — capture database modeling and full-stack engineering takeaways.]',
      links: {
        githubUrl: null,
        liveDemoUrl: null,
      },
    },
  },
  {
    id: 'netcolor',
    index: '004',
    title: 'NetColor',
    subtitle: 'Graph Coloring & Algorithmic Problem Solving.',
    category: 'Algorithms',
    domainLabel: 'Graph Theory / Network Optimization',
    year: '[Year pending]',
    aspectRatio: '16 / 10',
    editorialLayout: 'feature-right',
    accentTone: 'ochre',
    plateVariant: 'netcolor',
    imageSrc: '/assets/netcolor-landing.webp',
    fallbackSrc: '/assets/netcolor-landing.jpg',
    imageAlt:
      'NetColor landing page introducing network node connectivity and wireless communication visualization',
    gallery: [
      {
        id: 'landing',
        label: 'Landing Page',
        imageSrc: '/assets/netcolor-landing.webp',
        fallbackSrc: '/assets/netcolor-landing.jpg',
        imageAlt:
          'NetColor landing page introducing network node connectivity and wireless communication visualization',
      },
      {
        id: 'visualizer',
        label: 'Interference Graph Visualizer',
        imageSrc: '/assets/netcolor-visualizer.webp',
        fallbackSrc: '/assets/netcolor-visualizer.jpg',
        imageAlt:
          'NetColor Interference Graph Visualizer showing 3D interactive transceiver nodes, interfering edges, and frequency channel allocation',
      },
      {
        id: 'dashboard',
        label: 'Network Operations Dashboard',
        imageSrc: '/assets/netcolor-dashboard.webp',
        fallbackSrc: '/assets/netcolor-dashboard.jpg',
        imageAlt:
          'NetColor Network Operations Dashboard presenting active networks, channel distribution, and DSATUR, Greedy, and Welsh-Powell algorithm benchmarks',
      },
    ],
    stack: [
      'Graph Representation',
      'Graph Coloring',
      'Interference Detection',
      'Frequency Channel Allocation',
      'Algorithm Benchmarking',
      'Interactive 2D/3D Visualization',
    ],
    summary:
      'NetColor is an interactive network optimization and graph-coloring simulator designed to model wireless communication networks, visualize interference between network nodes, and optimize frequency-channel allocation.',
    caseStudy: {
      overview:
        'NetColor is an interactive network optimization and graph-coloring simulator designed to model wireless communication networks, visualize interference between network nodes, and optimize frequency-channel allocation. [Editable placeholder — add extended project overview here.]',
      problemStatement:
        '[Editable placeholder — define co-channel wireless interference constraints and graph-coloring objectives.]',
      ourApproach:
        '[Editable placeholder — outline how graph coloring algorithms and 2D/3D visualization help explore channel allocation.]',
      keyFeatures: [
        'Interactive 2D/3D Graph Representation & Interference Detection across nodes',
        'Frequency Channel Allocation & Algorithm Benchmarking (DSATUR, Greedy, Welsh-Powell)',
        '[Editable placeholder — add additional verified simulation details here]',
      ],
      technologyStack: [
        'Graph Coloring',
        'Algorithm Benchmarking',
        'Interactive 2D/3D Visualization',
        '[Editable placeholder — add language and visualization libraries]',
      ],
      systemArchitecture:
        '[Editable placeholder — describe graph topology modeling, coloring solver pipeline, and 3D canvas view.]',
      challengesAndLearnings:
        '[Editable placeholder — summarize algorithmic insights and visualization engineering takeaways.]',
      links: {
        githubUrl: null,
        liveDemoUrl: null,
      },
    },
  },
  {
    id: 'smart-traffic-signal-management-system',
    index: '005',
    title: 'Smart Traffic Signal Management System',
    subtitle: 'Computer Vision-Based Traffic Management using YOLOv8.',
    category: 'Computer Vision',
    year: '[Year pending]',
    aspectRatio: '16 / 9',
    editorialLayout: 'feature-left',
    accentTone: 'terracotta',
    plateVariant: 'traffic',
    imageSrc: null,
    imageAlt: '',
    stack: ['YOLOv8', 'Computer Vision', '[Supporting stack pending]'],
    summary:
      'Computer Vision-Based Traffic Management using YOLOv8. Detailed pipeline notes and visual assets are marked as content to be completed.',
    caseStudy: {
      overview:
        'Smart Traffic Signal Management System applies Computer Vision-Based Traffic Management using YOLOv8. [Editable placeholder — add project overview here.]',
      problemStatement:
        '[Editable placeholder — describe intersection congestion and dynamic signal timing challenges.]',
      ourApproach:
        '[Editable placeholder — explain how YOLOv8 vehicle detection informs traffic signal management.]',
      keyFeatures: [
        '[Editable placeholder — key feature 1, e.g. real-time vehicle detection with YOLOv8]',
        '[Editable placeholder — key feature 2, e.g. signal phase adjustment logic]',
      ],
      technologyStack: ['YOLOv8', 'Computer Vision', '[Editable placeholder — stack to be added]'],
      systemArchitecture:
        '[Editable placeholder — document frame input, YOLOv8 inference pipeline, and signal timing output.]',
      challengesAndLearnings:
        '[Editable placeholder — summarize vision pipeline tuning and real-time trade-offs.]',
      links: {
        githubUrl: null,
        liveDemoUrl: null,
      },
    },
  },
  {
    id: 'driver-drowsiness-detection-system',
    index: '006',
    title: 'Driver Drowsiness Detection System',
    subtitle: 'Real-Time Driver Monitoring using OpenCV and MediaPipe.',
    category: 'Computer Vision',
    year: '[Year pending]',
    aspectRatio: '4 / 3',
    editorialLayout: 'feature-right',
    accentTone: 'sage',
    plateVariant: 'drowsiness',
    imageSrc: null,
    imageAlt: '',
    stack: ['OpenCV', 'MediaPipe', 'Computer Vision'],
    summary:
      'Real-Time Driver Monitoring using OpenCV and MediaPipe. Detailed pipeline thresholds and visual assets are marked as content to be completed.',
    caseStudy: {
      overview:
        'Driver Drowsiness Detection System performs Real-Time Driver Monitoring using OpenCV and MediaPipe. [Editable placeholder — add project overview here.]',
      problemStatement:
        '[Editable placeholder — describe real-time driver fatigue detection requirements and latency constraints.]',
      ourApproach:
        '[Editable placeholder — explain how OpenCV video processing and MediaPipe facial landmarks monitor alertness.]',
      keyFeatures: [
        '[Editable placeholder — key feature 1, e.g. MediaPipe landmark tracking]',
        '[Editable placeholder — key feature 2, e.g. OpenCV real-time monitoring & alert trigger]',
      ],
      technologyStack: ['OpenCV', 'MediaPipe', 'Computer Vision'],
      systemArchitecture:
        '[Editable placeholder — document frame capture, landmark extraction, threshold checks, and alert handling.]',
      challengesAndLearnings:
        '[Editable placeholder — summarize lighting, frame-rate, and computer vision takeaways.]',
      links: {
        githubUrl: null,
        liveDemoUrl: null,
      },
    },
  },
]
