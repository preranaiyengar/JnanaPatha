export type Workshop = {
  id: string
  title: string
  category: string
  description: string
  image?: string
  imageAlt?: string
}

export type DeliveredWorkshop = {
  id: string
  title: string
  category: string
  host: string
  format: 'On campus' | 'Online'
  description: string
  image: string
  imageAlt: string
}

export type WorkshopPhoto = {
  src: string
  alt: string
  caption: string
}

/*
 * Workshops Jnana Patha has already delivered. Dates are added once confirmed
 * by the host institution. All photographs come from delivered sessions.
 */
export const deliveredWorkshops: DeliveredWorkshop[] = [
  {
    id: 'sjbit-entrepreneurship-ai-agents',
    title: 'Entrepreneurship & AI Agents',
    category: 'AI & Entrepreneurship Workshop',
    host: 'SJBIT College',
    format: 'On campus',
    description:
      'A campus session on turning ideas into ventures with AI agents — how agentic tools work, where they fit in a startup workflow, and how students can prototype an idea quickly.',
    image: '/images/workshops/sjbit-entrepreneurship.jpg',
    imageAlt:
      'A Jnana Patha educator speaking with a microphone beside a projected slide as students listen in an auditorium',
  },
  {
    id: 'vemana-agentic-ai',
    title: 'Agentic AI',
    category: 'AI & Generative AI Workshop',
    host: 'Vemana Institute of Technology',
    format: 'On campus',
    description:
      'A hands-on introduction to agentic AI — how agents plan, call tools and finish multi-step tasks, with guided experiments that students can continue on their own.',
    image: '/images/workshops/lab-wide.jpg',
    imageAlt:
      'Students working at desktop computers in the computer lab at Vemana Institute of Technology',
  },
  {
    id: 'rajarajeswari-data-analytics',
    title: 'Data Analytics',
    category: 'Data Analytics Session',
    host: 'Rajarajeswari College of Engineering',
    format: 'On campus',
    description:
      'A practical data analytics workshop where students cleaned a real dataset, built their first dashboard and learned to question the numbers behind it.',
    image: '/images/workshops/rajarajeswari-data-analytics.jpg',
    imageAlt:
      'Faculty and the Jnana Patha team standing in front of a projected "From Data to Decisions" slide after the Data Analytics session',
  },
  {
    id: 'online-data-analytics',
    title: 'Data Analytics',
    category: 'Data Analytics Session',
    host: 'Online session',
    format: 'Online',
    description:
      'A live online session introducing data analytics — organising raw data, reading patterns and presenting findings clearly — for learners joining remotely.',
    image: '/images/workshops/online-data-analytics.jpg',
    imageAlt:
      'A Google Meet gallery showing nine participants in the live online Data Analytics session',
  },
]

export const workshopGallery: WorkshopPhoto[] = [
  {
    src: '/images/workshops/sjbit-entrepreneurship.jpg',
    alt: 'A Jnana Patha educator speaking with a microphone beside a projected slide on risk and opportunity',
    caption: 'Entrepreneurship & AI Agents',
  },
  {
    src: '/images/workshops/sjbit-mentor.jpg',
    alt: 'A Jnana Patha educator talking with three students at their computers below SJBIT department posters',
    caption: 'Mentoring at SJBIT Institute of Technology',
  },
  {
    src: '/images/workshops/lab-wide.jpg',
    alt: 'Rows of students seated at desktop computers in the computer lab at Vemana Institute of Technology',
    caption: 'Computer lab at Vemana Institute of Technology',
  },
  {
    src: '/images/workshops/lab-mentor.jpg',
    alt: 'A Jnana Patha educator leaning in to guide a student at a computer in the Vemana Institute of Technology lab while classmates watch',
    caption: 'Mentoring at Vemana Institute of Technology',
  },
  {
    src: '/images/workshops/vemana-agentic-ai.jpg',
    alt: 'Two presenters with microphones closing an Agentic AI session in an auditorium',
    caption: 'Agentic AI — closing discussion',
  },
  {
    src: '/images/workshops/rajarajeswari-session.jpg',
    alt: 'A student presenting to seated classmates while a Jnana Patha educator looks on',
    caption: 'Data Analytics session',
  },
  {
    src: '/images/workshops/rajarajeswari-data-analytics.jpg',
    alt: 'Faculty and the Jnana Patha team photographed in front of the Data Analytics title slide',
    caption: 'Data Analytics at Rajarajeswari',
  },
  {
    src: '/images/workshops/online-data-analytics.jpg',
    alt: 'A Google Meet gallery of nine participants in an online Data Analytics session',
    caption: 'Online Data Analytics session',
  },
]

/*
 * The workshop programme below lists formats Jnana Patha can run.
 */
export const workshops: Workshop[] = [
  {
    id: 'data-analytics-foundations',
    title: 'Data Analytics Foundations',
    category: 'Data Analytics Session',
    description:
      'A hands-on session where participants clean a real dataset, build their first dashboard and learn to question the numbers behind it.',
    image: '/images/workshops/rajarajeswari-session.jpg',
    imageAlt: 'A student leading a Data Analytics session in front of seated classmates',
  },
  {
    id: 'generative-ai-and-agents',
    title: 'Generative AI & AI Agents',
    category: 'AI & Generative AI Workshop',
    description:
      'An accessible introduction to large language models, prompting and simple tool-using agents, with guided experiments and a discussion on responsible use.',
    image: '/images/workshops/sjbit-class.jpg',
    imageAlt: 'An educator talking with students at their computers beneath SJBIT department posters',
  },
  {
    id: 'python-for-problem-solving',
    title: 'Python for Problem Solving',
    category: 'Technology Workshop',
    description:
      'A practical coding session for beginners that moves from core ideas to a small working program within the room.',
    image: '/images/workshops/lab-wide.jpg',
    imageAlt:
      'Students seated at rows of desktop computers in the computer lab at Vemana Institute of Technology',
  },
  {
    id: 'physics-in-the-real-world',
    title: 'Physics in the Real World',
    category: 'Academic Enrichment Session',
    description:
      'Demonstrations and inquiry-based problems that connect school physics to everyday phenomena and to examination thinking.',
  },
  {
    id: 'project-studio',
    title: 'Project Studio',
    category: 'Experiential Learning',
    description:
      'A guided studio where students plan, build and present a small project, with mentor feedback at each milestone.',
    image: '/images/workshops/lab-mentor.jpg',
    imageAlt:
      'An educator guiding a student at a computer in the Vemana Institute of Technology lab while classmates look on',
  },
]

export const workshopCategories = [
  'Technology workshops',
  'Data analytics sessions',
  'AI and generative AI workshops',
  'Academic enrichment sessions',
  'Experiential learning activities',
]
