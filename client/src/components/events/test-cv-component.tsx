'use client';
import React from 'react';
import { ParsedEvent } from '@/types/events';
import { CVComponent } from './cv-components';

const sampleCVEvent: ParsedEvent = {
  type: 'tool_response',
  toolType: 'get_cv_tool',
  data: {
    toolData: {
      status: 'success',
      message: 'CV information retrieved successfully',
      cv: {
        id: 'cv_001',
        personal_info: {
          name: 'John Doe',
          title: 'Senior Software Engineer',
          email: 'john.doe@example.com',
          phone: '+1 (555) 123-4567',
          website: 'https://johndoe.dev',
          github: 'https://github.com/johndoe',
          linkedin: 'https://linkedin.com/in/johndoe',
          bio: 'Passionate software engineer with 5+ years of experience in full-stack development.',
          location: 'San Francisco, CA'
        },
        experience: [
          {
            role: 'Senior Software Engineer',
            company: 'Tech Corp',
            start_date: '2022-01',
            end_date: 'Present',
            description: 'Led development of microservices architecture and mentored junior developers.',
            technologies: ['Python', 'React', 'AWS', 'Docker']
          },
          {
            role: 'Software Engineer',
            company: 'Startup Inc',
            start_date: '2020-03',
            end_date: '2021-12',
            description: 'Developed and maintained web applications using modern technologies.',
            technologies: ['JavaScript', 'Node.js', 'MongoDB', 'Express']
          }
        ],
        skills: {
          technical: [
            { name: 'Python', level: 5 },
            { name: 'JavaScript', level: 4 },
            { name: 'React', level: 4 },
            { name: 'Node.js', level: 3 },
            { name: 'AWS', level: 3 },
            { name: 'Docker', level: 4 }
          ],
          soft: [
            { name: 'Leadership', level: 4 },
            { name: 'Communication', level: 5 },
            { name: 'Problem Solving', level: 4 },
            { name: 'Teamwork', level: 5 }
          ]
        },
        projects: [
          {
            name: 'E-commerce Platform',
            description: 'Built a full-stack e-commerce platform with payment integration.',
            url: 'https://github.com/johndoe/ecommerce',
            tech_stack: ['React', 'Node.js', 'Stripe', 'MongoDB']
          },
          {
            name: 'Task Management App',
            description: 'Developed a collaborative task management application.',
            url: 'https://github.com/johndoe/taskapp',
            tech_stack: ['Vue.js', 'Firebase', 'Vuex']
          }
        ],
        education: [
          {
            degree: 'Bachelor of Science in Computer Science',
            institution: 'University of Technology',
            start_date: '2016-09',
            end_date: '2020-05',
            description: 'Graduated with honors. Specialized in software engineering and algorithms.'
          }
        ],
        languages: [
          { name: 'English', level: 'Native' },
          { name: 'Spanish', level: 'Fluent' },
          { name: 'French', level: 'Intermediate' }
        ]
      }
    }
  },
  timestamp: Date.now(),
  id: 'test_cv_event',
  originalEvent: {} as any
};

export const TestCVComponent: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">CV Component Test</h2>
      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-2">
            Test CV Component with Sample Data
          </h3>
          <CVComponent event={sampleCVEvent} />
        </div>
      </div>
    </div>
  );
}; 