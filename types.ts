
export interface TechLayer {
  id: string;
  icon: string;
  title: string;
  description: string;
  technologies: string[];
  color: string;
}

export enum PricingTier {
  STARTER = 'Starter',
  GROWTH = 'Growth',
  ENTERPRISE = 'Enterprise'
}

export interface LeadSubmission {
  name: string;
  email: string;
  company: string;
  message?: string;
  tier?: PricingTier;
}
