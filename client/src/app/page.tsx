import { ChatContainer } from '@/components/chat/chat-container';

export default function Home() {
  return (
    <main className="min-h-screen bg-stars bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Background overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-purple-900/20"></div>
      
      {/* Main content */}
      <div className="relative z-10 h-screen">
        <div className="h-full p-4">
          <div className="glass-sidebar rounded-3xl shadow-2xl border border-white/10 overflow-hidden h-full backdrop-blur-xl">
            {/* Chat Container */}
            <ChatContainer />
          </div>
        </div>
      </div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-blue-400/30 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-purple-400/25 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </main>
  );
}
