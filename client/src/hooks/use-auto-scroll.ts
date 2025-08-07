import { useEffect, useRef, useState } from 'react';

interface UseAutoScrollOptions {
  enabled?: boolean;
  threshold?: number;
  behavior?: ScrollBehavior;
}

export const useAutoScroll = (options: UseAutoScrollOptions = {}) => {
  const { enabled = true, threshold = 100, behavior = 'smooth' } = options;
  const containerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);

  const scrollToBottom = (customBehavior?: ScrollBehavior) => {
    messagesEndRef.current?.scrollIntoView({ 
      behavior: customBehavior || behavior 
    });
  };

  const isNearBottom = () => {
    if (!containerRef.current) return true;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    return scrollHeight - scrollTop - clientHeight < threshold;
  };

  const handleScroll = () => {
    if (containerRef.current) {
      const isNearBottomNow = isNearBottom();
      setShouldAutoScroll(isNearBottomNow);
    }
  };

  // Set up scroll listener
  useEffect(() => {
    const container = containerRef.current;
    if (container && enabled) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [enabled]);

  // Auto-scroll when messages change
  const autoScroll = (force = false) => {
    if ((shouldAutoScroll || force) && isNearBottom()) {
      scrollToBottom();
    }
  };

  // Force scroll to bottom
  const forceScrollToBottom = () => {
    setShouldAutoScroll(true);
    scrollToBottom('smooth');
  };

  return {
    containerRef,
    messagesEndRef,
    shouldAutoScroll,
    autoScroll,
    forceScrollToBottom,
    scrollToBottom,
    isNearBottom
  };
};
