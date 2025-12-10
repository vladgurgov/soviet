import { useState, useEffect } from 'react';
import { useStore } from './store';
import { API_KEY_CONFIG, APIKeys } from './types';
import './SettingsModal.css';

interface Props {
  onClose: () => void;
}

function SettingsModal({ onClose }: Props) {
  const { apiKeys, setApiKey, loadApiKeys } = useStore();
  const [localKeys, setLocalKeys] = useState<APIKeys>(apiKeys);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  useEffect(() => {
    loadApiKeys();
  }, [loadApiKeys]);

  useEffect(() => {
    setLocalKeys(apiKeys);
  }, [apiKeys]);

  const handleSave = (id: keyof APIKeys) => {
    setApiKey(id, localKeys[id]);
    setSaved({ ...saved, [id]: true });
    setTimeout(() => setSaved({ ...saved, [id]: false }), 2000);
  };

  const toggleShowKey = (id: string) => {
    setShowKeys({ ...showKeys, [id]: !showKeys[id] });
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal">
        <div className="modal-header">
          <h2>⚙️ API Configuration</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-content">
          <p className="modal-description">
            Enter your API keys to enable each AI provider. Keys are stored locally in your browser.
          </p>

          <div className="api-keys-grid">
            {API_KEY_CONFIG.map((config) => {
              const hasKey = !!localKeys[config.id];
              const isChanged = localKeys[config.id] !== apiKeys[config.id];
              const isSaved = saved[config.id];

              return (
                <div 
                  key={config.id} 
                  className="api-key-card"
                  style={{ '--provider-color': config.color } as React.CSSProperties}
                >
                  <div className="api-key-header">
                    <span className="api-key-icon">{config.icon}</span>
                    <div className="api-key-info">
                      <span className="api-key-name">{config.name}</span>
                      <span className="api-key-provider">{config.provider}</span>
                    </div>
                    <div className={`status-badge ${hasKey ? 'configured' : 'not-set'}`}>
                      {hasKey ? '✓ Configured' : '⚠ Not set'}
                    </div>
                  </div>
                  
                  <div className="api-key-input-row">
                    <input
                      type={showKeys[config.id] ? 'text' : 'password'}
                      className="api-key-input"
                      value={localKeys[config.id]}
                      onChange={(e) => setLocalKeys({ ...localKeys, [config.id]: e.target.value })}
                      placeholder={config.placeholder}
                    />
                    <button 
                      className="toggle-visibility-btn"
                      onClick={() => toggleShowKey(config.id)}
                      title={showKeys[config.id] ? 'Hide' : 'Show'}
                    >
                      {showKeys[config.id] ? '🙈' : '👁️'}
                    </button>
                    <button
                      className={`save-btn ${isSaved ? 'saved' : ''}`}
                      onClick={() => handleSave(config.id)}
                      disabled={!isChanged}
                      style={{ backgroundColor: isChanged ? config.color : undefined }}
                    >
                      {isSaved ? '✓ Saved' : 'Save'}
                    </button>
                  </div>
                  
                  <a 
                    href={config.helpUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="api-key-help"
                  >
                    Get your API key →
                  </a>
                </div>
              );
            })}
          </div>

          <div className="privacy-notice">
            <span className="privacy-icon">🔒</span>
            <div>
              <strong>Privacy Note</strong>
              <p>Your API keys are stored locally in your browser and are only sent directly to the respective AI providers.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsModal;
