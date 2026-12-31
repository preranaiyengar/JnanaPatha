export type NavChild = {
  label: string
  href: string
  description: string
}

export type NavItem = {
  label: string
  href: string
  children?: NavChild[]
}

export const siteConfig = {
  name: 'Jnana Patha',
  tagline: 'Bridging Knowledge and Possibility',
  description:
    'An education and skill-development initiative empowering learners through technology, practical learning, academic preparation, and industry-oriented experiences.',
  /* Editable placeholder — replace with the official contact address before launch. */
  email: 'hello@jnanapatha.in',
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Programs',
    href: '/programs',
    children: [
      {
        label: 'Technology & Skill Development',
        href: '/programs/technology',
        description: 'Data analytics, Python, AI, web development and project-based learning.',
      },
      {
        label: 'Academic Preparation',
        href: '/programs/academic',
        description: 'Concept-led KCET, NEET, Physics, Mathematics and foundation learning.',
      },
    ],
  },
  { label: 'Workshops', href: '/workshops' },
  { label: 'Sky Watch', href: '/sky-watch' },
  { label: 'Collaborate', href: '/collaborate' },
  { label: 'Contact', href: '/contact' },
]

export const enquiryTypes = [
  'Technology Training',
  'Academic Programs',
  'Workshops',
  'Institutional Collaboration',
  'Sky Watch',
  'General Inquiry',
] as const

export type EnquiryType = (typeof enquiryTypes)[number]

export const skyWatchEvent = {
  title: 'Jnana Patha Sky Watch',
  headline: 'Explore the Universe Beyond the Classroom',
  date: '10 January 2027',
  time: '5:30 PM – 7:30 PM',
  collaboration: 'AJA Physics Forum, Mysore',
}

export const pastSkyWatchProgrammes = [
  {
    id: 'vidyavardhaka-college',
    title: 'Sky Watch at Vidyavardhaka College',
    host: 'Vidyavardhaka College',
    status: 'Completed',
    description:
      'A Sky Watch evening hosted at Vidyavardhaka College with AJA Physics Forum, bringing telescope observation, scientific exploration and Indian astronomy concepts to students on campus.',
    image: '/images/workshops/vidyavardhaka-sky-watch.jpg',
    imageAlt:
      'A speaker addressing students at a Jnana Patha Sky Watch session at Vidyavardhaka College, with the AJA Physics Forum slide projected behind him',
  },
]

export const partnerInstitutions = [
  'SJBIT College',
  'Vemana Institute of Technology',
  'Rajarajeswari College of Engineering',
  'Vidyavardhaka College',
]
