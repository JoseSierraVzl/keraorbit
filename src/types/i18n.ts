export type Locale = 'en' | 'es';

export type ServiceInterest = 'web_seo' | 'automatizaciones' | 'redes_ia' | 'otro';

export interface ServiceItem {
  number: string;
  id: Exclude<ServiceInterest, 'otro'>;
  title: string;
  outcome: string;
  description: string;
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
  backToHome: string;
}

export interface Dictionary {
  locale: Locale;
  htmlLang: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    work: string;
    faq: string;
    cta: string;
    switchLabel: string;
    switchTargetLabel: string;
    menuLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryWhatsappCta: string;
    whatsappPrefill: string;
    trustNote: string;
  };
  problem: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  proof: {
    eyebrow: string;
    title: string;
    subtitle: string;
    workHeading: string;
    workEmptyTitle: string;
    workEmptyBody: string;
    workEmptyCta: string;
    testimonialsHeading: string;
    testimonialsEmptyTitle: string;
    testimonialsEmptyBody: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      nameError: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailError: string;
      websiteLabel: string;
      websitePlaceholder: string;
      websiteError: string;
      serviceLabel: string;
      servicePlaceholder: string;
      serviceError: string;
      serviceOptions: Array<{
        value: ServiceInterest;
        label: string;
      }>;
      messageLabel: string;
      messagePlaceholder: string;
    };
    submitIdle: string;
    submitLoading: string;
    privacyPrefix: string;
    privacyLink: string;
    directEmailNote: string;
    states: {
      successTitle: string;
      successBody: string;
      turnstileError: string;
      genericError: string;
      retryLabel: string;
    };
  };
  footer: {
    tagline: string;
    contactLabel: string;
    legalHeading: string;
    privacyLabel: string;
    termsLabel: string;
    languageLabel: string;
    copyright: string;
  };
  legal: {
    privacy: LegalDocument;
    terms: LegalDocument;
  };
}
