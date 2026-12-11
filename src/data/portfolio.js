/**
 * Portfolio identity, comic cover metadata, navigation, and contact data for Omraje Dawale.
 * Cleanly separated from presentation components.
 * Placeholder fields are explicitly labeled until final URLs/contact details are supplied.
 */
export const PORTFOLIO_DATA = {
  brand: {
    name: 'OMRAJE DAWALE',
    shortMark: 'OM.',
    issueTag: 'ISSUE #001',
    editionTag: 'PORTFOLIO — 2026',
    role: 'SOFTWARE DEVELOPER / AI & ML STUDENT',
    subtitle: 'Computer Science Student | AI & ML | Software Development',
    availability: 'Open to internships & collaborations',
    location: 'Pune, India · IST',
    timeZone: 'Asia/Kolkata',
  },
  hero: {
    mastheadTop: 'THE AMAZING',
    mastheadMain: 'OM!',
    intro: 'An engineering student, a curious mind, and a whole lot of things to build.',
    secondary:
      'Exploring software engineering, intelligent systems and the intersection of technology and creativity.',
    primaryCta: 'EXPLORE MY WORK',
    secondaryCta: 'MY STORY',
    portrait: {
      imageSrc: '/assets/omraje-hero-cutout.webp',
      fallbackSrc: '/assets/omraje-hero-cutout.png',
      imageAlt:
        'Vintage comic-styled cutout portrait of Omraje Dawale wearing white sunglasses, a silver chain, and a black sleeveless shirt',
      caption: 'OMRAJE DAWALE · VIT PUNE',
    },
    panels: {
      academicsTitle: 'VIT PUNE · AIML',
      academicsBody: 'Artificial Intelligence & Machine Learning undergraduate.',
      focusTitle: 'PRACTICAL SYSTEMS',
      focusBody: 'Software engineering, AI/ML pipelines & backend systems.',
      annotation: 'Note: Built with React, Vite & a vintage comic ink press.',
    },
  },
  navigation: [
    { num: '01', label: 'HOME', href: '#top' },
    { num: '02', label: 'ORIGIN', href: '#origin' },
    { num: '03', label: 'WORK', href: '#work' },
    { num: '04', label: 'MY WEB', href: '#web' },
    { num: '05', label: 'BEYOND', href: '#beyond' },
    { num: '06', label: 'CONTACT', href: '#contact' },
  ],
  contact: {
    eyebrow: 'FINAL CHAPTER.',
    headline: 'THE STORY DOESN’T END HERE.',
    invitation: 'Have an interesting idea? Let’s build something worth talking about.',
    email: 'dawaleomraje@gmail.com',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/omnom-07',
        handlePlaceholder: 'github.com/omnom-07',
        isPlaceholder: false,
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/omraje-dawale-287237386/',
        handlePlaceholder: 'in/omraje-dawale',
        isPlaceholder: false,
      },
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/omnom_07/',
        handlePlaceholder: '@omnom_07',
        isPlaceholder: false,
      },
      {
        label: 'Email',
        href: 'mailto:dawaleomraje@gmail.com',
        handlePlaceholder: 'dawaleomraje@gmail.com',
        isPlaceholder: false,
      },
    ],
  },
  colophon: {
    closingTag: 'THE END? NOT EVEN CLOSE.',
    edition: 'Portfolio — 2026',
    note: 'Crafted with React, Vite, Tailwind CSS v4, Motion, GSAP, and Lenis.',
    designCredit: 'Vintage comic-book edition · Original vector linework.',
  },
}
