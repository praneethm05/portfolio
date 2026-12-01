import vistaImg from './assets/projects/vista.webp'
import noraImg from './assets/projects/nora.webp'
import skillmapImg from './assets/projects/skillmap.webp'
import blipImg from './assets/projects/blip-engine.webp'
import zetaImg from './assets/projects/zeta.webp'
import spywhoImg from './assets/projects/spywho.webp'

const header = {
  homepage: 'https://praneethm.dev',
  title: 'PM.',
}

const about = {
  name: 'Praneeth M',
  headline: ['Hey, I’m Praneeth.', 'I build web & mobile apps end to end.'],
  summary:
    'Full-stack developer (MERN + TypeScript) and MCA student at CHRIST University. I ship React, Node.js and React Native apps with REST APIs, auth, tests in CI and real deployments.',
  bio: 'I spent 19 months as the top contributor to a production React Native app at Dquantix, and I build my own products on the side: a leave-management portal, a household duty app and an AI learning tracker. I like small, well-tested systems that real people use every day.',
  social: {
    github: 'https://github.com/praneethm05',
    linkedin: 'https://www.linkedin.com/in/praneethm05/',
  },
}

const projects = [
  // the first project renders as the wide featured card
  {
    name: 'Vista',
    description:
      'A MERN leave-management portal, built and deployed in one day during a campus build round. Four roles (employee, manager, HOD, admin) with two-level approval for long leave, Zod-validated REST API, role guards, document uploads, an audit log of every action and email notifications.',
    stack: ['React', 'Express', 'MongoDB', 'TypeScript', 'Zod', 'Vitest'],
    image: vistaImg,
    sourceCode: 'https://github.com/praneethm05/vista',
    livePreview: 'https://vista.praneethm.dev',
  },
  {
    name: 'Nora',
    description:
      'Rotates household duties with an opportunity-weighted fairness algorithm. 44 Zod-validated server actions with optimistic concurrency, push and email reminders, and 279 tests run in GitHub Actions CI.',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Playwright'],
    image: noraImg,
    livePreview: 'https://nora.praneethm.dev',
  },
  {
    name: 'SkillMap',
    description:
      'An AI learning tracker that turns a goal into a study plan with a local LLM. JSON-schema output with retries, per-user rate limiting and prompt-injection isolation.',
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'Ollama'],
    image: skillmapImg,
    sourceCode: 'https://github.com/praneethm05/skillmap',
  },
  {
    name: 'BLIP Engine',
    description:
      'A custom 3D rendering and physics engine with a Flutter editor. C++/OpenGL pipeline with GLSL shaders, a C FFI bridge to Dart, and a DGCNN model that classifies uploaded objects to assign physics.',
    stack: ['C++', 'OpenGL', 'Flutter', 'PyTorch'],
    image: blipImg,
    sourceCode: 'https://github.com/praneethm05/blip-engine',
  },
  {
    name: 'Zeta',
    description:
      'A mobile tap-reaction game built as a research instrument: measures response latency and accuracy under time pressure, with per-session data export for analysis.',
    stack: ['React Native', 'Expo', 'TypeScript'],
    image: zetaImg,
    sourceCode: 'https://github.com/praneethm05/zeta',
  },
  {
    name: 'SpyWho',
    description:
      'A social-deduction party game for one shared phone: full round flow from setup through gameplay to results, with haptics and custom navigation.',
    stack: ['React Native', 'Expo', 'TypeScript'],
    image: spywhoImg,
    sourceCode: 'https://github.com/praneethm05/SpyWho',
  },
]

const skills = [
  'TypeScript',
  'JavaScript',
  'React',
  'React Native',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'Redux',
  'Tailwind CSS',
  'Expo',
  'Java',
  'Python',
  'Flutter',
  'Docker',
  'GitHub Actions',
  'Vercel',
  'Git',
]

const skillIcons = {
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  React: 'react',
  'React Native': 'react',
  'Next.js': 'nextdotjs',
  'Node.js': 'nodedotjs',
  Express: 'express',
  MongoDB: 'mongodb',
  Redux: 'redux',
  'Tailwind CSS': 'tailwindcss',
  Expo: 'expo',
  Java: 'openjdk',
  Python: 'python',
  Flutter: 'flutter',
  Docker: 'docker',
  'GitHub Actions': 'githubactions',
  Vercel: 'vercel',
  Git: 'git',
}

const contact = {
  email: 'praneethmofficial@gmail.com',
}

// Experience timeline section
const experience = [
  {
    category: 'Work',
    items: [
      {
        title: 'React Native Developer Intern',
        subtitle: 'Dquantix Technologies · Bangalore',
        meta: 'Feb 2025 – Sep 2026',
        details: [
          'Top contributor (309 commits over 19 months) to a production cross-platform (Android/iOS) app built in React Native and TypeScript, with Redux Toolkit for state management.',
          'Integrated the client with the team’s Spring Boot REST APIs: JWT authentication with token refresh and secure keystore storage, and document metadata submission split from multipart upload.',
          'Shipped Firebase Cloud Messaging push notifications, an onboarding and consent flow, multi-format document preview, universal-link deep linking and a document scanner.',
          'Built App Store / Play Store subscription billing end to end: purchases bound to user accounts, plan changes that take effect at period end, payment-recovery states and purchase-funnel analytics.',
          'Shipped every change through pull-request review; released to the iOS App Store and shipped signed Android builds (AAB).',
        ],
      },
    ],
  },
  {
    category: 'Education',
    items: [
      {
        title: 'Master of Computer Applications',
        subtitle: 'CHRIST (Deemed to be University) · Bengaluru',
        meta: 'Jul 2025 – Present',
        details: [],
      },
      {
        title: 'Bachelor of Computer Applications',
        subtitle: 'St Aloysius (Deemed to be University) · Mangalore',
        meta: 'Jul 2022 – May 2025',
        details: [],
      },
    ],
  },
  {
    category: 'Achievements',
    items: [
      {
        title: 'First Prize, UI/UX',
        subtitle: 'Technovanza ’26 · National IT fest, CAIAS Bengaluru',
        meta: 'Oct 2026',
        details: [],
      },
      {
        title: 'Committee Head – Design',
        subtitle: 'Gateways 2025 & 2026 · National IT fest, CHRIST',
        meta: '2025 – 2026',
        details: [],
      },
    ],
  },
  {
    category: 'Certifications',
    items: [
      {
        title: 'The Complete Full-Stack Web Development Bootcamp',
        subtitle: 'Dr. Angela Yu · Udemy',
        meta: 'Aug 2026',
        details: [],
        link: 'https://www.udemy.com/certificate/UC-4901acc2-d78b-45fc-a3c4-b61305649e02/',
      },
      {
        title: 'The Complete React Native + Hooks Course',
        subtitle: 'Stephen Grider · Udemy',
        meta: 'Nov 2024',
        details: [],
        link: 'https://www.udemy.com/certificate/UC-5d6a2481-a6b0-44c5-aaa1-b5e807d51e02/',
      },
    ],
  },
]

export {
  header,
  about,
  projects,
  skills,
  contact,
  skillIcons,
  experience,
}
