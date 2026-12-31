export type TeamMember = {
  name: string
  role: string
  bio: string
  photo: string
  /* Tailwind object-position class used when cropping the photograph. */
  photoPosition: string
}

/* Profile photographs can be swapped in /public/images. */
export const teamMembers: TeamMember[] = [
  {
    name: 'Prerana Iyengar',
    role: 'Founder & CEO',
    bio: 'Works across technology education, data analytics, artificial intelligence and practical skill development, with a focus on helping learners connect technical knowledge with real-world applications.',
    photo: '/images/team-prerana.png',
    photoPosition: 'object-[center_22%]',
  },
  {
    name: 'Sharath Kumar H C',
    role: 'Co-founder & CGO',
    bio: 'An experienced mathematics educator and academic mentor with a focus on educational outreach, student engagement and institutional growth.',
    photo: '/images/team-sharath.jpeg',
    photoPosition: 'object-[center_18%]',
  },
  {
    name: 'Nandish Bevkal',
    role: 'Co-founder & CFO',
    bio: 'An experienced physics educator and mentor with expertise in physics education, competitive examination preparation and engineering-level physics.',
    photo: '/images/team-nandish.jpeg',
    photoPosition: 'object-[center_20%]',
  },
]
