export type AIProvider = 'chatgpt' | 'claude' | 'gemini' | 'grok';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Conversation {
  chatgpt: Message[];
  claude: Message[];
  gemini: Message[];
  grok: Message[];
}

export interface APIKeys {
  openai: string;
  anthropic: string;
  google: string;
  xai: string;
}

export interface ModelNames {
  openai: string;
  anthropic: string;
  google: string;
  xai: string;
}

export const DEFAULT_MODELS: ModelNames = {
  openai: 'gpt-5.1',
  anthropic: 'claude-opus-4-5-20251101',
  google: 'gemini-3-pro-preview',
  xai: 'grok-4-1-fast-reasoning',
};

export const PROVIDER_CONFIG: Record<AIProvider, { 
  name: string; 
  model: string;
  color: string; 
  icon: string;
  keyName: keyof APIKeys;
}> = {
  chatgpt: { name: 'ChatGPT', model: 'gpt-5.1', color: '#10a37f', icon: '🤖', keyName: 'openai' },
  claude: { name: 'Claude', model: 'opus-4.5', color: '#d97706', icon: '🧠', keyName: 'anthropic' },
  gemini: { name: 'Gemini', model: '3-pro', color: '#4285f4', icon: '✨', keyName: 'google' },
  grok: { name: 'Grok', model: 'grok-4.1', color: '#1da1f2', icon: '🚀', keyName: 'xai' },
};

export const API_KEY_CONFIG = [
  {
    id: 'openai' as const,
    name: 'ChatGPT',
    provider: 'OpenAI',
    color: '#10a37f',
    icon: '🤖',
    placeholder: 'sk-...',
    modelPlaceholder: 'gpt-5.1',
    helpUrl: 'https://platform.openai.com/api-keys',
  },
  {
    id: 'anthropic' as const,
    name: 'Claude',
    provider: 'Anthropic',
    color: '#d97706',
    icon: '🧠',
    placeholder: 'sk-ant-...',
    modelPlaceholder: 'claude-opus-4-5-20251101',
    helpUrl: 'https://console.anthropic.com/settings/keys',
  },
  {
    id: 'google' as const,
    name: 'Gemini',
    provider: 'Google',
    color: '#4285f4',
    icon: '✨',
    placeholder: 'AIza...',
    modelPlaceholder: 'gemini-3-pro-preview',
    helpUrl: 'https://aistudio.google.com/app/apikey',
  },
  {
    id: 'xai' as const,
    name: 'Grok',
    provider: 'xAI',
    color: '#1da1f2',
    icon: '🚀',
    placeholder: 'xai-...',
    modelPlaceholder: 'grok-4-1-fast-reasoning',
    helpUrl: 'https://console.x.ai/',
  },
];


