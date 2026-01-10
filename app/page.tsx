
'use client';

import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import TopicGrid from '../components/TopicGrid';
import LessonList from '../components/LessonList';
import AdminPanel from '../components/AdminPanel';
import { db } from '../services/db';
import { Topic, Lesson, ViewMode } from '../types';

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>('client');
  const [topics, setTopics] = useState<Topic[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadedTopics = db.getTopics();
    const loadedLessons = db.getLessons();
    setTopics(loadedTopics);
    setLessons(loadedLessons);
    if (loadedTopics.length > 0) {
      setSelectedTopicId(loadedTopics[0].id);
    }
    setIsLoaded(true);
  }, []);

  const handleUpdateTopics = (newTopics: Topic[]) => {
    setTopics(newTopics);
    db.saveTopics(newTopics);
  };

  const handleUpdateLessons = (newLessons: Lesson[]) => {
    setLessons(newLessons);
    db.saveLessons(newLessons);
  };

  const filteredLessons = lessons.filter(l => l.topicId === selectedTopicId);
  const selectedTopic = topics.find(t => t.id === selectedTopicId);

  if (!isLoaded) return <div className="min-h-screen bg-slate-50 animate-pulse"></div>;

  return (
    <Layout 
      viewMode={viewMode} 
      onToggleView={() => setViewMode(prev => prev === 'admin' ? 'client' : 'admin')}
    >
      {viewMode === 'admin' ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex flex-col space-y-2">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Management Portal</h2>
            <p className="text-slate-500 text-lg">Control the nexus of knowledge. Manage topics, curate lessons, and use AI to craft descriptions.</p>
          </div>
          <AdminPanel 
            topics={topics} 
            lessons={lessons} 
            onUpdateTopics={handleUpdateTopics} 
            onUpdateLessons={handleUpdateLessons} 
          />
        </div>
      ) : (
        <div className="space-y-20 transition-all duration-1000 animate-in fade-in">
          {/* Hero Section */}
          <section className="relative overflow-hidden py-16 md:py-24">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
              <div className="absolute top-0 left-1/4 w-72 h-72 bg-indigo-400/10 rounded-full blur-[120px] animate-pulse"></div>
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-[120px]"></div>
            </div>
            
            <div className="text-center space-y-8 max-w-4xl mx-auto">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider animate-bounce">
                <span>New: Generative AI Module is Live</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] text-balance">
                The Curriculum for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient-x">AI Century.</span>
              </h2>
              <p className="text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
                Unlock specialized video courses on machine learning, NLP, and more. 
                Built for the next generation of engineers and visionaries.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button 
                   onClick={() => {
                     const el = document.getElementById('curriculum');
                     el?.scrollIntoView({ behavior: 'smooth' });
                   }}
                   className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all"
                >
                  Explore Modules
                </button>
                <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 font-bold rounded-2xl hover:bg-slate-50 transition-all">
                  Watch Trailer
                </button>
              </div>
            </div>
          </section>

          {/* Curriculum Navigation */}
          <section id="curriculum" className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-slate-900">Learning Paths</h3>
                <p className="text-slate-500 font-medium">Select a core domain to view its specialized curriculum.</p>
              </div>
              <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
                <button className="px-4 py-2 bg-slate-50 rounded-xl text-sm font-bold text-slate-900">Grid View</button>
                <button className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-slate-600">Map View</button>
              </div>
            </div>
            
            <TopicGrid 
              topics={topics} 
              selectedId={selectedTopicId} 
              onSelect={setSelectedTopicId} 
            />
          </section>

          <hr className="border-slate-200/50" />

          {/* Lesson Display */}
          <section className="min-h-[500px]">
            {selectedTopicId ? (
              <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
                <LessonList 
                  lessons={filteredLessons} 
                  topicTitle={selectedTopic?.title || ''} 
                />
              </div>
            ) : (
              <div className="text-center py-32 bg-white/50 border-2 border-dashed border-slate-200 rounded-[3rem]">
                <div className="text-6xl mb-4">🔭</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to Start?</h3>
                <p className="text-slate-500">Select a topic above to reveal the learning modules.</p>
              </div>
            )}
          </section>
        </div>
      )}
    </Layout>
  );
}
