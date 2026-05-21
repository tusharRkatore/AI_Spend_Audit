import { AITool } from './types';

export const PRICING_DATA: Record<string, AITool> = {
  chatgpt: {
    id: 'chatgpt',
    name: 'ChatGPT',
    logo: '🤖',
    category: 'Chat Interface',
    description: 'OpenAI\'s conversational AI assistant',
    plans: [
      {
        name: 'Free',
        price: 0,
        features: ['Basic access', 'Limited queries'],
        usersIncluded: 1,
      },
      {
        name: 'Plus',
        price: 20,
        features: ['Full access', 'Unlimited queries', 'Priority support'],
        usersIncluded: 1,
      },
      {
        name: 'Team',
        price: 30,
        features: [
          'Team collaboration',
          'Admin controls',
          'Shared workspaces',
        ],
        usersIncluded: 3,
      },
      {
        name: 'Enterprise',
        price: Infinity,
        features: ['Custom setup', 'Dedicated support'],
      },
    ],
  },
  claude: {
    id: 'claude',
    name: 'Claude',
    logo: '🧠',
    category: 'Chat Interface',
    description: 'Anthropic\'s AI assistant',
    plans: [
      {
        name: 'Free',
        price: 0,
        features: ['Basic access'],
        usersIncluded: 1,
      },
      {
        name: 'Claude 3 Opus',
        price: 20,
        features: ['Most capable model', 'Long context'],
        usersIncluded: 1,
      },
      {
        name: 'Claude 3 Sonnet',
        price: 15,
        features: ['Balanced performance', 'Fast responses'],
        usersIncluded: 1,
      },
      {
        name: 'Team',
        price: 30,
        features: ['Team features', 'Shared workspace'],
        usersIncluded: 5,
      },
    ],
  },
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    logo: '⚡',
    category: 'Code Editor',
    description: 'AI-powered code editor',
    plans: [
      {
        name: 'Free',
        price: 0,
        features: ['Basic AI features'],
        usersIncluded: 1,
      },
      {
        name: 'Pro',
        price: 20,
        features: ['Advanced AI', 'Unlimited requests'],
        usersIncluded: 1,
      },
      {
        name: 'Team',
        price: 30,
        features: ['Team collaboration', 'Admin panel'],
        usersIncluded: 3,
      },
    ],
  },
  copilot: {
    id: 'copilot',
    name: 'GitHub Copilot',
    logo: '💻',
    category: 'Code Assistance',
    description: 'GitHub\'s AI-powered code completion',
    plans: [
      {
        name: 'Free',
        price: 0,
        features: ['Limited requests'],
        usersIncluded: 1,
      },
      {
        name: 'Individual',
        price: 10,
        features: ['Unlimited requests', 'Code review'],
        usersIncluded: 1,
      },
      {
        name: 'Business',
        price: 21,
        features: ['Team management', 'Organization-wide'],
        usersIncluded: Infinity,
      },
    ],
  },
  gemini: {
    id: 'gemini',
    name: 'Google Gemini',
    logo: '✨',
    category: 'Chat Interface',
    description: 'Google\'s multimodal AI model',
    plans: [
      {
        name: 'Free',
        price: 0,
        features: ['Basic access'],
        usersIncluded: 1,
      },
      {
        name: 'Gemini Pro',
        price: 10,
        features: ['Advanced features', 'API access'],
        usersIncluded: 1,
      },
    ],
  },
  'openai-api': {
    id: 'openai-api',
    name: 'OpenAI API',
    logo: '🔌',
    category: 'API',
    description: 'Direct API access to OpenAI models',
    plans: [
      {
        name: 'Pay-as-you-go',
        price: 0,
        features: ['Usage-based pricing', 'All models'],
      },
    ],
  },
  'anthropic-api': {
    id: 'anthropic-api',
    name: 'Anthropic API',
    logo: '🌐',
    category: 'API',
    description: 'API access to Claude models',
    plans: [
      {
        name: 'Pay-as-you-go',
        price: 0,
        features: ['Usage-based pricing', 'Claude access'],
      },
    ],
  },
  perplexity: {
    id: 'perplexity',
    name: 'Perplexity',
    logo: '🔍',
    category: 'Search & Research',
    description: 'AI research and answer engine',
    plans: [
      {
        name: 'Free',
        price: 0,
        features: ['Basic searches'],
        usersIncluded: 1,
      },
      {
        name: 'Pro',
        price: 20,
        features: ['Unlimited searches', 'Advanced models'],
        usersIncluded: 1,
      },
    ],
  },
};

export function getPlanPrice(toolId: string, planName: string): number {
  const tool = PRICING_DATA[toolId];
  if (!tool) return 0;

  const plan = tool.plans.find((p) => p.name === planName);
  if (!plan) return 0;

  return typeof plan.price === 'number' ? plan.price : 0;
}

export function getToolPlans(toolId: string): string[] {
  const tool = PRICING_DATA[toolId];
  return tool ? tool.plans.map((p) => p.name) : [];
}

export function getAllToolIds(): string[] {
  return Object.keys(PRICING_DATA);
}
