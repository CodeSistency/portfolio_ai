'use client';
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ChatSession } from '@/types/api';
import { ChatStorage } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  Plus, 
  Trash2, 
  Settings, 
  ChevronLeft,
  ChevronRight,
  History,
  Sparkles
} from 'lucide-react';

interface ChatSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentSessionId: string | null;
  onSessionSelect: (session: ChatSession) => void;
  onNewSession: () => void;
  className?: string;
}

export function ChatSidebar({ 
  isOpen, 
  onToggle, 
  currentSessionId, 
  onSessionSelect, 
  onNewSession,
  className 
}: ChatSidebarProps) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [settings, setSettings] = useState({
    theme: 'light',
    autoScroll: true,
    soundEnabled: false,
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    loadSessions();
    loadSettings();
  }, []);

  const loadSessions = () => {
    try {
      const savedSessions = ChatStorage.getChatSessions();
      setSessions(savedSessions);
    } catch (error) {
      console.error('Error loading sessions:', error);
      setSessions([]);
    }
  };

  const loadSettings = () => {
    try {
      const savedSettings = ChatStorage.getSettings();
      setSettings(savedSettings);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleDeleteSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      ChatStorage.deleteChatSession(sessionId);
      loadSessions();
    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  const handleNewSession = () => {
    onNewSession();
    loadSessions();
  };

  const formatSessionTitle = (session: ChatSession): string => {
    const firstMessage = session.messages[0];
    if (firstMessage && firstMessage.content) {
      return firstMessage.content.length > 30 
        ? firstMessage.content.substring(0, 30) + '...'
        : firstMessage.content;
    }
    return `Chat ${new Date(session.createdAt).toLocaleDateString()}`;
  };

  const formatSessionTime = (date: Date): string => {
    const now = new Date();
    const diffInHours = (now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return new Date(date).toLocaleDateString();
    }
  };

  // Don't render anything until client-side hydration is complete
  if (!isClient) {
    return null;
  }

  return (
    <>
      {/* Toggle Button */}
      <Button
        onClick={onToggle}
        variant="ghost"
        size="icon"
        className={cn(
          "fixed top-4 left-4 z-50 glass-button text-white hover:glow-blue",
          isOpen && "left-64"
        )}
      >
        {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
      </Button>

      {/* Sidebar */}
      <div className={cn(
        "fixed top-0 left-0 h-full glass-sidebar transition-transform duration-300 z-40",
        isOpen ? "translate-x-0" : "-translate-x-full",
        "w-64",
        className
      )}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-blue-400" />
                <h2 className="text-lg font-semibold text-white">Chat History</h2>
              </div>
              <Button
                onClick={handleNewSession}
                variant="ghost"
                size="icon"
                className="h-8 w-8 glass-button text-white hover:glow-blue"
              >
                <Plus size={16} />
              </Button>
            </div>
            <Button
              onClick={handleNewSession}
              className="w-full justify-start glass-button text-white hover:glow-blue"
            >
              <Plus size={16} className="mr-2" />
              New Chat
            </Button>
          </div>

          {/* Sessions List */}
          <div className="flex-1 overflow-y-auto chat-scrollbar p-2">
            {sessions.length === 0 ? (
              <div className="text-center py-8 text-white/60">
                <History size={48} className="mx-auto mb-4 text-white/30" />
                <p className="text-sm">No chat history yet</p>
                <p className="text-xs mt-1">Start a new conversation to see it here</p>
              </div>
            ) : (
              <div className="space-y-2">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    onClick={() => onSessionSelect(session)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-300 glass-hover",
                      currentSessionId === session.id
                        ? "glass-card border border-blue-400/30 glow-blue"
                        : "glass-card border border-white/10 hover:border-white/20"
                    )}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <MessageSquare size={16} className="text-white/40 flex-shrink-0" />
                        <p className="text-sm font-medium text-white truncate">
                          {formatSessionTitle(session)}
                        </p>
                      </div>
                      <p className="text-xs text-white/50 mt-1">
                        {formatSessionTime(session.createdAt)}
                      </p>
                    </div>
                    <Button
                      onClick={(e) => handleDeleteSession(session.id, e)}
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity glass-button text-white/60 hover:text-red-400 hover:glow-blue"
                    >
                      <Trash2 size={12} />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-white/10">
            <Button
              onClick={() => {/* TODO: Open settings */}}
              variant="ghost"
              className="w-full justify-start text-white/60 hover:text-white glass-button"
            >
              <Settings size={16} className="mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  );
} 