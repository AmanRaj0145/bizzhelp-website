type FAQItem = {
  question: string;
  answer: string;
};

export const desktopHeaderPhrase = ['Frequently asked', 'questions'];
export const mobileHeaderPhrase = ['Frequently', 'asked', 'questions'];
export const animate = {
  initial: {
    y: '100%',
    opacity: 0,
  },
  open: (i: number) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 1, delay: 0.1 * i, ease: [0.33, 1, 0.68, 1] },
  }),
};

export const faqData: FAQItem[] = [
  {
    question: 'What makes Bizzhelp Global Solution a top performance marketing agency in India?',
    answer:
      'Bizzhelp Global Solution focuses on data-driven strategies, ROI-focused campaigns, and transparent reporting. Unlike traditional agencies, we prioritize measurable growth, conversion optimization, and scalable performance—making us a trusted performance marketing partner for growing brands.',
  },
  {
    question: 'What services does your digital marketing agency in India offer?',
    answer:
      'As a full-service digital marketing agency in India, we offer performance marketing, Google & Meta ads management, lead generation, funnel optimization, SEO, analytics, and conversion rate optimization—tailored to your business goals.',
  },
  {
    question: 'How soon can I expect results from performance marketing?',
    answer:
      'Results depend on your industry, budget, and goals. Most clients begin seeing measurable improvements in leads, conversions, or ROAS within 30–60 days of campaign launch, with consistent optimization over time.',
  },
  {
    question: 'Do you work with startups, small businesses, or enterprise brands?',
    answer:
      'Yes. Bizzhelp Global Solution works with startups, SMEs, and growing enterprises across multiple industries. Our strategies are customized based on business size, objectives, and growth stage.',
  },
  {
    question: 'How do you measure campaign performance and ROI?',
    answer:
      'We track key performance indicators such as leads, conversions, CPA, ROAS, CTR, and revenue attribution. Clients receive clear, transparent reports so they always know how their marketing investment is performing.',
  },
  {
    question: 'Is there a long-term contract required to work with your agency?',
    answer:
      'No long-term contracts are required. We believe in performance-based partnerships—clients stay with us because we deliver results, not because they’re locked into agreements.',
  },
  {
    question: 'What industries do you specialize in?',
    answer:
      'We work across multiple industries including local services, D2C brands, startups, real estate, healthcare, education, and professional services—applying performance marketing principles that adapt to each niche.',
  },
  {
    question: 'How do I get started with Bizzhelp Global Solution?',
    answer:
      'You can get started by booking a free strategy consultation. Our team will analyze your business goals, current marketing efforts, and growth opportunities before recommending a customized performance marketing plan.',
  },
];
