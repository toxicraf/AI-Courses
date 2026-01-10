
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import TopicGrid from './components/TopicGrid';
import LessonList from './components/LessonList';
import AdminPanel from './components/AdminPanel';
import { db } from './services/db';
import { Topic, Lesson, ViewMode } from './types';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('client');
  const [topics, setTopics] = useState<Topic[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  useEffect(() => {
    const loadedTopics = db.getTopics();
    const loadedLessons = db.getLessons();
    setTopics(loadedTopics);
    setLessons(loadedLessons);
    if (loadedTopics.length > 0 && !selectedTopicId) {
      setSelectedTopicId(loadedTopics[0].id);
    }
  }, []);

  const handleUpdateTopics = (newTopics: Topic[]) => {
    setTopics(newTopics);
    db.saveTopics(newTopics);
    if (selectedTopicId && !newTopics.find(t => t.id === selectedTopicId)) {
      setSelectedTopicId(newTopics[0]?.id || null);
    }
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
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
        <div className="space-y-12 animate-in fade-in duration-1000">
          <section className="text-center space-y-4 max-w-3xl mx-auto py-10">
            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Master the World of <span className="text-indigo-600">AI</span>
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
            {selectedTopicId ? (
              <LessonList 
                lessons={filteredLessons} 
                topicTitle={selectedTopic?.title || ''} 
              />
            ) : (
              <div className="text-center py-20 text-slate-400">
                Select a topic to view available lessons.
              </div>
            )}
          </section>
        </div>
      )}
    </Layout>
  );
};

export default App;
