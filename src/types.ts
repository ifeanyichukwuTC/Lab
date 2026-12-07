export type NavSectionId = 'home' | 'about' | 'journey' | 'interests' | 'philosophy' | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface InterestItem {
  index: string;
  title: string;
  description: string;
}

export interface PhilosophyPrinciple {
  title: string;
  description: string;
}

export interface JournalNote {
  id: string;
  title: string;
  date: string;
  summary: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export type SocialPlatform = 'github' | 'x' | 'facebook' | 'discord' | 'whatsapp';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  href: string;
}

