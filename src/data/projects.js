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
    title: 'Integrated Cargo Loading and Route Planning System',
    subtitle: 'C-Engine Cargo Allocation & Delivery Route Optimization.',
    category: 'Algorithms',
    domainLabel: 'C Programming / Data Structures & Algorithms',
    year: '[Year pending]',
    aspectRatio: '16 / 10',
    editorialLayout: 'feature-right',
    accentTone: 'ochre',
    plateVariant: 'cargo',
    imageSrc: '/assets/cargo-landing.webp',
    fallbackSrc: '/assets/cargo-landing.jpg',
    imageAlt:
      'Integrated Cargo Loading and Route Planning System landing page featuring FODS C-Engine route topology across Pune, Mumbai, Nashik, Satara, and Kolhapur',
    gallery: [
      {
        id: 'landing',
        label: 'Landing Page',
        imageSrc: '/assets/cargo-landing.webp',
        fallbackSrc: '/assets/cargo-landing.jpg',
        imageAlt:
          'Integrated Cargo Loading and Route Planning System landing page featuring FODS C-Engine route topology across Pune, Mumbai, Nashik, Satara, and Kolhapur',
      },
      {
        id: 'dashboard',
        label: 'Operations Dashboard',
        imageSrc: '/assets/cargo-dashboard.webp',
        fallbackSrc: '/assets/cargo-dashboard.jpg',
        imageAlt:
          'Integrated Cargo Loading and Route Planning System Operations Dashboard displaying cargo status distribution, fleet overview, and logistics analytics',
      },
      {
        id: 'optimization',
        label: 'Cargo Optimization Interface',
        imageSrc: '/assets/cargo-optimization.webp',
        fallbackSrc: '/assets/cargo-optimization.jpg',
        imageAlt:
          'Integrated Cargo Loading and Route Planning System optimization interface comparing truck candidates, knapsack scoring breakdown, and selected packages',
      },
    ],
    stack: [
      'C Programming',
      '0/1 Knapsack',
      "Dijkstra's Algorithm",
      'Nearest Neighbour',
      '2-Opt',
      'Priority Queues',
      'Linked Lists',
      'Adjacency Lists',
    ],
    summary:
      'An automated cargo loading and route planning system built in C with core data structures and algorithms—combining deadline and urgency prioritization, 0/1 Knapsack truck allocation, Dijkstra shortest paths, and Nearest Neighbour + 2-Opt delivery routing.',
    caseStudy: {
      tagline:
        'Built in C with arrays, adjacency lists, priority queues, linked lists, 0/1 Knapsack, Dijkstra, Nearest Neighbour, and 2-Opt.',
      overview:
        'Cargo transportation coordinates package intakes, truck capacity, and delivery paths across road networks. Built in C using fundamental data structures—arrays, adjacency lists, priority queues, and linked lists—for low runtime overhead and predictable memory bounds, the system automates package management, fleet allocation, and route optimization, surfaced alongside web visualization views for topology inspection and dispatch breakdowns.',
      problemStatement: [
        'Manual cargo management leads to poor resource utilization and organization, scheduling friction, and delayed dispatches across multi-destination delivery networks.',
        'Balancing package urgency, deadlines, and cargo categories against finite truck payload volumes often results in underfilled vehicles and inefficient dispatch sequences.',
      ],
      ourApproach:
        'The workflow organizes cargo allocation and multi-stop vehicle routing into a six-stage C processing pipeline backed by purpose-built memory structures and combinatorial optimization:',
      approachModules: [
        {
          num: '01',
          name: 'Package Registration',
          status: 'Data Structs',
          description:
            'Record package ID, item details, weight, value, destination, and delivery deadline constraints in memory structs.',
        },
        {
          num: '02',
          name: 'Priority Calculation',
          status: 'Prioritization',
          description:
            'Compute ranking weights from urgency scores, delivery deadlines, and cargo category flags to order pending shipments.',
        },
        {
          num: '03',
          name: 'Truck Selection & Allocation',
          status: '0/1 Knapsack',
          description:
            'Score and rank fleet trucks against cargo requirements, then run 0/1 Knapsack to maximize payload value within each truck’s capacity.',
        },
        {
          num: '04',
          name: 'Package Assignment',
          status: 'Linked Lists',
          description:
            'Bind verified package batches to assigned vehicles while maintaining per-truck manifests in dynamic singly-linked lists.',
        },
        {
          num: '05',
          name: 'Route Generation & Optimization',
          status: 'Routing',
          description:
            "Compute point-to-point shortest-path baselines with Dijkstra's algorithm, construct initial delivery tours via Nearest Neighbour, and prune travel loops using 2-Opt edge swaps.",
        },
        {
          num: '06',
          name: 'Optimized Delivery Route',
          status: 'Dispatch',
          description:
            'Output turn-by-turn delivery sequences, total route distance metrics, optimization summaries, and vehicle manifest records.',
        },
      ],
      keyFeatures: [
        'Package Registration & Prioritization — Track package weight, value, destination, urgency scores, deadlines, and category flags using structured records and priority queues.',
        'Intelligent Truck Scoring & 0/1 Knapsack — Match suitable vehicles to cargo constraints and maximize packed value without exceeding payload capacity.',
        'Linked-List Manifest Management — Store and traverse dynamic package batches assigned per truck using singly-linked lists.',
        "Shortest-Path Graph Routing (Dijkstra) — Model city-to-city road networks via adjacency lists to calculate minimum point-to-point transit distances.",
        'Nearest Neighbour + 2-Opt Optimization — Generate initial multi-stop delivery sequences and iteratively eliminate path crossings via 2-Opt swaps.',
        'Dispatch Summaries & Visual Inspection — Output turn-by-turn manifests paired with interactive topology, fleet status, and knapsack breakdown screens.',
      ],
      technologyStack: [
        'C Programming',
        'Memory Structs',
        'Arrays',
        'Adjacency Lists',
        'Priority Queues',
        'Singly-Linked Lists',
        '0/1 Knapsack',
        "Dijkstra's Algorithm",
        'Nearest Neighbour Heuristic',
        '2-Opt Edge Swaps',
      ],
      stackGroups: [
        {
          label: 'Core Language & Memory',
          items: ['C Programming', 'Memory Structs', 'Arrays'],
        },
        {
          label: 'Data Structures',
          items: ['Priority Queues', 'Singly-Linked Lists', 'Adjacency Lists'],
        },
        {
          label: 'Optimization & Graph Algorithms',
          items: [
            '0/1 Knapsack',
            "Dijkstra's Algorithm",
            'Nearest Neighbour',
            '2-Opt Edge Swaps',
          ],
        },
      ],
      systemArchitecture:
        'A modular C processing pipeline separates graph topology, package priority scheduling, knapsack payload allocation, linked-list vehicle manifests, and multi-stage route refinement before surfacing results to the interactive inspection views.',
      architectureLayers: [
        {
          layer: 'Data Structures Layer',
          details:
            'C structs hold package metadata (ID, weight, value, destination, deadline), adjacency lists encode road network distances, priority queues rank cargo urgency, and singly-linked lists manage variable per-truck manifests.',
        },
        {
          layer: 'Payload Allocation Engine',
          details:
            'Urgency and deadline ranking feeds fleet truck scoring followed by 0/1 Knapsack dynamic programming to maximize value per vehicle within weight bounds.',
        },
        {
          layer: 'Route Optimization Pipeline',
          details:
            "Dijkstra's algorithm computes shortest point-to-point road paths, Nearest Neighbour generates initial stop tours, and 2-Opt edge swaps refine the tour to eliminate travel loops before emitting final manifests.",
        },
        {
          layer: 'Showcase Visualization Interface',
          details:
            'Interactive views present road network topology, fleet status analytics, candidate truck scoring, knapsack breakdowns, and final turn-by-turn delivery sequences.',
        },
      ],
      challengesAndLearnings:
        'Implementing full multi-constraint logistics optimization directly in C highlighted practical trade-offs between deterministic memory bounds, knapsack capacity constraints, and multi-stage route quality.',
      challengeItems: [
        {
          title: 'Low Overhead & Predictable Memory Bounds',
          details:
            'Combining fixed arrays and adjacency lists for network topology with dynamic singly-linked lists for variable per-truck package batches kept memory footprint controlled and predictable.',
        },
        {
          title: 'Priority vs. Capacity Trade-offs',
          details:
            'Sequencing urgency-ranked packages alongside 0/1 Knapsack value maximization required balancing urgent deadlines against optimal truck volume utilization.',
        },
        {
          title: 'Refining Greedy Tours with 2-Opt',
          details:
            'Nearest Neighbour provides fast initial delivery ordering on shortest-path distances computed by Dijkstra, while 2-Opt swaps resolve suboptimal overlapping route legs.',
        },
      ],
      accuracyNotes: [
        'Content reflects the Integrated Cargo Loading and Route Planning System Canva presentation slides (Introduction & Proposed Methodology) and verified repository UI views.',
        'Problem statement, motivation, and conclusion slides outside the uploaded screenshots were not fabricated.',
      ],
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
    subtitle: 'Centralized DBMS & Full-Stack Airport Operations Platform.',
    category: 'Systems & Operations',
    domainLabel: 'Database Management Systems / Full-Stack Development',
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
      'React 19',
      'Node.js',
      'Express.js',
      'MySQL',
      'Tailwind CSS',
      'JWT Auth',
      'Recharts',
      'REST API',
    ],
    summary:
      'A centralized Database Management System (DBMS) and full-stack web platform organizing airlines, flights, aircraft, airports, gates, crew, passengers, tickets, baggage, and payments through normalized MySQL tables, SQL routines, REST APIs, and role-based access control.',
    caseStudy: {
      tagline:
        'ER-driven MySQL relational schema · Views, Stored Procedures, Functions, Cursors & Triggers · Role-based REST API.',
      overview:
        'Airport Operations Management System is a database-driven DBMS project built to centralize and streamline airport workflows. It maintains structured, consistent relational records across airlines, flights, aircraft, airports, gates, employees, passengers, tickets, baggage, and payments using MySQL and SQL operations integrated with a multi-role React web interface.',
      problemStatement: [
        'Manual airport data management is time-consuming and prone to human errors across high-volume daily flight and passenger workflows.',
        'Passenger, flight, ticket, gate, and staff records are often scattered across disconnected systems, making fast retrieval, cross-entity updates, and operational coordination inefficient.',
        'A centralized relational database system is needed to enforce data integrity, maintain consistent relationships across airport entities, and provide role-appropriate operational access.',
      ],
      ourApproach:
        'Developed through a six-phase DBMS methodology progressing from domain requirements and Entity-Relationship modeling through normalized MySQL implementation and full-stack integration:',
      approachModules: [
        {
          num: '01',
          name: 'Requirement Analysis',
          status: 'Analysis',
          description:
            'Identify core airport operations workflows covering passenger management, flight scheduling, ticket booking, payments, baggage handling, crew assignments, and gate control.',
        },
        {
          num: '02',
          name: 'System Design & ER Modeling',
          status: 'ER Diagram',
          description:
            'Prepare the system architecture and Entity-Relationship diagram mapping entities, composite/derived attributes, weak-entity patterns, ISA employee specialization, and relationship cardinalities.',
        },
        {
          num: '03',
          name: 'Relational Database Design',
          status: 'Normalization',
          description:
            'Convert the ER model into normalized relational tables enforcing primary keys, foreign keys, and referential integrity constraints.',
        },
        {
          num: '04',
          name: 'MySQL Database Implementation',
          status: 'SQL Routines',
          description:
            'Build the MySQL database schema alongside views, stored procedures, stored functions, cursors, and triggers for structured operations.',
        },
        {
          num: '05',
          name: 'Application Development',
          status: 'REST & RBAC',
          description:
            'Develop React 19 interfaces, Node.js and Express.js REST APIs, JSON contracts, JWT authentication, and role-based access control.',
        },
        {
          num: '06',
          name: 'Integration & Testing',
          status: 'Verification',
          description:
            'Connect the frontend, backend APIs, and MySQL database; test authentication, ticket booking operations, database transactions, and role workflows.',
        },
      ],
      keyFeatures: [
        'Centralized Relational Data Model — Unifies Airlines, Flights, Aircraft, Airports, Gates, Employees, Passengers, Tickets, Baggage, and Payments in MySQL.',
        'ER Schema & ISA Specialization — Models Airport employment of Employees specialized via ISA into Crew and Ground Staff alongside weak/dependent Gate and Baggage links.',
        'MySQL Programmable Routines — Uses SQL views, stored procedures, stored functions, cursors, and triggers to support consistent data retrieval and updates.',
        'Role-Based Multi-Portal Access — Delivers dedicated interfaces verified across the Operations Control Center, Flight Deck Command & Dispatch, and Passenger Flight & Baggage Hub.',
        'REST API & Visual Telemetry — Connects Node.js/Express.js JSON APIs with React 19, Tailwind CSS, React Router DOM, Recharts analytics, and Lucide React UI components.',
      ],
      technologyStack: [
        'React 19',
        'React DOM',
        'React Router DOM',
        'Tailwind CSS',
        'Recharts',
        'Lucide React',
        'HTML5',
        'CSS3',
        'Node.js',
        'Express.js',
        'MySQL',
        'REST API',
        'JSON',
        'JWT Authentication',
      ],
      stackGroups: [
        {
          label: 'Frontend',
          items: [
            'HTML5',
            'CSS3',
            'React 19',
            'React DOM',
            'React Router DOM',
            'Tailwind CSS',
            'Recharts',
            'Lucide React',
          ],
        },
        {
          label: 'Backend & Integrations',
          items: ['Node.js', 'Express.js', 'REST API', 'JSON', 'JWT Authentication'],
        },
        {
          label: 'Database & SQL Routines',
          items: [
            'SQL (MySQL)',
            'Normalized Tables',
            'Views',
            'Stored Procedures',
            'Stored Functions',
            'Cursors',
            'Triggers',
          ],
        },
      ],
      systemArchitecture:
        'A three-tier relational web architecture grounded in the Slide 5 Entity-Relationship model connects role-scoped React views to an Express.js REST API backed by normalized MySQL tables and programmable SQL objects.',
      architectureLayers: [
        {
          layer: 'Flight & Airline Core (ER Model)',
          details:
            'Airline (Airline_ID, Airline_Name, Country of origin) operates (1:M) Flight (Flight_Number, Departure_Time, Duration), which uses (M:1) Aircraft (Aircraft_ID, Model, Manufacturer, Fuel_Capacity, Seating_capacity).',
        },
        {
          layer: 'Airport, Gate & Staffing (ER Model)',
          details:
            'Airport (IATA_Code, ICAO_Code, Airport_Name, City, derived State) connects via Departs from / Arrives at to Flight, owns Gates (Terminal_No, Gate_Number, Boarding Status), and employs (1:M) Employees specialized via ISA into Crew and Ground Staff (Staffed BY M:N on Flight).',
        },
        {
          layer: 'Passenger, Ticketing & Baggage (ER Model)',
          details:
            'Passenger (Passport_Number, First_Name/Last_Name, Nationality) books (1:N) Ticket (PNR_Number, Seat_Number, Travelling_Class) linked to Flight and 1:1 Payment (Transaction_ID, Amount, Payment_Date), and checks in (1:N) Baggage (Tag_Number, Category, Weight).',
        },
        {
          layer: 'Backend & Client Stack',
          details:
            'Node.js + Express.js REST APIs issue and validate JWT tokens for role-based access control, exchanging JSON payloads with React 19, React Router DOM, Tailwind CSS, Recharts, and Lucide React.',
        },
      ],
      challengesAndLearnings:
        'Designing and normalizing an end-to-end operational schema alongside multi-role application endpoints surfaced core DBMS modeling and transaction design lessons.',
      challengeItems: [
        {
          title: 'Modeling Complex ER Cardinalities & Subtypes',
          details:
            'Translating dual Flight-Airport links (Departs from / Arrives at), weak Gate and Baggage entities, and the Employee ISA hierarchy (Crew vs. Ground Staff) cleanly into normalized foreign-key tables.',
        },
        {
          title: 'Database Logic & Integrity Enforcement',
          details:
            'Coordinating views, stored procedures, stored functions, cursors, and triggers alongside Express.js API handlers so booking, payment, and gate records stay synchronized.',
        },
        {
          title: 'Documented Future Scope (SY_B6_AOMS Slide 7)',
          details:
            'Planned extensions noted in the presentation include real-time flight tracking and status updates, passenger online check-in/self-service features, and analytics/AI-based predictions for delays and resource planning.',
        },
      ],
      accuracyNotes: [
        'Content reflects the SY_B6_AOMS DBMS presentation (Problem Statement, Methodology, Slide 5 ER Diagram, Stack, and Future Scope) and verified portal screenshots.',
        'Database routines (tables, views, stored procedures, stored functions, cursors, triggers) and planned future scope reflect the documented project scope without invented metrics.',
      ],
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
    subtitle: 'Graph-Based Tower & Network Frequency Allocation Simulator.',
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
      'React 18',
      'Python',
      'FastAPI',
      'Graph Coloring',
      'Greedy',
      'Welsh-Powell',
      'Backtracking',
      'SQLite / MySQL',
    ],
    summary:
      'A graph-based network frequency allocation simulator modeling wireless towers as vertices and co-channel interference links as edges—applying Greedy, Welsh-Powell, Backtracking, and DSATUR graph coloring across a React 18 and Python FastAPI full-stack architecture.',
    caseStudy: {
      tagline:
        'Constraint: For every interference edge (u, v) ∈ E, Color(u) ≠ Color(v) — minimizing channels toward chromatic number χ(G).',
      overview:
        'NetColor is a Graph-Based Tower Allocation and Network Frequency Allocation Simulator applying Discrete Mathematics and Graph Theory to wireless network planning. Network towers are modeled as vertices (V), overlapping interference links as edges (E), and frequency channels as colors—delivering automated conflict detection and scalable spectrum allocation through an interactive full-stack web simulator.',
      problemStatement: [
        'Resource Conflict: Nearby communication towers sharing frequencies cause signal interference and degraded network performance.',
        'Manual Allocation Fails & Wastes Spectrum: As networks scale, manual channel assignment becomes computationally intractable, causing human errors, wasted limited spectrum, and unresolvable co-channel conflicts.',
      ],
      ourApproach:
        'Converts real wireless tower topologies into formal graph models and executes conflict-free channel assignment across an integrated software pipeline:',
      approachModules: [
        {
          num: '01',
          name: 'Input & Graph Construction',
          status: 'Topology',
          description:
            'Capture tower details and interference relationships via a structured React interface and construct an adjacency-based graph representation.',
        },
        {
          num: '02',
          name: 'Algorithm Execution',
          status: 'Graph Engine',
          description:
            'Run graph coloring solvers—Greedy for fast assignment, Welsh-Powell for degree-ordered efficiency, Backtracking for optimal chromatic solutions, plus DSATUR comparisons.',
        },
        {
          num: '03',
          name: 'Conflict Validation & Metrics',
          status: 'Verification',
          description:
            'Validate Color(u) ≠ Color(v) across every interfering edge (u, v) ∈ E while computing chromatic bounds, vertex degrees, graph density, and channel counts.',
        },
        {
          num: '04',
          name: 'Interactive Output & Dashboard',
          status: 'Visualization',
          description:
            'Display color-coded 2D/3D interference graphs, frequency channel distribution charts, algorithm benchmark comparisons, and conflict diagnostics.',
        },
      ],
      keyFeatures: [
        'Formal Graph Representation — Models network towers as vertices (V), interference links as edges (E), and frequency assignments as colors anchored by chromatic number χ(G).',
        'Multi-Algorithm Graph Coloring — Supports Greedy, Welsh-Powell (degree-ordered), Backtracking (optimal chromatic bound), and DSATUR solver comparisons.',
        'Automated Conflict Detection — Programmatically checks adjacency constraints so no two interfering towers share a frequency channel.',
        'Interactive 2D/3D Graph Visualizer — Explore spatial transceiver nodes, interfering edges, degree metrics, and assigned channel labels interactively.',
        'Persistent Full-Stack Telemetry — Stores tower topologies, interference edges, allocations, and run history in SQLite or MySQL via Python FastAPI.',
      ],
      technologyStack: [
        'React 18',
        'Vite',
        'Axios REST API',
        'Python',
        'FastAPI',
        'Greedy Coloring',
        'Welsh-Powell',
        'Backtracking',
        'DSATUR',
        'SQLite',
        'MySQL',
      ],
      stackGroups: [
        {
          label: 'Frontend',
          items: ['React 18', 'Vite', 'Axios REST API', 'Interactive 2D/3D Graph UI'],
        },
        {
          label: 'Backend',
          items: ['Python', 'FastAPI'],
        },
        {
          label: 'Graph Engine & Algorithms',
          items: [
            'Custom Graph Builder',
            'Greedy',
            'Welsh-Powell',
            'Backtracking',
            'DSATUR',
            'Conflict Detector',
          ],
        },
        {
          label: 'Database',
          items: ['SQLite', 'MySQL'],
        },
      ],
      systemArchitecture:
        'Structured around a four-layer client-server architecture separating interactive network visualization from asynchronous FastAPI graph solving and relational persistence:',
      architectureLayers: [
        {
          layer: '01 — User Input & Frontend',
          details:
            'Users enter network and tower details and inspect spatial graphs through the React 18 + Vite interface, with Axios handling REST API requests.',
        },
        {
          layer: '02 — API & Backend Processing',
          details:
            'Python + FastAPI serves as an asynchronous API layer validating incoming topologies, managing business logic, and routing solver executions.',
        },
        {
          layer: '03 — Graph Processing & Database',
          details:
            'Custom Graph Engine modules (graph builder, Greedy / Welsh-Powell / Backtracking coloring solvers, conflict detector) compute metrics, assign channels, and persist towers, edges, and allocations in SQLite or MySQL.',
        },
        {
          layer: '04 — Output & Visualization',
          details:
            'Processed channel allocations, detected conflicts, chromatic statistics, and algorithm benchmarks return to the frontend for interactive 2D/3D rendering.',
        },
      ],
      challengesAndLearnings:
        'Bridging theoretical Discrete Mathematics with an interactive software tool clarified how algorithm choice and topological graph structure shape wireless spectrum efficiency.',
      challengeItems: [
        {
          title: 'Chromatic Bounds vs. Runtime Trade-offs',
          details:
            'Understanding chromatic number χ(G) as the theoretical lower bound while balancing fast Greedy heuristics, degree-ordered Welsh-Powell ordering, and exact Backtracking search.',
        },
        {
          title: 'Use Cases Across Network Engineering',
          details:
            'Applies directly to mobile network frequency allocation, wireless network management, interference detection, and large-scale resource scheduling.',
        },
        {
          title: 'Planned Future Scope (G6_NetColor Deck)',
          details:
            'Covers comparing additional advanced coloring algorithms, integrating real-world geographical tower coordinates, supporting dynamic topology updates, and scaling performance for larger networks.',
        },
      ],
      accuracyNotes: [
        'Content reflects the G6_NetColor Canva presentation (Problem Statement, Mathematical Model, Four-Layer Architecture, Stack, Use Cases, and Future Scope) and verified repository UI views.',
        'Backend solver stack reflects React 18, Vite, Axios, Python + FastAPI, and SQLite/MySQL as documented in the presentation, with DSATUR also represented in the verified dashboard screenshot.',
      ],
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
