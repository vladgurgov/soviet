import { useEffect, useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useStore } from './store';
import { callAllProviders } from './api';
import { AIProvider, PROVIDER_CONFIG } from './types';
import SettingsModal from './SettingsModal';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const {
    apiKeys,
    loadApiKeys,
    modelNames,
    loadModelNames,
    conversations,
    addMessage,
    clearConversations,
    loadingStates,
    setLoading,
    errors,
    setError,
    clearErrors,
    showSettings,
    setShowSettings,
  } = useStore();

  useEffect(() => {
    loadApiKeys();
    loadModelNames();
  }, [loadApiKeys, loadModelNames]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversations]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    clearErrors();

    // Add user message to all conversations
    const timestamp = Date.now();
    const providers: AIProvider[] = ['chatgpt', 'claude', 'gemini', 'grok'];
    providers.forEach((provider) => {
      addMessage(provider, {
        id: `${provider}-user-${timestamp}`,
        role: 'user',
        content: userMessage,
        timestamp,
      });
    });

    // Call all providers
    await callAllProviders(
      apiKeys,
      modelNames,
      conversations,
      userMessage,
      (provider, response) => {
        addMessage(provider, {
          id: `${provider}-assistant-${Date.now()}`,
          role: 'assistant',
          content: response,
          timestamp: Date.now(),
        });
      },
      setError,
      setLoading
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const userMessages = conversations.chatgpt.filter((m) => m.role === 'user');
  const hasAnyKey = Object.values(apiKeys).some(key => key);

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <h1 className="logo">☭ Soviet</h1>
          <span className="tagline">Compare AI responses side by side</span>
        </div>
        <div className="header-right">
          <button className="btn btn-secondary" onClick={clearConversations}>
            🗑️ Clear Chat
          </button>
          <button className="btn btn-primary" onClick={() => setShowSettings(true)}>
            ⚙️ API Keys
          </button>
        </div>
      </header>

      <main className="main">
        {userMessages.length === 0 ? (
          <div className="welcome">
            <div className="welcome-icon">☭</div>
            <h2>Welcome to Soviet</h2>
            <p>Send a message to compare responses from ChatGPT, Claude, Gemini, and Grok simultaneously.</p>
            {!hasAnyKey && (
              <button className="btn btn-primary btn-large" onClick={() => setShowSettings(true)}>
                Configure API Keys to Get Started
              </button>
            )}
          </div>
        ) : (
          <div className="chat-history">
            {userMessages.map((userMsg, index) => (
              <div key={userMsg.id} className="message-group">
                <div className="user-message">
                  <div className="user-avatar">You</div>
                  <div className="user-content">{userMsg.content}</div>
                </div>
                
                <div className="responses-grid">
                  {(['chatgpt', 'claude', 'gemini', 'grok'] as AIProvider[]).map((provider) => {
                    const config = PROVIDER_CONFIG[provider];
                    const assistantMsgs = conversations[provider].filter((m) => m.role === 'assistant');
                    const responseMsg = assistantMsgs[index];
                    const isLatest = index === userMessages.length - 1;
                    const isLoading = isLatest && loadingStates[provider];
                    const error = isLatest ? errors[provider] : '';

                    return (
                      <div 
                        key={provider} 
                        className="response-card"
                        style={{ '--provider-color': config.color } as React.CSSProperties}
                      >
                        <div className="card-header">
                          <span className="card-icon">{config.icon}</span>
                          <span className="card-name">{config.name}</span>
                          <span className="card-model">{modelNames[config.keyName]}</span>
                        </div>
                        <div className="card-content">
                          {isLoading ? (
                            <div className="loading">
                              <div className="loading-dots">
                                <span></span><span></span><span></span>
                              </div>
                              <span>Thinking...</span>
                            </div>
                          ) : error ? (
                            <div className="error">{error}</div>
                          ) : responseMsg ? (
                            <div className="response-text markdown-content">
                              <ReactMarkdown remarkPlugins={[remarkGfm]}>{responseMsg.content}</ReactMarkdown>
                            </div>
                          ) : (
                            <div className="placeholder">
                              {apiKeys[config.keyName] ? 'No response' : 'API key not configured'}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="input-container">
          <textarea
            className="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask all AIs a question... (Enter to send, Shift+Enter for new line)"
            rows={1}
          />
          <button 
            className="send-btn"
            onClick={handleSend}
            disabled={!input.trim()}
          >
            Send →
          </button>
        </div>
        <div className="footer-links">
          <a href="https://github.com/vladgurgov/soviet" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </footer>

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
}

export default App;


