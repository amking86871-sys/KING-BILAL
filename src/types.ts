export interface Project {
  id: string;
  title: string;
  category: 'Full Stack' | 'E-Commerce' | 'Cloud/DevOps' | 'AI & Web3';
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface Service {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}
