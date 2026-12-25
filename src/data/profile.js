import portraitCutout from '../assets/portrait-cutout.png';

export const profile = {
  name: 'Christopher Gan Wei Hong',
  shortName: 'Christopher Gan',
  watermark: 'CHRISTOPHER',
  role: 'Software Engineering Student',
  university: 'Asia Pacific University (APU)',
  location: 'Kuala Lumpur, Malaysia',
  portraitSrc: portraitCutout,
  heroIntro:
    'Software Engineering student at Asia Pacific University (APU). I build full-stack web apps, reliable APIs, and clean interfaces — and spend my off-hours on trails, travelling, behind a camera, or playing games.',
  aboutHeading: 'Building practical software while exploring the world outside the screen.',
  aboutParagraphs: [
    'I am currently pursuing Software Engineering at Asia Pacific University (APU), where I focus on turning ideas into clean, maintainable systems. From responsive React and Next.js frontends to Python, FastAPI, Node.js, and relational database backends, I enjoy understanding how every layer of a product fits together.',
    'Outside of classes and side projects, I recharge by stepping away from the keyboard — hiking up new trails, travelling to unfamiliar places, shooting candid photography, and diving into well-crafted games.'
  ],
  quickFacts: [
    { value: 'APU', label: 'Software Engineering' },
    { value: '20+', label: 'Languages & Tools' },
    { value: '04', label: 'Core Hobbies' },
    { value: 'MY', label: 'Based in Malaysia' }
  ],
  hobbies: [
    {
      index: '01',
      title: 'Hiking',
      icon: 'mountain',
      description:
        'Getting off the screen, tackling steep forest trails, and chasing early-morning ridge views.'
    },
    {
      index: '02',
      title: 'Travelling',
      icon: 'compass',
      description:
        'Exploring new cities, trying local street food, and collecting perspectives outside my usual routine.'
    },
    {
      index: '03',
      title: 'Photography',
      icon: 'camera',
      description:
        'Framing natural light, quiet landscapes, and candid moments captured along every trip and trail.'
    },
    {
      index: '04',
      title: 'Playing Games',
      icon: 'gamepad',
      description:
        'Unwinding with immersive story campaigns, competitive sessions with friends, and thoughtful game design.'
    }
  ],
  skillCategories: [
    {
      index: '01',
      title: 'Languages',
      subtitle: 'Core programming & markup',
      items: ['Python', 'Java', 'JavaScript', 'SQL', 'HTML/CSS', 'PHP']
    },
    {
      index: '02',
      title: 'Frontend',
      subtitle: 'Interfaces & styling',
      items: ['React', 'Next.js', 'Tailwind CSS']
    },
    {
      index: '03',
      title: 'Backend & Databases',
      subtitle: 'APIs, servers & persistence',
      items: ['Node.js', 'Express', 'FastAPI', 'MySQL', 'Supabase']
    },
    {
      index: '04',
      title: 'Tools & Workflow',
      subtitle: 'Environment, design & cloud',
      items: ['Git & GitHub', 'Docker', 'VS Code', 'Figma', 'Linux', 'AWS', 'Replit', 'PyCharm']
    }
  ],
  projects: [
    {
      index: '01',
      title: 'FuturePath AI',
      tag: 'SDC Hackathon 2026 · Team Lead',
      description:
        'An explainable AI career guidance platform for students and fresh graduates. Uses weighted skill matching to rank tech careers, highlight skill gaps, and build exportable learning plans — led the team and built the frontend and Replit deployment.',
      stack: ['Python', 'JavaScript', 'HTML/CSS', 'Replit'],
      githubUrl: 'https://github.com/AhmedAlshafah/futurepath-ai',
      liveUrl: 'https://futurepath-ai-nu.vercel.app'
    },
    {
      index: '02',
      title: 'ReUp System',
      tag: 'Full-Stack Web Platform',
      description:
        'A multi-role upcycling and sustainability web platform featuring interactive quizzes, eco-challenges, verification workflows, and a rewards redemption shop across User, Specialist, Verifier, and Admin portals.',
      stack: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
      githubUrl: 'https://github.com/Ccy-7/RWDD-ReUp_Website',
      liveUrl: null
    },
    {
      index: '03',
      title: 'Next Project',
      tag: 'Coming Soon',
      description:
        'Slot reserved for my next featured project — adding details and links shortly. In the meantime, feel free to explore more of my work on GitHub.',
      stack: ['In Progress'],
      githubUrl: 'https://github.com/chgan775',
      liveUrl: null,
      placeholder: true
    }
  ],
  socials: [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'in/christopher-ganweihong',
      description: 'Career updates, university milestones, and professional connections.',
      url: 'https://www.linkedin.com/in/christopher-ganweihong/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BFqJTxjkETqaoFADqafMQiQ%3D%3D'
    },
    {
      id: 'github',
      name: 'GitHub',
      handle: '@chgan775',
      description: 'Source code, coursework builds, and open-source experiments.',
      url: 'https://github.com/chgan775'
    },
    {
      id: 'x',
      name: 'X',
      handle: '@chgan775',
      description: 'Short thoughts on tech, learning in public, and what I am building.',
      url: 'https://twitter.com/chgan775'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@ch.75_',
      description: 'Trail hikes, travel snapshots, and photography frames.',
      url: 'https://instagram.com/ch.75_'
    }
  ]
};
