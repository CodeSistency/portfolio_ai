import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export function ChatInput({ 
  onSendMessage, 
  disabled = false, 
  placeholder = "Type your message...",
  className 
}: ChatInputProps) {
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    if (!disabled) {
      inputRef.current?.focus();
    }
  }, [disabled]);

  return (
    <form onSubmit={handleSubmit} className={cn("flex gap-3 p-4", className)}>
      <div className="flex-1 relative">
        <Input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          className="glass-input text-white placeholder:text-white/50 focus:placeholder:text-white/30 focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 transition-all duration-300 h-12 text-base px-4"
        />
      </div>
      <Button
        type="submit"
        disabled={!message.trim() || disabled}
        size="icon"
        className="glass-button text-white hover:glow-blue disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 h-12 w-12"
      >
        <Send size={18} />
      </Button>
    </form>
  );
} 