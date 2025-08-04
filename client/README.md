# AI Chatbot

A modern, responsive AI chatbot built with Next.js, TypeScript, and Tailwind CSS. This application integrates with a backend AI service to provide intelligent conversational experiences with full chat history support.

## Features

- 🤖 **AI-Powered Conversations**: Integrates with advanced language models
- 💬 **Real-time Chat Interface**: Modern, responsive chat UI
- 🔄 **Session Management**: Automatic session creation and management
- 📱 **Mobile Responsive**: Works seamlessly on all devices
- ⚡ **Fast & Lightweight**: Built with Next.js 15 and optimized for performance
- 🎨 **Beautiful UI**: Modern design with smooth animations
- 💾 **Chat History**: Persistent chat sessions with localStorage
- 📋 **Session Sidebar**: Easy navigation between chat sessions
- 🔒 **CORS-Free**: Uses Next.js API routes to avoid CORS issues

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **State Management**: React Hooks
- **Storage**: localStorage for chat history

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend server running on `http://localhost:8000`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   BACKEND_URL=http://localhost:8000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Backend Integration

This chatbot uses Next.js API routes to proxy requests to your backend, avoiding CORS issues. The following API routes are created:

### API Routes Structure

```
src/app/api/
├── list-apps/route.ts      # GET - Fetch available AI apps
├── sessions/route.ts       # POST - Create new chat session
├── run/route.ts           # POST - Send messages to AI
└── run-sse/route.ts      # POST - Streaming responses
```

### Backend Requirements

Your backend should be running on `http://localhost:8000` and implement the API structure described in the TypeScript interfaces in `src/types/api.ts`.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes for backend proxy
│   │   ├── list-apps/
│   │   ├── sessions/
│   │   ├── run/
│   │   └── run-sse/
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── chat/             # Chat-specific components
│   │   ├── chat-container.tsx
│   │   ├── chat-input.tsx
│   │   ├── chat-sidebar.tsx
│   │   └── message-bubble.tsx
│   └── ui/               # Reusable UI components
│       ├── button.tsx
│       └── input.tsx
├── lib/                  # Utility libraries
│   ├── api.ts            # API service layer
│   ├── storage.ts        # localStorage management
│   └── utils.ts          # Utility functions
└── types/                # TypeScript type definitions
    └── api.ts            # API interfaces
```

## Chat History & localStorage

The application includes comprehensive chat history management:

### Features
- **Persistent Sessions**: All chat sessions are saved in localStorage
- **Session Navigation**: Sidebar to switch between different chat sessions
- **Auto-save**: Messages are automatically saved as you type
- **Session Management**: Create, delete, and switch between sessions
- **Storage Cleanup**: Automatic cleanup of old sessions (keeps last 50)

### Storage Structure
```typescript
// Chat Sessions
localStorage.chatbot_sessions = ChatSession[]

// Current Session
localStorage.chatbot_current_session = ChatSession

// Settings
localStorage.chatbot_settings = ChatSettings
```

## API Service Layer

The application includes a comprehensive API service layer (`src/lib/api.ts`) that handles:

- **Automatic initialization**: Gets available apps and selects the first one
- **Session management**: Creates and manages chat sessions
- **Message handling**: Sends messages and processes responses
- **Error handling**: Comprehensive error management
- **Streaming support**: Optional SSE streaming for real-time responses

## Customization

### Styling

The application uses Tailwind CSS with a custom design system. You can customize:

- Colors: Modify CSS variables in `src/app/globals.css`
- Components: Update component styles in their respective files
- Layout: Modify the main page layout in `src/app/page.tsx`

### Backend Integration

To integrate with a different backend:

1. Update the `BACKEND_URL` in `.env.local`
2. Modify the API interfaces in `src/types/api.ts` to match your backend
3. Update the API routes in `src/app/api/` if needed

### Adding Features

- **File Upload**: Extend the message types to support file attachments
- **Voice Messages**: Add audio recording and playback capabilities
- **Multi-language**: Implement internationalization
- **User Authentication**: Add user login and session management
- **Export Chats**: Add functionality to export chat history

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

The project includes:
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Tailwind CSS for styling

## Troubleshooting

### Common Issues

1. **Backend Connection Failed**
   - Ensure your backend is running on `http://localhost:8000`
   - Check the API endpoints are working
   - Verify the response format matches the TypeScript interfaces
   - Check the Next.js API routes in `src/app/api/`

2. **Session Creation Failed**
   - Check the backend logs for errors
   - Verify the session creation payload format
   - Ensure the app name and user ID are valid

3. **Messages Not Sending**
   - Check browser console for errors
   - Verify the message format
   - Ensure the session is properly initialized

4. **localStorage Issues**
   - Check browser storage limits
   - Clear localStorage if needed: `localStorage.clear()`
   - Verify browser supports localStorage

### Debug Mode

Enable debug logging by adding to `.env.local`:
```env
NEXT_PUBLIC_DEBUG=true
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

---

Built with ❤️ using Next.js and modern web technologies.
