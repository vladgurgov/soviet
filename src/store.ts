import { create } from 'zustand';
import { Message, Conversation, APIKeys, AIProvider, ModelNames, DEFAULT_MODELS } from './types';

interface AppState {
  // API Keys
  apiKeys: APIKeys;
  setApiKey: (provider: keyof APIKeys, key: string) => void;
  loadApiKeys: () => void;
  
  // Model Names
  modelNames: ModelNames;
  setModelName: (provider: keyof ModelNames, name: string) => void;
  loadModelNames: () => void;
  
  // Conversations
  conversations: Conversation;
  addMessage: (provider: AIProvider, message: Message) => void;
  clearConversations: () => void;
  
  // Loading states
  loadingStates: Record<AIProvider, boolean>;
  setLoading: (provider: AIProvider, loading: boolean) => void;
  
  // Error states
  errors: Record<AIProvider, string>;
  setError: (provider: AIProvider, error: string) => void;
  clearErrors: () => void;
  
  // Settings modal
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
}

const initialConversation: Conversation = {
  chatgpt: [],
  claude: [],
  gemini: [],
  grok: [],
};

const initialLoadingStates: Record<AIProvider, boolean> = {
  chatgpt: false,
  claude: false,
  gemini: false,
  grok: false,
};

const initialErrors: Record<AIProvider, string> = {
  chatgpt: '',
  claude: '',
  gemini: '',
  grok: '',
};

export const useStore = create<AppState>((set) => ({
  apiKeys: {
    openai: '',
    anthropic: '',
    google: '',
    xai: '',
  },
  
  setApiKey: (provider, key) => {
    localStorage.setItem(`soviet_${provider}`, key);
    set((state) => ({
      apiKeys: { ...state.apiKeys, [provider]: key },
    }));
  },
  
  loadApiKeys: () => {
    const openai = localStorage.getItem('soviet_openai') || '';
    const anthropic = localStorage.getItem('soviet_anthropic') || '';
    const google = localStorage.getItem('soviet_google') || '';
    const xai = localStorage.getItem('soviet_xai') || '';
    set({ apiKeys: { openai, anthropic, google, xai } });
  },
  
  modelNames: { ...DEFAULT_MODELS },
  
  setModelName: (provider, name) => {
    localStorage.setItem(`soviet_model_${provider}`, name);
    set((state) => ({
      modelNames: { ...state.modelNames, [provider]: name },
    }));
  },
  
  loadModelNames: () => {
    const openai = localStorage.getItem('soviet_model_openai') || DEFAULT_MODELS.openai;
    const anthropic = localStorage.getItem('soviet_model_anthropic') || DEFAULT_MODELS.anthropic;
    const google = localStorage.getItem('soviet_model_google') || DEFAULT_MODELS.google;
    const xai = localStorage.getItem('soviet_model_xai') || DEFAULT_MODELS.xai;
    set({ modelNames: { openai, anthropic, google, xai } });
  },
  
  conversations: initialConversation,
  
  addMessage: (provider, message) => {
    set((state) => ({
      conversations: {
        ...state.conversations,
        [provider]: [...state.conversations[provider], message],
      },
    }));
  },
  
  clearConversations: () => {
    set({ 
      conversations: initialConversation,
      errors: initialErrors,
    });
  },
  
  loadingStates: initialLoadingStates,
  
  setLoading: (provider, loading) => {
    set((state) => ({
      loadingStates: { ...state.loadingStates, [provider]: loading },
    }));
  },
  
  errors: initialErrors,
  
  setError: (provider, error) => {
    set((state) => ({
      errors: { ...state.errors, [provider]: error },
    }));
  },
  
  clearErrors: () => {
    set({ errors: initialErrors });
  },
  
  showSettings: false,
  
  setShowSettings: (show) => {
    set({ showSettings: show });
  },
}));


