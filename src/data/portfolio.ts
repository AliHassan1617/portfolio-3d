export const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const profile = {
  name: 'Ali Hassan',
  role: 'AI Engineer & Full-Stack Developer',
  email: 'alihassan.ah1617@gmail.com',
  location: 'Pakistan',
  resume: withBase('/Ali_Hassan_Resume.pdf'),
  github: 'https://github.com/AliHassan1617',
  linkedin: 'https://www.linkedin.com/in/alihassan1617',
  site: 'https://portfolio-alihassan.vercel.app',
  statement: 'I build intelligent products, scalable web platforms, and automated systems - then ship them into the real world.'
} as const;

export const navigation = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Work', href: '/#work' },
  { label: 'Contact', href: '/#contact' }
] as const;

export const metrics = [
  { value: 120, suffix: '+', label: 'Websites delivered' },
  { value: 75, suffix: '+', label: 'Tools in Mizakii' },
  { value: 15, suffix: '+', label: 'Niches shipped' },
  { value: 2, suffix: '', label: 'Markets: US + DE' }
] as const;

export const experience = [
  {
    period: 'Dec 2025 - Present',
    role: 'AI Engineer',
    company: 'Salam Experts',
    location: 'Remote, Pakistan',
    description: 'Designing AI-driven systems that revive, populate, optimize, and deploy web properties end to end - from automated content pipelines to SEO and scalable operations.'
  },
  {
    period: 'Aug 2025 - Nov 2025',
    role: 'WordPress Website Manager',
    company: 'Skybridge IT Solutions',
    location: 'Part-time, Remote - UAE',
    description: 'Managed client websites across WordPress, Elementor, and WPBakery; resolved backend issues, improved performance, and delivered responsive UI and SEO improvements.'
  },
  {
    period: 'Apr 2025 - Nov 2025',
    role: 'Full-Stack Developer',
    company: 'Plinthsol',
    location: 'Remote - Lahore, Pakistan',
    description: 'Built customer-facing web experiences and full-stack products, including Plinthsol\'s site and an enterprise IP intelligence and VPN detection platform.'
  },
  {
    period: '2022 - Present',
    role: 'Independent Game Developer',
    company: 'Personal & Client Projects',
    location: 'Remote',
    description: 'Designing and shipping Unity games and original interactive projects, including client work and the independently published Franky\'s Adventure.'
  },
  {
    period: '2021',
    role: 'Teaching Assistant - Machine Learning',
    company: 'University of Management and Technology',
    location: 'Sialkot, Pakistan',
    description: 'Supported machine-learning instruction, data processing, model evaluation, assessment, and hands-on debugging guidance.'
  }
] as const;

export const capabilities = [
  { code: '01', title: 'AI Engineering', text: 'Gemini-powered workflows, content automation, image intelligence, prompt systems, and production pipelines.' },
  { code: '02', title: 'Full-Stack Products', text: 'Astro, Next.js, React, Node.js, Express, APIs, data systems, deployment, and product-focused engineering.' },
  { code: '03', title: 'Mobile & Games', text: 'Flutter, Firebase AI, Google Play release workflows, Capacitor, WebRTC, and Unity game development.' },
  { code: '04', title: 'Web Production', text: 'High-volume website delivery, WordPress backends, custom frontends, performance, responsive UI, and CMS operations.' },
  { code: '05', title: 'SEO & Automation', text: 'Technical SEO, metadata systems, search-oriented content pipelines, GitHub Actions, and repeatable operations.' },
  { code: '06', title: 'Product Craft', text: 'UI/UX design, technical direction, debugging, launch preparation, and end-to-end ownership.' }
] as const;

export interface Project {
  title: string;
  image: string;
  description: string;
  tags: string[];
  category: string;
  link?: string;
  caseStudy?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Mizakii', image: withBase('/images/mockups/mizakii.png'), category: 'SaaS / Product', featured: true,
    description: 'A free platform of 75+ browser tools designed, built, and shipped solo - with a fast Next.js app, a full blog, and an SEO pipeline.',
    tags: ['Next.js 16', 'React 19', 'Tailwind 4', 'SEO'], link: 'https://www.mizakii.com', caseStudy: withBase('/projects/mizakii')
  },
  {
    title: 'Banknote Identifier', image: withBase('/images/mockups/numismatist.png'), category: 'Mobile / AI', featured: true,
    description: 'A shipped Android app that uses AI to identify historical banknotes and help collectors catalogue rarity, series, and context.',
    tags: ['Flutter', 'Firebase AI', 'Google Play'], link: 'https://play.google.com/store/apps/details?id=com.mizakii.numismatist', caseStudy: withBase('/projects/banknote-identifier')
  },
  {
    title: 'Cricket Commander', image: withBase('/images/mockups/cricketcommander.png'), category: 'Game / In development', featured: true,
    description: 'A cricket simulation game with a custom match engine, tactical formats, WebRTC multiplayer, and Android packaging through Capacitor.',
    tags: ['React 19', 'TypeScript', 'PeerJS', 'Capacitor'], caseStudy: withBase('/projects/cricket-commander')
  },
  {
    title: 'CodeBeautify', image: withBase('/images/mockups/codebeautify.png'), category: 'Developer Tool',
    description: 'A polished code-to-image tool with live editing, Shiki highlighting, selectable window chrome, themes, and high-resolution PNG export.',
    tags: ['Astro', 'React', 'Shiki']
  },
  {
    title: 'FitCheckAI', image: withBase('/images/mockups/fitcheckai.png'), category: 'Mobile / AI',
    description: 'An AI outfit-rating concept built with Flutter and Gemini vision, combining a camera pipeline with an expressive brutalist interface.',
    tags: ['Flutter', 'Gemini']
  },
  {
    title: 'Zoros', image: withBase('/images/mockups/zoros.png'), category: 'Web App',
    description: 'A complete website with backend and API integration plus a Starlight-powered documentation server in Astro.',
    tags: ['Astro', 'API', 'Starlight'], link: 'https://zoros.io'
  },
  {
    title: 'Korus', image: withBase('/images/mockups/korus.png'), category: 'Web / SEO',
    description: 'Backend product placement and technical SEO improvements for a production interiors website.',
    tags: ['Astro', 'Tailwind CSS', 'Cloudflare'], link: 'https://korus-interiors.com'
  },
  {
    title: 'Pickl', image: withBase('/images/mockups/pickl.png'), category: 'WordPress',
    description: 'Multi-location menu operations and backend quality checks for a high-traffic restaurant brand.',
    tags: ['WordPress', 'Backend', 'ACF'], link: 'https://eatpickl.com'
  },
  {
    title: 'Starwood', image: withBase('/images/mockups/starwood.png'), category: 'Services Website',
    description: 'A complete multi-page WordPress experience with services, contact, editorial content, and gallery systems.',
    tags: ['Envato', 'PHP', 'WordPress'], link: 'https://starwoodcars.com'
  },
  {
    title: 'Plinthsol', image: withBase('/images/mockups/plinthsol.png'), category: 'Web Design',
    description: 'A from-scratch Astro website with four custom pages, responsive art direction, animation, and tailored JavaScript interactions.',
    tags: ['Astro', 'Tailwind CSS', 'Custom Theme'], link: 'https://plinthsol.com'
  },
  {
    title: 'Rubab', image: withBase('/images/mockups/rubab.png'), category: 'Full-Stack / WordPress',
    description: 'Service pages, dynamic backend properties, and Elementor templates designed to improve structure and the editor experience.',
    tags: ['Backend', 'WordPress', 'Elementor'], link: 'https://rubabproperties.com'
  },
  {
    title: 'Bonbird', image: withBase('/images/mockups/bonbird.png'), category: 'Full-Stack / WordPress',
    description: 'A complete responsive typography system plus backend content architecture for a multi-location menu platform.',
    tags: ['WordPress', 'PHP', 'Backend'], link: 'https://bonbirdchicken.com'
  }
];
