# ☭ Soviet

A web application that lets you compare responses from multiple AI chatbots side by side.

Send a message once and see how ChatGPT, Claude, Gemini, and Grok each respond - all in one view.

## Features

- 🤖 **Multi-AI Chat**: Query ChatGPT, Claude, Gemini, and Grok simultaneously
- 📊 **Side-by-Side Comparison**: View all 4 responses in a clean 2x2 grid layout
- 💬 **Continuous Conversations**: Maintain separate conversation history with each AI
- 🔐 **Local Storage**: API keys stored securely in your browser
- 🌙 **Dark Theme**: Beautiful dark UI designed for extended use

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open http://localhost:5173 in your browser.

## API Keys Setup

Click the **⚙️ API Keys** button to configure your API keys:

| Provider | Model | Get API Key |
|----------|-------|-------------|
| OpenAI | GPT-4o | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |
| Anthropic | Claude Sonnet | [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys) |
| Google | Gemini 1.5 Flash | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) |
| xAI | Grok | [console.x.ai](https://console.x.ai/) |

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development
- **Zustand** for state management
- **CSS** with custom properties for theming

## Project Structure

```
soviet/
├── src/
│   ├── App.tsx          # Main chat interface
│   ├── App.css          # Main styles
│   ├── SettingsModal.tsx # API key configuration
│   ├── SettingsModal.css
│   ├── api.ts           # API calls to all 4 providers
│   ├── store.ts         # Zustand state management
│   ├── types.ts         # TypeScript definitions
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── index.html
└── package.json
```

## Privacy

- All API keys are stored in your browser's localStorage
- Messages are sent directly to each AI provider's API
- No data is collected or sent to any third-party servers

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## License

MIT


