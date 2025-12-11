import { Message, AIProvider } from './types';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

function formatMessages(messages: Message[]): ChatMessage[] {
  return messages.map((m) => ({
    role: m.role,
    content: m.content,
  }));
}

// Debug logging helper
function logRequest(provider: string, model: string, url: string, body: object) {
  console.group(`🚀 ${provider} API Request`);
  console.log('Model:', model);
  console.log('URL:', url);
  console.log('Body:', JSON.stringify(body, null, 2));
  console.groupEnd();
}

function logResponse(provider: string, response: object) {
  console.group(`✅ ${provider} API Response`);
  console.log('Response:', JSON.stringify(response, null, 2));
  console.groupEnd();
}

function logError(provider: string, error: object) {
  console.group(`❌ ${provider} API Error`);
  console.error('Error:', JSON.stringify(error, null, 2));
  console.groupEnd();
}

// OpenAI ChatGPT API
export async function callChatGPT(
  apiKey: string,
  messages: Message[],
  userMessage: string,
  modelName: string
): Promise<string> {
  const formattedMessages = formatMessages(messages);
  formattedMessages.push({ role: 'user', content: userMessage });

  const url = 'https://api.openai.com/v1/chat/completions';
  const body = {
    model: modelName,
    messages: formattedMessages,
    max_completion_tokens: 8192,
  };

  logRequest('ChatGPT', modelName, url, body);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok) {
    logError('ChatGPT', data);
    throw new Error(data.error?.message || 'ChatGPT API error');
  }

  logResponse('ChatGPT', data);
  return data.choices[0].message.content;
}

// Anthropic Claude API
export async function callClaude(
  apiKey: string,
  messages: Message[],
  userMessage: string,
  modelName: string
): Promise<string> {
  const formattedMessages = formatMessages(messages);
  formattedMessages.push({ role: 'user', content: userMessage });

  const claudeMessages = formattedMessages.map((m) => ({
    role: m.role === 'user' ? 'user' : 'assistant',
    content: m.content,
  }));

  const url = 'https://api.anthropic.com/v1/messages';
  const body = {
    model: modelName,
    max_tokens: 8192,
    messages: claudeMessages,
  };

  logRequest('Claude', modelName, url, body);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok) {
    logError('Claude', data);
    throw new Error(data.error?.message || 'Claude API error');
  }

  logResponse('Claude', data);
  return data.content[0].text;
}

// Google Gemini API
export async function callGemini(
  apiKey: string,
  messages: Message[],
  userMessage: string,
  modelName: string
): Promise<string> {
  const contents = messages.map((m) => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.content }],
  }));
  contents.push({ role: 'user', parts: [{ text: userMessage }] });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey.substring(0, 8)}...`;
  const body = {
    contents,
    generationConfig: {
      maxOutputTokens: 8192,
    },
  };

  logRequest('Gemini', modelName, url, body);

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    logError('Gemini', data);
    throw new Error(data.error?.message || 'Gemini API error');
  }

  logResponse('Gemini', data);
  return data.candidates[0].content.parts[0].text;
}

// xAI Grok API
export async function callGrok(
  apiKey: string,
  messages: Message[],
  userMessage: string,
  modelName: string
): Promise<string> {
  const formattedMessages = formatMessages(messages);
  formattedMessages.push({ role: 'user', content: userMessage });

  const url = 'https://api.x.ai/v1/chat/completions';
  const body = {
    model: modelName,
    messages: formattedMessages,
    max_tokens: 8192,
  };

  logRequest('Grok', modelName, url, body);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok) {
    logError('Grok', data);
    throw new Error(data.error?.message || 'Grok API error');
  }

  logResponse('Grok', data);
  return data.choices[0].message.content;
}

// Call all providers in parallel
export async function callAllProviders(
  apiKeys: { openai: string; anthropic: string; google: string; xai: string },
  modelNames: { openai: string; anthropic: string; google: string; xai: string },
  conversations: { chatgpt: Message[]; claude: Message[]; gemini: Message[]; grok: Message[] },
  userMessage: string,
  onResponse: (provider: AIProvider, response: string) => void,
  onError: (provider: AIProvider, error: string) => void,
  onLoading: (provider: AIProvider, loading: boolean) => void
): Promise<void> {
  const providers: { key: AIProvider; apiKey: string; modelName: string; call: typeof callChatGPT; messages: Message[] }[] = [
    { key: 'chatgpt', apiKey: apiKeys.openai, modelName: modelNames.openai, call: callChatGPT, messages: conversations.chatgpt },
    { key: 'claude', apiKey: apiKeys.anthropic, modelName: modelNames.anthropic, call: callClaude, messages: conversations.claude },
    { key: 'gemini', apiKey: apiKeys.google, modelName: modelNames.google, call: callGemini, messages: conversations.gemini },
    { key: 'grok', apiKey: apiKeys.xai, modelName: modelNames.xai, call: callGrok, messages: conversations.grok },
  ];

  const promises = providers.map(async ({ key, apiKey, modelName, call, messages }) => {
    if (!apiKey) {
      onError(key, 'API key not configured');
      return;
    }

    onLoading(key, true);
    try {
      const response = await call(apiKey, messages, userMessage, modelName);
      onResponse(key, response);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      onError(key, errorMessage);
    } finally {
      onLoading(key, false);
    }
  });

  await Promise.all(promises);
}


