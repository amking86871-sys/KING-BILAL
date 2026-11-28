import { Project, Service, BlogPost } from '../types';

export const projectsData: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    category: 'E-Commerce',
    description: 'Shopify / React / Node.js high-performance headless commerce engine with real-time inventory.',
    longDescription: 'A fully custom headless e-commerce architecture built for high-volume retail. Features lightning-fast SSR with Next.js, robust inventory synchronization, Stripe & PayPal multi-currency checkout, and an intuitive admin analytics dashboard.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['Shopify', 'React', 'Node.js', 'GraphQL', 'Tailwind CSS'],
    metrics: [
      { label: 'Conversion Rate', value: '+42%' },
      { label: 'Page Load Speed', value: '0.8s' },
      { label: 'Monthly GMV', value: '$1.2M+' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true
  },
  {
    id: '2',
    title: 'Real Estate Website',
    category: 'Full Stack',
    description: 'Next.js / Tailwind CSS immersive property listing portal with interactive map search and virtual tours.',
    longDescription: 'An elite real estate marketplace enabling buyers in Canada and North America to discover luxury properties. Includes interactive Google Maps integration, filterable MLS feeds, appointment scheduling, and secure escrow document signing.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Next.js', 'Tailwind CSS', 'PostgreSQL', 'Google Maps API'],
    metrics: [
      { label: 'Active Listings', value: '14,000+' },
      { label: 'Monthly Users', value: '450K' },
      { label: 'User Rating', value: '4.9/5' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true
  },
  {
    id: '3',
    title: 'Business Dashboard',
    category: 'Full Stack',
    description: 'Vue.js / Laravel / MySQL enterprise analytics and multi-tenant resource management suite.',
    longDescription: 'Comprehensive SaaS business intelligence dashboard providing real-time financial forecasting, employee productivity tracking, automated invoice generation, and role-based access control (RBAC).',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Vue.js', 'Laravel', 'MySQL', 'Redis', 'Docker'],
    metrics: [
      { label: 'Data Uptime', value: '99.99%' },
      { label: 'Query Latency', value: '<45ms' },
      { label: 'Enterprise Clients', value: '85+' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true
  },
  {
    id: '4',
    title: 'CloudAI Automation Suite',
    category: 'AI & Web3',
    description: 'Enterprise AI-driven document intelligence and automated customer support workflow engine.',
    longDescription: 'Leverages advanced LLM embeddings and vector search to process thousands of legal and financial documents instantly, reducing manual review time by 75%.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    tags: ['Python', 'FastAPI', 'React', 'Gemini API', 'Pinecone'],
    metrics: [
      { label: 'Processing Speed', value: '10x Faster' },
      { label: 'Accuracy', value: '99.4%' },
      { label: 'Hours Saved/Wk', value: '1,200+' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false
  },
  {
    id: '5',
    title: 'Fintech Crypto Gateway',
    category: 'AI & Web3',
    description: 'Secure multi-sig cryptocurrency wallet and institutional fiat-to-crypto settlement pipeline.',
    longDescription: 'Built with rigorous compliance protocols (KYC/AML), smart contract auditing hooks, and high-frequency trading websocket feeds.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80',
    tags: ['TypeScript', 'Solidity', 'Ethers.js', 'Node.js', 'PostgreSQL'],
    metrics: [
      { label: 'Secured Volume', value: '$85M+' },
      { label: 'Transaction Speed', value: '<2s' },
      { label: 'Security Audit', value: 'Passed 100%' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false
  },
  {
    id: '6',
    title: 'Global Logistics Tracker',
    category: 'Cloud/DevOps',
    description: 'Real-time GPS cargo monitoring system with IoT sensor integration and predictive delay alerts.',
    longDescription: 'Kubernetes-orchestrated microservices backend tracking 50,000+ active freight containers globally with automated rerouting suggestions.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    tags: ['Go', 'Kubernetes', 'React', 'WebSockets', 'AWS IoT'],
    metrics: [
      { label: 'Active Trackers', value: '52,000' },
      { label: 'Delay Prediction', value: '91% Accuracy' },
      { label: 'Fuel Saved', value: '$4.2M' }
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false
  }
];

export const servicesData: Service[] = [
  {
    id: '1',
    iconName: 'Code',
    title: 'Web Development',
    description: 'Custom websites and web applications built with the latest technologies.'
  },
  {
    id: '2',
    iconName: 'Smartphone',
    title: 'Responsive Design',
    description: 'Mobile-first designs that look great on all devices and screen sizes.'
  },
  {
    id: '3',
    iconName: 'Zap',
    title: 'Performance Optimization',
    description: 'Improve website speed and performance for better SEO and user experience.'
  },
  {
    id: '4',
    iconName: 'Shield',
    title: 'Website Maintenance',
    description: 'Ongoing support and maintenance to keep your website running smoothly.'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Scaling React Applications to Millions of Users',
    excerpt: 'Best practices for state management, code splitting, and memoization in enterprise web apps.',
    date: 'Oct 14, 2024',
    readTime: '5 min read',
    category: 'Engineering',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: 'The Future of Headless E-Commerce in 2025',
    excerpt: 'How MACH architecture and AI-driven personalization are transforming online retail.',
    date: 'Nov 02, 2024',
    readTime: '4 min read',
    category: 'E-Commerce',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'Mastering TypeScript Generics and Advanced Types',
    excerpt: 'Deep dive into conditional types, template literal types, and type-safe API clients.',
    date: 'Nov 20, 2024',
    readTime: '7 min read',
    category: 'TypeScript',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80'
  }
];
