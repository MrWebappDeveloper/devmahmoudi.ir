export type Project = {
  id: string;
  featured: boolean;
  category: string;
  year: string;
  name: string;
  description: string;
  stack: string[];
  href?: string;
};

export type Article = {
  id: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  tags: string[];
  href?: string;
};
