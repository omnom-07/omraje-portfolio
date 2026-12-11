/**
 * Structured engineering philosophy, personal background, capabilities ledger,
 * and creative experiments data.
 * Verified personal facts only; missing details use explicit placeholders.
 * Zero fabricated experience, proficiency ratings, or metrics.
 */

export const PHILOSOPHY_DATA = {
  eyebrow: '[02 // ENGINEERING PHILOSOPHY]',
  statementLead: 'How I approach building software—',
  statementMuted:
    'questioning how things work under the hood, learning through experimentation, thinking in systems, and steadily improving.',
  pillars: [
    {
      index: '01',
      category: 'CURIOSITY',
      title: 'I question how things work.',
      summary:
        "I have a habit of questioning how things actually work, even when I don't necessarily need to. I enjoy exploring ideas, understanding what's happening behind the scenes, and going down rabbit holes just to learn something new.",
    },
    {
      index: '02',
      category: 'EXPERIMENTATION',
      title: 'I learn by doing.',
      summary:
        "I'd rather build something myself, break it, try different approaches and figure things out along the way than stick to what I already know. Experimentation is how I learn best.",
    },
    {
      index: '03',
      category: 'SYSTEMS THINKING',
      title: 'I look at the bigger picture.',
      summary:
        'I like understanding how different components connect, how one decision affects another, and how everything comes together to make something actually work.',
    },
    {
      index: '04',
      category: 'CONTINUOUS IMPROVEMENT',
      title: "There's always room to do better.",
      summary:
        "I'm rarely satisfied with leaving things as they are. There's almost always something that can be improved, simplified or made more efficient. I constantly strive to become better than I was yesterday.",
    },
  ],
}

export const ABOUT_DATA = {
  eyebrow: '[ABOUT]',
  headline: 'AIML student at VIT Pune building practical software systems.',
  portrait: {
    imageSrc: '/assets/omraje-about-sunset.webp',
    fallbackSrc: '/assets/omraje-about-sunset.jpg',
    imageAlt:
      'Natural sunset photograph of Omraje Dawale standing against a pink and orange coastal sky',
    caption: 'Off the clock · Sunset Archive · Omraje Dawale',
    edition: 'ISSUE #01 · SCRAPBOOK',
  },
  paragraphs: [
    'I am Omraje Dawale, an Artificial Intelligence and Machine Learning (AIML) student at VIT Pune interested in software engineering, AI/ML, and building practical applications that solve concrete operational problems.',
    'Outside code, discipline and rhythm come from team sport and music—having competed as a district-level hockey player and former school team captain, a zonal-level football player, alongside an ongoing interest in music.',
    "I'm particularly interested in software engineering, AI/ML and the way different technologies come together to solve real-world problems. I don't have everything figured out yet, and that's probably what makes the process interesting. There's always something new to learn, something to build and something to improve.",
  ],
  backgroundHighlights: [
    {
      label: 'Academics',
      value: 'AIML Student — VIT Pune',
    },
    {
      label: 'Focus',
      value: 'Software Engineering, AI/ML & Practical Applications',
    },
    {
      label: 'Athletics · Hockey',
      value: 'District-level hockey player & former school team captain',
    },
    {
      label: 'Athletics · Football',
      value: 'Zonal-level football player',
    },
    {
      label: 'Creative · Music',
      value: 'Music background [Add instruments or interests placeholder]',
    },
  ],
}

export const CAPABILITY_GROUPS = [
  {
    category: 'Programming',
    items: ['Python', 'C', 'C++', 'Java'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Tailwind CSS', 'Motion', 'GSAP', 'Three.js'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'AI/ML',
    items: ['OpenCV', 'YOLO'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'SQLite', 'NoSQL'],
  },
  {
    category: 'Tools',
    items: ['Vite', 'Git', 'ESLint', 'Vitest'],
  },
]

export const EXPERIMENTS_DATA = {
  eyebrow: '03 / Studio Notes & Experiments',
  heading: 'Small studies in motion, geometry & color.',
  subtitle:
    'Compact creative-engineering prototypes exploring procedural materials, scroll choreography, and interface rhythm.',
  items: [
    {
      id: 'exp-01',
      index: 'EXP. 01',
      title: 'Travertine Kinetic Form',
      medium: 'React Three Fiber · Drei',
      note: 'Organic vertex-displaced ceramic surface with damped pointer inertia and local Lightformer studio reflections.',
      tone: 'terracotta',
    },
    {
      id: 'exp-02',
      index: 'EXP. 02',
      title: 'Print-Margin Uncurtain',
      medium: 'IntersectionObserver · Clip-Path',
      note: 'Viewport-gated inset reveals keeping imagery aspect-locked to eliminate layout shift during editorial scrolling.',
      tone: 'sage',
    },
    {
      id: 'exp-03',
      index: 'EXP. 03',
      title: '[Experiment Placeholder]',
      medium: '[Creative Coding / Shader / UI Study]',
      note: 'Reserved slot for a short interactive experiment, shader sketch, or NetColor palette study.',
      tone: 'ochre',
    },
  ],
}

export const BEYOND_DATA = {
  chapter: 'CHAPTER 04 — OUTSIDE THE SUIT',
  headline: 'LIFE BEYOND THE CODE.',
  subtitle:
    'Team sport, music, and motorsport — the real moments and disciplines that shape how I compete, focus, and build.',
  items: [
    {
      id: 'hockey',
      tag: 'PANEL 01 · ATHLETICS ACHIEVEMENT',
      title: 'Field Hockey',
      caption: 'FIELD HOCKEY — DISTRICT LEVEL',
      description:
        'District-level hockey player and former school team captain. Competing and leading a team taught me discipline, communication and the importance of performing under pressure.',
      imageSrc: '/assets/beyond-hockey-runnerup.webp',
      fallbackSrc: '/assets/beyond-hockey-runnerup.jpg',
      imageAlt:
        'District-level field hockey team posing together with trophies behind the RUNNER-UP banner at Maharashtra Mandal J.J. Hockey Academy, Pune',
      aspectClass: 'aspect-[16/9]',
      objectClass: 'object-cover object-center',
      accent: 'red',
      tilt: 'left',
      badgeNote: 'TEAM CAPTAIN · RUNNER-UP',
    },
    {
      id: 'football',
      tag: 'PANEL 02 · MATCH ACTION',
      title: 'Football',
      caption: 'FOOTBALL — ZONAL-LEVEL PLAYER',
      description:
        'Spatial awareness, tempo control and off-the-ball movement. Football has taught me to read situations quickly, anticipate opportunities and work as part of a team.',
      imageSrc: '/assets/beyond-football-action.webp',
      fallbackSrc: '/assets/beyond-football-action.jpg',
      imageAlt:
        'Action photograph with natural motion blur showing Omraje striking a football on turf at night',
      aspectClass: 'aspect-[4/3]',
      objectClass: 'object-cover object-[50%_46%]',
      accent: 'blue',
      tilt: 'right',
      badgeNote: 'MOTION · MID-STRIKE',
    },
    {
      id: 'music',
      tag: 'PANEL 03 · SOUNDTRACK',
      title: 'Music',
      caption: 'MUSIC — ALWAYS IN THE BACKGROUND',
      description:
        'From discovering new sounds to finding the right soundtrack for every moment, music is a constant part of my everyday life.',
      imageSrc: '/assets/beyond-music-spiderman.webp',
      fallbackSrc: '/assets/beyond-music-spiderman.jpg',
      imageAlt:
        'Editorial comic illustration of Spider-Man hanging upside down wearing over-ear headphones',
      aspectClass: 'aspect-square',
      objectClass: 'object-cover object-center',
      accent: 'dark',
      tilt: 'left',
      badgeNote: 'SCRAPBOOK · LO-FI',
    },
    {
      id: 'formula-1',
      tag: 'PANEL 04 · MOTORSPORT',
      title: 'Formula 1',
      caption: 'FORMULA 1 — ENGINEERING AT 300 KM/H',
      description:
        'An appreciation for motorsport, precision engineering, aerodynamics and the technology behind high-performance racing.',
      imageSrc: '/assets/beyond-f1-redbull.webp',
      fallbackSrc: '/assets/beyond-f1-redbull.jpg',
      imageAlt:
        'Moody horizontal trackside photograph of the Oracle Red Bull Racing Formula 1 car crossing the checkered line',
      aspectClass: 'aspect-[1024/472]',
      objectClass: 'object-cover object-center',
      accent: 'f1',
      tilt: 'none',
      badgeNote: 'AERODYNAMICS · TELEMETRY',
    },
  ],
}
