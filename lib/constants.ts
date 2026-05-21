export const SITE_NAME = 'AI Spend Audit';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aispendaudit.com';

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

export const AI_TOOLS = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    logo: '🤖',
    plans: [
      { name: 'Free', price: 0 },
      { name: 'Plus', price: 20 },
      { name: 'Team', price: 30 },
      { name: 'Enterprise', price: 'Custom' },
    ],
  },
  {
    id: 'claude',
    name: 'Claude',
    logo: '🧠',
    plans: [
      { name: 'Free', price: 0 },
      { name: 'Claude 3 Opus', price: 20 },
      { name: 'Claude 3 Sonnet', price: 15 },
      { name: 'Team', price: 'Custom' },
    ],
  },
  {
    id: 'cursor',
    name: 'Cursor',
    logo: '⚡',
    plans: [
      { name: 'Free', price: 0 },
      { name: 'Pro', price: 20 },
      { name: 'Team', price: 'Custom' },
    ],
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    logo: '💻',
    plans: [
      { name: 'Free', price: 0 },
      { name: 'Individual', price: 10 },
      { name: 'Business', price: 21 },
    ],
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    logo: '✨',
    plans: [
      { name: 'Free', price: 0 },
      { name: 'Gemini Pro', price: 10 },
    ],
  },
  {
    id: 'openai-api',
    name: 'OpenAI API',
    logo: '🔌',
    plans: [
      { name: 'Pay-as-you-go', price: 'Variable' },
    ],
  },
  {
    id: 'anthropic-api',
    name: 'Anthropic API',
    logo: '🌐',
    plans: [
      { name: 'Pay-as-you-go', price: 'Variable' },
    ],
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    logo: '🔍',
    plans: [
      { name: 'Free', price: 0 },
      { name: 'Pro', price: 20 },
    ],
  },
];

export const FEATURES = [
  {
    title: 'Multi-Tool Analysis',
    description: 'Audit spending across 8+ AI tools in one place',
    icon: '📊',
  },
  {
    title: 'Smart Recommendations',
    description: 'AI-powered suggestions to cut costs by up to 60%',
    icon: '🎯',
  },
  {
    title: 'Detailed Insights',
    description: 'Understand your spending patterns per tool and team',
    icon: '💡',
  },
  {
    title: 'Shareable Reports',
    description: 'Export and share audit results with your team',
    icon: '📤',
  },
  {
    title: 'Privacy First',
    description: 'Your data stays private - no account required to start',
    icon: '🔒',
  },
  {
    title: 'Instant Results',
    description: 'Get your audit results in seconds',
    icon: '⚡',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'CFO at TechStartup',
    quote: 'We found we were spending $8K unnecessarily. This tool paid for itself immediately.',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Founder at DevCo',
    quote: 'Incredible insights into our AI spending. Helped us optimize our entire workflow.',
  },
  {
    name: 'Emma Johnson',
    role: 'Engineering Lead at InnovateLabs',
    quote: 'Simple, fast, and incredibly valuable. Highly recommended for any tech team.',
  },
];

export const FAQ = [
  {
    question: 'Do I need to create an account to use this tool?',
    answer:
      'No! You can use the audit tool without creating an account. We only ask for an email if you want to save your results or receive a detailed analysis.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. We take security seriously. Your data is encrypted in transit and at rest. We never sell or share your information with third parties.',
  },
  {
    question: 'How accurate are the savings recommendations?',
    answer:
      'Our recommendations are based on current pricing and industry best practices. Actual savings will depend on your specific usage patterns and team structure.',
  },
  {
    question: 'Can I share my audit results?',
    answer:
      'Absolutely! You can generate a shareable link for your audit results. You control what information is included in the shared report.',
  },
  {
    question: 'What AI tools do you support?',
    answer:
      'We support 8+ major AI tools including ChatGPT, Claude, Cursor, GitHub Copilot, Google Gemini, and API options. We regularly add new tools based on user requests.',
  },
  {
    question: 'How often should I run an audit?',
    answer:
      'We recommend running audits monthly to track spending trends and identify new optimization opportunities as your AI tool usage evolves.',
  },
];
