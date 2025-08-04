import { ChatContainer } from '@/components/chat/chat-container';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="h-screen">
        {/* Chat Interface */}
        <div className="h-full">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden h-full">
            {/* Chat Container */}
            <ChatContainer />
          </div>
        </div>
      </div>
    </main>
  );
}
