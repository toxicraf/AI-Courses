
'use client';

import React from 'react';
import { Topic } from '../types';

interface TopicGridProps {
  topics: Topic[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const TopicGrid: React.FC<TopicGridProps> = ({ topics, selectedId, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {topics.map((topic) => (
        <button
          key={topic.id}
          onClick={() => onSelect(topic.id)}
          className={`relative text-left p-6 rounded-2xl border transition-all duration-300 transform hover:-translate-y-1 ${
            selectedId === topic.id
              ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200 scale-105'
              : 'bg-white border-slate-200 text-slate-900 hover:border-indigo-300 hover:shadow-lg'
          }`}
        >
          <div className={`text-4xl mb-4 p-3 rounded-xl inline-block ${selectedId === topic.id ? 'bg-white/20' : 'bg-slate-50'}`}>
            {topic.icon}
          </div>
          <h3 className={`text-lg font-bold mb-2 ${selectedId === topic.id ? 'text-white' : 'text-slate-800'}`}>
            {topic.title}
          </h3>
          <p className={`text-sm leading-relaxed ${selectedId === topic.id ? 'text-indigo-100' : 'text-slate-500'}`}>
            {topic.description}
          </p>
          
          {selectedId === topic.id && (
            <div className="absolute top-4 right-4">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default TopicGrid;
