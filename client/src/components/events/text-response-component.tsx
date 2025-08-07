'use client';

import { ParsedEvent } from '@/types/events';

interface TextResponseComponentProps {
  event: ParsedEvent;
}

export const TextResponseComponent: React.FC<TextResponseComponentProps> = ({ event }) => {
  const text = event.data.text?.trim();
  
  if (!text) {
    return null;
  }

  return (
    <div className="glass-event p-4 rounded-xl border border-white/8">
      <div className="prose prose-sm max-w-none">
        <p className="text-white/90 leading-relaxed whitespace-pre-wrap">
          {text}
        </p>
      </div>
    </div>
  );
}; 