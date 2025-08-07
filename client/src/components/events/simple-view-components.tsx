'use client';
import React from 'react';
import { ParsedEvent } from '@/types/events';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

// Simple Text Response - Only shows the final text, no technical details
export const SimpleTextResponse: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const text = event.data.text?.trim();
  
  if (!text) {
    return null;
  }

  return (
    <div className="glass-ai p-4 rounded-xl">
      <p className="text-white leading-relaxed whitespace-pre-wrap">
        {text}
      </p>
    </div>
  );
};

// Simple State Update - Completely hidden in simple view
export const SimpleStateUpdate: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  // Don't show anything for state updates in simple view
  return null;
};

// Simple Tool Call - Completely hidden in simple view
export const SimpleToolCall: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  // Don't show anything for tool calls in simple view
  return null;
};

// Simple Tool Response - Completely hidden in simple view
export const SimpleToolResponse: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  // Don't show anything for tool responses in simple view
  return null;
};

// Simple Portfolio Components - Only show relevant information
export const SimpleProjectsComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const projects = event.data.projects;
  
  if (!projects || projects.length === 0) {
    return null;
  }

  return (
    <div className="glass-event p-4 rounded-xl border border-white/8">
      <h3 className="text-white/90 font-semibold mb-3">Projects</h3>
      <div className="space-y-2">
        {projects.slice(0, 3).map((project, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-white/80 text-sm">{project.name}</span>
            {project.url && (
              <a 
                href={project.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 text-xs"
              >
                View
              </a>
            )}
          </div>
        ))}
        {projects.length > 3 && (
          <div className="text-white/50 text-xs mt-2">
            +{projects.length - 3} more projects
          </div>
        )}
      </div>
    </div>
  );
};

// Simple CV Download - Just shows download is ready
export const SimpleCVDownload: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.cv_download) return null;
  
  return (
    <div className="glass-event p-3 rounded-xl border border-green-400/20">
      <div className="flex items-center gap-2 text-green-300">
        <CheckCircle className="h-4 w-4" />
        <span className="text-sm">CV ready for download</span>
      </div>
    </div>
  );
};