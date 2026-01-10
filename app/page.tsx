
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

  useEffect(() => {
    const loadedTopics = db.getTopics();
    const loadedLessons = db.getLessons();
    setTopics(loadedTopics);
    setLessons(loadedLessons);
    if (loadedTopics.length > 0) {
      setSelectedTopicId(loadedTopics[0].id);
    }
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

  return (
    <Layout 
      viewMode={viewMode} 
      onToggleView={() => setViewMode(prev => prev === 'admin' ? 'client' : 'admin')}
    >
      {viewMode === 'admin' ? (
        <div className="space-y-6">
          <div className="flex flex-col space-y-2">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Backend Management</h2>
            <p className="text-slate-500">Manage your course curriculum, topics, and AI-powered lesson metadata.</p>
          </div>
          <AdminPanel 
            topics={topics} 
            lessons={lessons} 
            onUpdateTopics={handleUpdateTopics} 
            onUpdateLessons={handleUpdateLessons} 
          />
        </div>
      ) : (
        <div className="space-y-12 transition-opacity duration-700">
          <section className="text-center space-y-4 max-w-3xl mx-auto py-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Master the World of <span className="text-indigo-600 bg-clip-text">AI</span>
            </h2>
            <p className="text-lg text-slate-600 font-medium">
              Explore curated video lessons on the most revolutionary technologies of our time. 
              Choose a path below to start your journey.
            </p>
          </section>

          <section>
            <TopicGrid 
              topics={topics} 
              selectedId={selectedTopicId} 
              onSelect={setSelectedTopicId} 
            />
          </section>

          <hr className="border-slate-200" />

          <section className="min-h-[400px]">
            {selectedTopicId && (
              <LessonList 
                lessons={filteredLessons} 
                topicTitle={selectedTopic?.title || ''} 
              />
            )}
          </section>
        </div>
      )}
    </Layout>
  );
}
