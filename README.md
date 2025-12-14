# 🤖 Multimodal AI Chat Assistant

A stunning, feature-rich chat application powered by **Google Gemini** and **LangChain 1.1.3** with support for text, images, PDFs, audio, and video.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![LangChain](https://img.shields.io/badge/LangChain-1.1.3-green) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4)

## ✨ Features

- 💬 **Text Chat** - Conversational AI with markdown support
- 🖼️ **Image Analysis** - Upload and analyze images
- 📄 **PDF Processing** - Extract and discuss document content
- 🎵 **Audio Support** - Process audio files
- 🎬 **Video Analysis** - Understand video content
- 🎨 **Stunning UI** - Glassmorphism design with animations
- 💻 **Code Highlighting** - Syntax highlighting for code blocks
- 🌙 **Dark Theme** - Modern, eye-friendly interface

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

```bash
# Clone or create project
npx create-next-app@latest multimodal-chat-app --typescript --tailwind --app
cd multimodal-chat-app

# Install dependencies
npm install langchain@1.1.3 @langchain/google-genai zod react-markdown react-syntax-highlighter
npm install -D @types/react-syntax-highlighter

# Setup environment
echo "GOOGLE_API_KEY=your_api_key_here" > .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## 📁 Project Structure

```
multimodal-chat-app/
├── app/
│   ├── api/chat/route.ts    # LangChain API endpoint
│   └── page.tsx              # Main chat interface
├── .env.local                # API keys
└── package.json              # Dependencies
```

## 🎯 Usage

### Text Chat
Simply type your message and press **Enter**

### Upload Files
1. Click the 📎 button
2. Select files (images, PDFs, audio, video)
3. Ask questions about the content

### Keyboard Shortcuts
- `Enter` - Send message
- `Shift + Enter` - New line

## 🎨 UI Highlights

- **Glassmorphism** - Frosted glass effects
- **Animated Backgrounds** - Pulsing gradient orbs
- **Smooth Transitions** - 300ms animations
- **Glow Effects** - Hover states with shadows
- **Markdown Support** - Rich text formatting
- **Code Blocks** - Syntax highlighting

## 🔧 Configuration

### Change Model
Edit `app/api/chat/route.ts`:
```typescript
const model = new ChatGoogleGenerativeAI({
  modelName: "gemini-2.0-flash-exp", // Change model here
  temperature: 0.7,
});
```

### Supported Models
- `gemini-2.0-flash-exp` - Fast (Default)
- `gemini-2.5-flash` - Balanced
- `gemini-3-pro-preview` - Most capable

## 📦 Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **LangChain 1.1.3** - AI orchestration
- **Google Gemini** - Multimodal AI model
- **Tailwind CSS** - Styling
- **React Markdown** - Markdown rendering
- **Prism** - Syntax highlighting

## 🐛 Troubleshooting

### API Key Error
Ensure `.env.local` contains valid API key:
```bash
GOOGLE_API_KEY=your_actual_key_here
```

### File Upload Issues
- Maximum file size: 20MB
- Supported formats: JPG, PNG, PDF, MP3, MP4

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## 📝 License

MIT License - Feel free to use for personal or commercial projects

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 🌟 Acknowledgments

- Built with [LangChain](https://js.langchain.com/)
- Powered by [Google Gemini](https://deepmind.google/technologies/gemini/)
- UI inspired by modern design trends

---

**Made with ❤️ using Next.js, LangChain, and Gemini AI**