
export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  linkedin?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  image: string;
  author: string;
  authorRole: string;
  authorImage: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'legal' | 'fees' | 'confidentiality' | 'general';
}
