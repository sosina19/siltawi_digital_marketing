export interface Service {
  id: string;
  title: string;
  titleAm: string;
  category: string;
  description: string;
  descriptionAm: string;
  details: string[];
  detailsAm: string[];
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  titleAm: string;
  category: 'Website' | 'Branding' | 'SEO' | 'Marketing';
  description: string;
  descriptionAm: string;
  image: string;
  client: string;
  date: string;
  challenge: string;
  challengeAm: string;
  solution: string;
  solutionAm: string;
  results: string[];
  resultsAm: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  nameAm: string;
  role: string;
  roleAm: string;
  image: string;
  bio: string;
  bioAm: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  nameAm: string;
  role: string;
  roleAm: string;
  company: string;
  rating: number;
  text: string;
  textAm: string;
  image: string;
}

export interface FAQItem {
  question: string;
  questionAm: string;
  answer: string;
  answerAm: string;
}

export interface BlogPost {
  id: string;
  title: string;
  titleAm: string;
  excerpt: string;
  excerptAm: string;
  content: string;
  contentAm: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

export type Language = 'en' | 'am';
