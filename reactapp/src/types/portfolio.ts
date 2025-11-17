export type NavConfig = {
  home: boolean
  about: boolean
  projects: boolean
  certifications: boolean
  contact: boolean
}

export type HeaderData = {
  title: string
  aiReady: boolean
  nav: NavConfig
  showSearch: boolean
  showProfile: boolean
  theme: 'dark' | 'light'
  logoUrl?: string
}

export type HeroData = {
  fullName: string
  subheading: string
  role: string
  description: string
  resumeUrl?: string
  projectsUrl?: string
  imageUrl?: string
}

export type PortfolioProfile = {
  header: HeaderData
  hero: HeroData
  about: {
    photoUrl?: string
    summary: string
    timeline: { year: string; title: string; description: string }[]
  }
  skills: { category: string; items: string[] }[]
  projects: { title: string; description: string; tech: string[]; github?: string; live?: string; imageUrl?: string; buttonText?: string }[]
  contact: { github?: string; linkedin?: string; phone?: string; instagram?: string; email?: string; message?: string; ctaText?: string }
}

export const defaultPortfolio: PortfolioProfile = {
  header: {
    title: 'My Portfolio',
    aiReady: true,
    nav: { home: true, about: true, projects: true, certifications: true, contact: true },
    showSearch: true,
    showProfile: true,
    theme: 'dark',
    logoUrl: ''
  },
  hero: {
    fullName: 'Your Name',
    subheading: '<Hello World />',
    role: 'Full‑Stack Developer',
    description: 'Write a short description about yourself here.',
    resumeUrl: '',
    projectsUrl: '',
    imageUrl: ''
  },
  about: {
    photoUrl: '',
    summary: 'A short summary about you. Passionate about building neon, futuristic UIs.',
    timeline: [
      { year: '2024', title: 'B.E. Computer Science', description: 'Graduated with distinction.' }
    ]
  },
  skills: [
    { category: 'Frontend', items: ['React', 'TypeScript', 'TailwindCSS'] },
    { category: 'Backend', items: ['Spring Boot', 'REST APIs'] }
  ],
  projects: [
    { title: 'Project Alpha', description: 'A cool project with neon vibes.', tech: ['React','Spring'], github: '', live: '', imageUrl: '', buttonText: 'View' }
  ],
  contact: { github: '', linkedin: '', phone: '', instagram: '', email: '', message: 'Available for Opportunities', ctaText: 'Get in Touch' }
}
