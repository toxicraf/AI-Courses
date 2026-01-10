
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
      {topics.map((topic) => (
        <button
          key={topic.id}
          onClick={() => onSelect(topic.id)}
          className={`relative group text-left p-8 rounded-[2rem] border-2 transition-all duration-500 overflow-hidden ${
            selectedId === topic.id
              ? 'bg-indigo-600 border-indigo-600 text-white shadow-2xl shadow-indigo-200 scale-105'
              : 'bg-white border-slate-100 text-slate-900 hover:border-indigo-200 hover:shadow-xl hover:-translate-y-1'
          }`}
        >
          {/* Subtle background decoration */}
          <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-10 transition-transform duration-700 group-hover:scale-150 ${selectedId === topic.id ? 'bg-white' : 'bg-indigo-600'}`}></div>
          
          <div className="relative z-10 flex flex-col h-full">
            <div className={`text-4xl mb-6 w-16 h-16 flex items-center justify-center rounded-2xl transition-colors duration-300 ${
              selectedId === topic.id ? 'bg-white/20' : 'bg-slate-50 group-hover:bg-indigo-50'
            }`}>
              {topic.icon}
            </div>
            
            <h3 className={`text-xl font-black mb-3 leading-tight ${selectedId === topic.id ? 'text-white' : 'text-slate-800'}`}>
              {topic.title}
            </h3>
            
            <p className={`text-sm font-medium leading-relaxed opacity-80 ${selectedId === topic.id ? 'text-indigo-50' : 'text-slate-500'}`}>
              {topic.description}
            </p>
            
            {selectedId === topic.id && (
              <div className="absolute top-6 right-6">
                <div className="bg-white/20 p-1.5 rounded-full">
                   <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                   </svg>
                </div>
              </div>
            )}
          </div>
        </button>
      ))}
    </div>
  );
};

export default TopicGrid;
