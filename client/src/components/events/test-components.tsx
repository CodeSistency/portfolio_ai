'use client';
import React from 'react';
import { ParsedEvent } from '@/types/events';
import { EventComponentFactory } from './component-factory';

// Sample data for testing components
const sampleEvents: ParsedEvent[] = [
  {
    id: '1',
    type: 'tool_call',
    toolType: 'get_projects_tool',
    data: { toolName: 'get_projects_tool' },
    timestamp: Date.now(),
    originalEvent: {} as any
  },
  {
    id: '2',
    type: 'tool_response',
    toolType: 'get_projects_tool',
    data: {
      toolData: {
        status: 'success',
        message: 'Projects retrieved successfully',
        projects: [
          {
            id: '1',
            name: 'Portfolio Website',
            description: 'A modern portfolio website built with Next.js and Tailwind CSS',
            url: 'https://example.com',
            tech_stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
            start_date: '2024-01-01',
            end_date: '2024-03-01'
          },
          {
            id: '2',
            name: 'E-commerce Platform',
            description: 'Full-stack e-commerce platform with payment integration',
            url: 'https://shop.example.com',
            tech_stack: ['Node.js', 'Express', 'MongoDB', 'Stripe'],
            start_date: '2024-03-01',
            end_date: '2024-06-01'
          }
        ]
      }
    },
    timestamp: Date.now(),
    originalEvent: {} as any
  },
  {
    id: '3',
    type: 'text_response',
    data: { text: 'Here are your projects. I found 2 projects in your portfolio.' },
    timestamp: Date.now(),
    originalEvent: {} as any
  }
];

export const TestEventComponents: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Event Components Test</h2>
      
      <div className="space-y-4">
        {sampleEvents.map((event, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">
              Event {index + 1}: {event.type} {event.toolType && `(${event.toolType})`}
            </h3>
            <EventComponentFactory.createComponent event={event} />
          </div>
        ))}
      </div>
    </div>
  );
}; 