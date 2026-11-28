import { achievements, experience, projects, skills } from './content'

/** Shared face style for every orbit card */
export const CARD_COLORS = ['#161022', '#F8F4FF', '#FF7AB6']

const skillPreview = skills
  .flatMap((s) => s.tags)
  .slice(0, 5)
  .join(' · ')

export const orbitCards = [
  {
    id: 'projects',
    kind: 'projects',
    title: 'Projects',
    subtitle: `${projects.length} shipped · MERN + 3D AI visual`,
    tag: 'Work',
    linkLabel: 'View projects',
    panel: 'projects',
    colors: CARD_COLORS,
  },
  {
    id: 'experience',
    kind: 'experience',
    title: experience.company,
    subtitle: experience.role,
    tag: 'Experience',
    linkLabel: 'View experience',
    panel: 'experience',
    colors: CARD_COLORS,
    body: experience.bullets,
  },
  {
    id: 'skills',
    kind: 'skill',
    title: 'Skills & tools',
    subtitle: skillPreview,
    tag: 'Skills',
    linkLabel: 'View skills',
    panel: 'skills',
    colors: CARD_COLORS,
  },
  {
    id: 'achievements',
    kind: 'achievement',
    title: 'Achievements',
    subtitle: `${achievements.problems}+ problems · certs · leadership`,
    tag: 'Wins',
    linkLabel: 'View achievements',
    panel: 'achievements',
    colors: CARD_COLORS,
  },
  {
    id: 'education',
    kind: 'education',
    title: 'Education',
    subtitle: 'B.Tech CSE · RGUKT · Graduating 2027',
    tag: 'Education',
    linkLabel: 'View education',
    panel: 'education',
    colors: CARD_COLORS,
  },
  {
    id: 'about',
    kind: 'about',
    title: 'About Marri Kiran Kumar',
    subtitle: 'Full-stack · DSA · AI concepts · open to roles',
    tag: 'Profile',
    linkLabel: 'Read about',
    panel: 'about',
    colors: CARD_COLORS,
  },
  {
    id: 'contact',
    kind: 'contact',
    title: "Let's Talk",
    subtitle: 'Internships · entry-level roles',
    tag: 'Contact',
    linkLabel: 'Contact me',
    panel: 'contact',
    colors: CARD_COLORS,
  },
]

export const ORBIT_COUNT = orbitCards.length
