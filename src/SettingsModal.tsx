import { useState, useEffect } from 'react';
import { useStore } from './store';
import { API_KEY_CONFIG, APIKeys, ModelNames } from './types';
import './SettingsModal.css';

interface Props {
  onClose: () => void;
}

function SettingsModal({ onClose }: Props) {
  const { apiKeys, setApiKey, loadApiKeys, modelNames, setModelName, loadModelNames } = useStore();
  const [localKeys, setLocalKeys] = useState<APIKeys>(apiKeys);
  const [localModels, setLocalModels] = useState<ModelNames>(modelNames);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadApiKeys();
    loadModelNames();
  }, [loadApiKeys, loadModelNames]);

  useEffect(() => {
    setLocalKeys(apiKeys);
  }, [apiKeys]);

  useEffect(() => {
    setLocalModels(modelNames);
  }, [modelNames]);

  const handleSaveAll = () => {
    // Save all API keys
    (Object.keys(localKeys) as (keyof APIKeys)[]).forEach((id) => {
      if (localKeys[id] !== apiKeys[id]) {
        setApiKey(id, localKeys[id]);
      }
    });
    
    // Save all model names
    (Object.keys(localModels) as (keyof ModelNames)[]).forEach((id) => {
      if (localModels[id] !== modelNames[id]) {
        setModelName(id, localModels[id]);
      }
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleShowKey = (id: string) => {
    setShowKeys({ ...showKeys, [id]: !showKeys[id] });
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const hasChanges = 
    (Object.keys(localKeys) as (keyof APIKeys)[]).some(id => localKeys[id] !== apiKeys[id]) ||
    (Object.keys(localModels) as (keyof ModelNames)[]).some(id => localModels[id] !== modelNames[id]);

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal">
        <div className="modal-header">
          <h2>⚙️ API Configuration</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-content">
          <p className="modal-description">
            Enter your API keys and model names for each AI provider. Settings are stored locally in your browser.
          </p>

          <div className="api-keys-grid">
            {API_KEY_CONFIG.map((config) => {
              const hasKey = !!localKeys[config.id];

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
                  
                  <div className="input-group">
                    <label className="input-label">API Key</label>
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
                    </div>
                  </div>

                  <div className="input-group">
                    <label className="input-label">Model Name</label>
                    <div className="api-key-input-row">
                      <input
                        type="text"
                        className="api-key-input model-input"
                        value={localModels[config.id]}
                        onChange={(e) => setLocalModels({ ...localModels, [config.id]: e.target.value })}
                        placeholder={config.modelPlaceholder}
                      />
                    </div>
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

          <div className="modal-footer">
            <button 
              className={`save-all-btn ${saved ? 'saved' : ''}`}
              onClick={handleSaveAll}
              disabled={!hasChanges && !saved}
            >
              {saved ? '✓ Saved!' : 'Save All Settings'}
            </button>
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

