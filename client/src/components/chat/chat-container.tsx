'use client';
import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { ChatMessage, ChatSession } from '@/types/api';
import { MessageBubble } from './message-bubble';
import { ChatInput } from './chat-input';
import { ChatSidebar } from './chat-sidebar';
import { chatbotAPI, convertResponseToChatMessage } from '@/lib/api';
import { ChatStorage } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { RefreshCw, AlertCircle, Menu } from 'lucide-react';

interface ChatContainerProps {
  className?: string;
}

export function ChatContainer({ className }: ChatContainerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Set client flag and load initial session
  useEffect(() => {
    setIsClient(true);
    loadInitialSession();
  }, []);

  const loadInitialSession = async () => {
    try {
      const savedSession = ChatStorage.getCurrentSession();
      if (savedSession) {
        // Restore the chatbot API session state
        chatbotAPI.restoreSession(
          savedSession.appName,
          savedSession.userId,
          savedSession.id
        );
        
        // Validate the session exists on the backend
        const sessionExists = await chatbotAPI.validateSession();
        
        if (sessionExists) {
          // Session is valid, use it
          setCurrentSession(savedSession);
          setMessages(savedSession.messages);
          setIsInitialized(true);
        } else {
          // Session doesn't exist, create a new one
          console.log('Saved session not found on backend, creating new session...');
          await initializeChatbot();
        }
      } else {
        await initializeChatbot();
      }
    } catch (error) {
      console.error('Error loading saved session:', error);
      await initializeChatbot();
    }
  };

  const initializeChatbot = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Initialize the chatbot
      await chatbotAPI.initialize();
      
      // Create a new session
      const sessionId = await chatbotAPI.createSession();
      
      setIsInitialized(true);
      
      // Add welcome message
      const welcomeMessage: ChatMessage = {
        id: 'welcome',
        content: 'Hello! I\'m your AI assistant. How can I help you today?',
        role: 'assistant',
        timestamp: new Date(),
      };
      
      setMessages([welcomeMessage]);
      
      // Create and save new session
      const newSession: ChatSession = {
        id: sessionId, // Use the actual session ID from the backend
        appName: chatbotAPI.getSessionInfo().appName || 'unknown',
        userId: chatbotAPI.getSessionInfo().userId || 'unknown',
        messages: [welcomeMessage],
        createdAt: new Date(),
      };
      
      setCurrentSession(newSession);
      try {
        ChatStorage.addChatSession(newSession);
        ChatStorage.setCurrentSession(newSession);
      } catch (error) {
        console.error('Error saving session to localStorage:', error);
      }
    } catch (err) {
      console.error('Failed to initialize chatbot:', err);
      setError('Failed to initialize chatbot. Please try refreshing the page.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (!isInitialized || isLoading) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      content: message,
      role: 'user',
      timestamp: new Date(),
    };

    // Add loading message for AI response
    const loadingMessage: ChatMessage = {
      id: `loading_${Date.now()}`,
      content: '',
      role: 'assistant',
      timestamp: new Date(),
      isLoading: true,
    };

    const updatedMessages = [...messages, userMessage, loadingMessage];
    setMessages(updatedMessages);
    setIsLoading(true);
    setError(null);

    try {
      // Send message to backend
      const response = await chatbotAPI.sendMessage(message);
      
      // Convert response to chat message
      const aiMessage = convertResponseToChatMessage(response);
      
      // Replace loading message with actual response
      const finalMessages = updatedMessages.map(msg => 
        msg.id === loadingMessage.id ? aiMessage : msg
      );
      
      setMessages(finalMessages);
      
      // Update session in localStorage
      if (currentSession) {
        const updatedSession = {
          ...currentSession,
          messages: finalMessages,
        };
        setCurrentSession(updatedSession);
        try {
          ChatStorage.updateChatSession(currentSession.id, finalMessages);
          ChatStorage.setCurrentSession(updatedSession);
        } catch (error) {
          console.error('Error saving session to localStorage:', error);
        }
      }
    } catch (err) {
      console.error('Failed to send message:', err);
      
      // Replace loading message with error
      const errorMessage: ChatMessage = {
        id: `error_${Date.now()}`,
        content: '',
        role: 'assistant',
        timestamp: new Date(),
        error: 'Failed to get response. Please try again.',
      };
      
      const finalMessages = updatedMessages.map(msg => 
        msg.id === loadingMessage.id ? errorMessage : msg
      );
      
      setMessages(finalMessages);
      
      // Update session in localStorage
      if (currentSession) {
        const updatedSession = {
          ...currentSession,
          messages: finalMessages,
        };
        setCurrentSession(updatedSession);
        try {
          ChatStorage.updateChatSession(currentSession.id, finalMessages);
          ChatStorage.setCurrentSession(updatedSession);
        } catch (error) {
          console.error('Error saving session to localStorage:', error);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSession = async () => {
    try {
      // Reset chatbot session
      chatbotAPI.resetSession();
      
      // Initialize new session
      await chatbotAPI.initialize();
      const sessionId = await chatbotAPI.createSession();
      
      // Add welcome message
      const welcomeMessage: ChatMessage = {
        id: 'welcome',
        content: 'Hello! I\'m your AI assistant. How can I help you today?',
        role: 'assistant',
        timestamp: new Date(),
      };
      
      setMessages([welcomeMessage]);
      
      // Create and save new session
      const newSession: ChatSession = {
        id: sessionId, // Use the actual session ID from the backend
        appName: chatbotAPI.getSessionInfo().appName || 'unknown',
        userId: chatbotAPI.getSessionInfo().userId || 'unknown',
        messages: [welcomeMessage],
        createdAt: new Date(),
      };
      
      setCurrentSession(newSession);
      try {
        ChatStorage.addChatSession(newSession);
        ChatStorage.setCurrentSession(newSession);
      } catch (error) {
        console.error('Error saving new session to localStorage:', error);
      }
    } catch (err) {
      console.error('Failed to create new session:', err);
      setError('Failed to create new session. Please try again.');
    }
  };

  const handleSessionSelect = async (session: ChatSession) => {
    // Restore the chatbot API session state
    chatbotAPI.restoreSession(
      session.appName,
      session.userId,
      session.id
    );
    
    // Validate the session exists on the backend
    const sessionExists = await chatbotAPI.validateSession();
    
    if (sessionExists) {
      // Session is valid, use it
      setCurrentSession(session);
      setMessages(session.messages);
      try {
        ChatStorage.setCurrentSession(session);
      } catch (error) {
        console.error('Error setting current session:', error);
      }
    } else {
      // Session doesn't exist, create a new one
      console.log('Selected session not found on backend, creating new session...');
      await initializeChatbot();
    }
    
    setIsSidebarOpen(false);
  };

  const handleRetry = () => {
    setError(null);
    initializeChatbot();
  };

  // Don't render anything until client-side hydration is complete
  if (!isClient) {
    return (
      <div className={cn("flex flex-col h-full", className)}>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading && !isInitialized) {
    return (
      <div className={cn("flex flex-col h-full", className)}>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Initializing chatbot...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !isInitialized) {
    return (
      <div className={cn("flex flex-col h-full", className)}>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-4" />
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={handleRetry} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Sidebar */}
      <ChatSidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        currentSessionId={currentSession?.id || null}
        onSessionSelect={handleSessionSelect}
        onNewSession={handleNewSession}
      />

      {/* Main Chat Interface */}
      <div className={cn(
        "flex flex-col h-full transition-all duration-300",
        isSidebarOpen && "lg:ml-64",
        className
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              variant="ghost"
              size="icon"
              className="lg:hidden"
            >
              <Menu size={20} />
            </Button>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">AI Assistant</h1>
              <p className="text-sm text-gray-500">
                {currentSession?.id && currentSession.id.length > 0 ? `Session: ${currentSession.id.slice(-8)}` : 'New chat'}
              </p>
            </div>
          </div>
          <Button onClick={handleNewSession} variant="outline" size="sm">
            New Chat
          </Button>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto chat-scrollbar">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={!isInitialized || isLoading}
          placeholder={isLoading ? "AI is thinking..." : "Type your message..."}
        />
      </div>
    </>
  );
} 