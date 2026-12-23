import type { Dictionary } from '../types/i18n';

export const en: Dictionary = {
  locale: 'en',
  htmlLang: 'en',
  meta: {
    title: 'KeraOrbit — Web, SEO and practical automation for growing businesses',
    description:
      'Fast websites, local Google visibility, and practical workflow automation for businesses across the US, Europe, and Latin America. Request a free visual diagnosis.',
  },
  nav: {
    services: 'Services',
    work: 'Work',
    faq: 'FAQ',
    cta: 'Free diagnosis',
    switchLabel: 'EN',
    switchTargetLabel: 'ES',
    menuLabel: 'Toggle navigation menu',
  },
  hero: {
    eyebrow: 'Web, SEO and business automation',
    title: 'Turn slow sites and manual follow-ups into booked clients',
    subtitle:
      'We build fast, conversion-focused websites, fix local Google visibility, and automate repetitive lead handling so your business stops losing prospects to competitors.',
    primaryCta: 'Request free visual diagnosis',
    secondaryCta: 'Explore services',
    secondaryWhatsappCta: 'Message on WhatsApp',
    whatsappPrefill:
      'Hi KeraOrbit, I would like to request a free visual diagnosis for my business.',
    trustNote: 'Response in under 24 hours · No obligation · US, Europe and LATAM',
  },
  problem: {
    eyebrow: 'Where leads drop off',
    title: 'Three silent leaks costing local businesses clients every week',
    subtitle:
      'Most prospects check your website or social profile for ten seconds before deciding whether to contact you or move on.',
    items: [
      {
        number: '01',
        title: 'Slow or outdated pages',
        description:
          'When a site takes more than three seconds to load on mobile or hides the next step, visitors leave before reading what you offer.',
      },
      {
        number: '02',
        title: 'Invisible on local search',
        description:
          'Missing structure, weak titles, and unoptimized service pages push your business below local competitors when buyers search on Google.',
      },
      {
        number: '03',
        title: 'Manual inbox and social follow-up',
        description:
          'Answering every inquiry by hand and letting social channels sit idle creates delays that cool down ready-to-buy leads.',
      },
    ],
  },
  services: {
    eyebrow: 'Services',
    title: 'Focused systems built for measurable client acquisition',
    subtitle:
      'No bloated retainers or technical jargon. Choose the piece your business needs most right now.',
    items: [
      {
        number: '01',
        id: 'web_seo',
        title: 'Web & Local SEO',
        outcome: 'Faster pages that rank and convert mobile visitors',
        description:
          'High-speed landing pages and business websites structured for Google search, AI answer engines, and one-tap mobile inquiries.',
        deliverables: [
          'Mobile-first design and clear conversion flow',
          'Technical and local SEO with structured data',
          'Sub-second static delivery on global edge',
        ],
      },
      {
        number: '02',
        id: 'automatizaciones',
        title: 'Business Automations',
        outcome: 'Fewer missed leads and hours saved every week',
        description:
          'Connect your forms, email, spreadsheets, and CRM so every new prospect gets an instant, organized response without manual copy-paste.',
        deliverables: [
          'Lead capture routing and instant notifications',
          'Automated follow-up sequences and booking links',
          'Clean data sync across your existing tools',
        ],
      },
      {
        number: '03',
        id: 'redes_ia',
        title: 'Social Media & Content Systems',
        outcome: 'Consistent presence without living on your phone',
        description:
          'Structured content calendars, conversion-oriented profile setups, and practical AI-assisted workflows tailored to your industry.',
        deliverables: [
          'Profile audit and clear bio-to-inquiry funnel',
          'Repeatable content templates and publishing cadence',
          'Lead-capture alignment between social and web',
        ],
      },
    ],
  },
  proof: {
    eyebrow: 'Selected work and feedback',
    title: 'Built to show real outcomes, never placeholder metrics',
    subtitle:
      'This space is reserved for documented client deployments and verified reviews.',
    workHeading: 'Selected projects',
    workEmptyTitle: 'First public case studies in preparation',
    workEmptyBody:
      'We only publish real client work with measurable before-and-after results. Request a diagnosis to see relevant examples privately during our review.',
    workEmptyCta: 'Request a free visual diagnosis',
    testimonialsHeading: 'Client feedback',
    testimonialsEmptyTitle: 'Verified client reviews will appear here',
    testimonialsEmptyBody:
      'We never publish fabricated quotes or unverified ratings. Every review added here comes directly from completed engagements.',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Clear answers before you reach out',
    subtitle:
      'Everything you need to know about the free visual diagnosis and how we work.',
    items: [
      {
        question: 'What does the free visual diagnosis include',
        answer:
          'We review your current website or main social profile and send a short, practical breakdown showing what slows visitors down, what hurts your Google visibility, and the quickest improvements to capture more inquiries.',
      },
      {
        question: 'How long does it take to receive the diagnosis',
        answer:
          'You receive our written review at your email address within 24 business hours, with zero sales pressure or mandatory calls.',
      },
      {
        question: 'Do I need an existing website to work with KeraOrbit',
        answer:
          'No. If you only use Instagram, Facebook, or Google Maps today, we can design your first conversion-ready landing page and connect it to your inquiry channels.',
      },
      {
        question: 'How is pricing handled',
        answer:
          'Every project is quoted clearly after the diagnosis based on exact scope, whether you need a focused landing page, an automation workflow, or a full web and SEO rebuild.',
      },
      {
        question: 'Which regions and languages do you support',
        answer:
          'We work with businesses across the United States, Europe, and Latin America, delivering websites and campaigns in both English and Spanish.',
      },
      {
        question: 'What happens to the contact details I submit',
        answer:
          'Your information is used strictly to prepare and deliver your diagnosis. We never sell data, add tracking cookies, or subscribe you to unsolicited lists.',
      },
    ],
  },
  contact: {
    eyebrow: 'Free visual diagnosis',
    title: 'Tell us where to look and we will send your review',
    subtitle:
      'Share your website or main social profile. Four fields, no call required.',
    fields: {
      nameLabel: 'Your name or business',
      namePlaceholder: 'Alex Rivera · Rivera Dental',
      nameError: 'Please enter your name or business name',
      emailLabel: 'Work email',
      emailPlaceholder: 'you@company.com',
      emailError: 'Please enter a valid email address',
      websiteLabel: 'Website or social profile',
      websitePlaceholder: 'https://yourbusiness.com or @handle',
      websiteError: 'Please share your website URL or social handle',
      serviceLabel: 'Main priority',
      servicePlaceholder: 'Select a service',
      serviceError: 'Please choose one option',
      serviceOptions: [
        { value: 'web_seo', label: 'Web & Local SEO' },
        { value: 'automatizaciones', label: 'Business Automations' },
        { value: 'redes_ia', label: 'Social Media & Content Systems' },
        { value: 'otro', label: 'Other / Full audit' },
      ],
      messageLabel: 'Extra context (optional)',
      messagePlaceholder: 'Any specific goal, market, or deadline you have in mind',
    },
    submitIdle: 'Send free diagnosis request',
    submitLoading: 'Sending...',
    privacyPrefix: 'By submitting, you agree to our',
    privacyLink: 'Privacy Policy',
    directEmailNote: 'Prefer direct email? Write to hola@keraorbit.com',
    states: {
      successTitle: 'Request received',
      successBody:
        'Your details were delivered to hola@keraorbit.com. You will receive your visual diagnosis within 24 hours.',
      turnstileError: 'Please complete the verification check and try again.',
      genericError:
        'We could not submit the form right now. Please retry or email hola@keraorbit.com directly.',
      retryLabel: 'Try again',
    },
  },
  footer: {
    tagline: 'Web, SEO and practical automation for growing businesses.',
    contactLabel: 'Inquiries',
    legalHeading: 'Legal',
    privacyLabel: 'Privacy Policy',
    termsLabel: 'Terms of Use',
    languageLabel: 'Language',
    copyright: 'KeraOrbit. All rights reserved.',
  },
  legal: {
    privacy: {
      metaTitle: 'Privacy Policy — KeraOrbit',
      metaDescription:
        'How KeraOrbit collects, stores, and protects contact details submitted through keraorbit.com.',
      title: 'Privacy Policy',
      updatedAt: 'Last updated: December 23, 2026',
      intro:
        'KeraOrbit operates from Venezuela and provides web, SEO, and automation services internationally. This policy explains how we handle personal data submitted on keraorbit.com.',
      sections: [
        {
          heading: '1. Data we collect',
          paragraphs: [
            'When you submit our diagnosis form, we collect only the details you provide: your name or business name, email address, website or social profile link, selected service interest, optional message, page language, and referral UTM parameters if present.',
          ],
        },
        {
          heading: '2. Purpose of processing',
          paragraphs: [
            'We use this information exclusively to review your digital presence, prepare your requested diagnosis, and reply to your inquiry. We do not sell, rent, or trade your contact details.',
          ],
        },
        {
          heading: '3. Infrastructure and subprocessors',
          paragraphs: [
            'Submitted requests are processed on Cloudflare Workers and stored in Cloudflare D1 as a secure backup, protected by Cloudflare Turnstile anti-spam verification without advertising cookies. Email notifications are delivered via Resend to hola@keraorbit.com.',
          ],
        },
        {
          heading: '4. Cookies and tracking',
          paragraphs: [
            'keraorbit.com does not use advertising cookies, behavioral profiling pixels, or third-party tracking scripts.',
          ],
        },
        {
          heading: '5. Retention and deletion rights',
          paragraphs: [
            'Lead records are retained for a maximum of 12 months from submission. You may request access, correction, or immediate deletion of your data at any time by writing to contact@keraorbit.com.',
          ],
        },
      ],
      backToHome: 'Back to home',
    },
    terms: {
      metaTitle: 'Terms of Use — KeraOrbit',
      metaDescription:
        'Terms governing the use of keraorbit.com and free visual diagnosis requests.',
      title: 'Terms of Use',
      updatedAt: 'Last updated: December 23, 2026',
      intro:
        'By accessing keraorbit.com or submitting a diagnosis request, you agree to the following terms operated under the KeraOrbit brand from Venezuela.',
      sections: [
        {
          heading: '1. Informational scope',
          paragraphs: [
            'Content on keraorbit.com describes our web, SEO, automation, and social media services. Submitting a free diagnosis request does not create a paid service contract until both parties approve a written scope and quote.',
          ],
        },
        {
          heading: '2. Acceptable use',
          paragraphs: [
            'You agree to submit accurate contact information for a business you own or represent. Automated scraping, spam submissions, or attempts to bypass Turnstile protection are prohibited.',
          ],
        },
        {
          heading: '3. Intellectual property',
          paragraphs: [
            'The KeraOrbit name, Eclipse Kera mark, site design, and written copy belong to KeraOrbit and may not be reproduced as your own brand.',
          ],
        },
        {
          heading: '4. Limitation of liability',
          paragraphs: [
            'Free visual diagnoses represent professional observations at a point in time and do not guarantee specific search rankings or revenue outcomes without agreed implementation.',
          ],
        },
        {
          heading: '5. Contact',
          paragraphs: [
            'For legal notices or questions regarding these terms, contact contact@keraorbit.com.',
          ],
        },
      ],
      backToHome: 'Back to home',
    },
  },
};
