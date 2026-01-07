
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export enum NavigationPaths {
  HOME = '/',
  SERVICES = '/services',
  ABOUT = '/about',
  CONTACT = '/contact',
}
