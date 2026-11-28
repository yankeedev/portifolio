/**
 * EDIT THIS FILE TO PERSONALISE THE SITE.
 * Contact details are filled in; replace the sample projects with your own work.
 */

export type SkillIcon = 'java' | 'react' | 'devops' | 'python'

export interface Skill {
  name: string
  icon: SkillIcon
  level: string
  description: string
  tags: string[]
}

export interface Project {
  title: string
  category: string
  description: string
  tags: string[]
  link?: string
  repo?: string
}

export interface Experience {
  role: string
  organization: string
  period: string
  description: string
}

export const profile = {
  name: 'Emery Barame',
  role: 'Junior Software Developer',
  degree: 'Bachelor of Software Engineering',
  university: 'African Leadership University (ALU)',
  location: 'Kigali, Rwanda',
  gpa: '3.8/4.0',
  graduationYear: '2027',
  headline: 'I build clear, dependable software — and I am just getting started.',
  summary:
    'Aspiring Software Engineer based in Kigali, Rwanda, completing a Bachelor of Software Engineering at ALU with a 3.8/4.0 GPA. I work across Java, React, Python and DevOps, and I am looking for an internship or entry-level role on a dynamic team.',
  about: [
    'I am Emery, a software developer early in my career, based in Kigali, Rwanda, and currently pursuing a Bachelor of Software Engineering at the African Leadership University with a 3.8/4.0 GPA. I enjoy taking an idea from a rough sketch all the way to something people can actually use.',
    'My strongest areas are Java for backend and object-oriented programming, React and TypeScript for the frontend, Python for scripting and automation, and DevOps practices like version control, containers and CI/CD. I am seeking an internship or entry-level software engineering position where I can contribute from day one while continuing to learn.',
  ],
  availability: 'Open to internships & entry-level roles',
  email: 'emerybarame@gmail.com',
  discord: 'angry_dolphin',
  discordUrl: 'https://discord.com/',
  linkedin: 'https://www.linkedin.com/in/emery-barame-610297288/',
  stackOverflow: 'https://stackoverflow.com/users/33345222/yankee',
  cvUrl: '/Emery-Barame-CV.pdf',
  cvFileName: 'Emery-Barame-CV.pdf',
} as const

export const stats = [
  { value: '2027', label: 'Expected graduation' },
  { value: '3.8', label: 'GPA / 4.0' },
  { value: 'Kigali', label: 'Based in Rwanda' },
] as const

export const skills: Skill[] = [
  {
    name: 'Java',
    icon: 'java',
    level: 'Core strength',
    description:
      'Object-oriented programming, data structures and building reliable backend logic with clean, testable code.',
    tags: ['OOP', 'Data structures', 'JUnit', 'APIs'],
  },
  {
    name: 'React',
    icon: 'react',
    level: 'Core strength',
    description:
      'Building responsive, component-based interfaces with modern JavaScript and TypeScript.',
    tags: ['React', 'TypeScript', 'Hooks', 'CSS'],
  },
  {
    name: 'DevOps',
    icon: 'devops',
    level: 'Actively growing',
    description:
      'Using Git, containers and automated pipelines to move code from a laptop to production with confidence.',
    tags: ['Git', 'Docker', 'CI/CD', 'GitHub Actions'],
  },
  {
    name: 'Python',
    icon: 'python',
    level: 'Working knowledge',
    description:
      'Writing scripts, automating repetitive tasks and exploring data with readable, practical Python.',
    tags: ['Automation', 'Scripting', 'Pandas', 'Flask'],
  },
]

export const projects: Project[] = [
  {
    title: 'Study Planner',
    category: 'Java · Console app',
    description:
      'An object-oriented console application for organising coursework, deadlines and revision time. Built to practise clean domain modelling and unit testing.',
    tags: ['Java', 'OOP', 'JUnit'],
    repo: 'https://github.com/your-username/study-planner',
  },
  {
    title: 'Responsive Portfolio',
    category: 'React · TypeScript',
    description:
      'A mobile-first personal site with reusable components, accessible navigation and a layout that adapts from small phones to wide laptop screens.',
    tags: ['React', 'TypeScript', 'CSS'],
    link: 'https://example.com',
    repo: 'https://github.com/your-username/portfolio',
  },
  {
    title: 'Deploy Demos',
    category: 'DevOps · Automation',
    description:
      'A small collection of practice services with Dockerfiles and GitHub Actions workflows that build, test and containerise each app automatically.',
    tags: ['Docker', 'GitHub Actions', 'Linux'],
    repo: 'https://github.com/your-username/deploy-demos',
  },
]

export const experience: Experience[] = [
  {
    role: 'Patient Care Representative',
    organization: 'Frontier Policlinic',
    period: '2025 - 2026',
    description: 'Managed patient inquiries, registration and service workflows.',
  },
  {
    role: 'Software Engineering Intern',
    organization: 'ICP Dev Rwanda Blockchain',
    period: '2025',
    description: 'Worked on medical systems, server bug fixing and payment method integration.',
  },
  {
    role: 'Internship Training',
    organization: 'ICP Dev Blockchain Internship Training',
    period: '2024 - 2025',
    description: 'Assisted with project budgeting, emerging software trends research and competitive strategy analysis.',
  },
]

export const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'French', level: 'Basic knowledge' },
] as const

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const
