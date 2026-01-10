
import React, { useState } from 'react';
import { Topic, Lesson } from '../types';
import { generateAIdescription } from '../services/geminiService';

interface AdminPanelProps {
  topics: Topic[];
  lessons: Lesson[];
  onUpdateTopics: (topics: Topic[]) => void;
  onUpdateLessons: (lessons: Lesson[]) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ topics, lessons, onUpdateTopics, onUpdateLessons }) => {
  const [activeTab, setActiveTab] = useState<'topics' | 'lessons'>('topics');
  
  // Topic Form
  const [topicTitle, setTopicTitle] = useState('');
  const [topicDesc, setTopicDesc] = useState('');
  const [topicIcon, setTopicIcon] = useState('🎓');

  // Lesson Form
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonDesc, setLessonDesc] = useState('');
  const [lessonUrl, setLessonUrl] = useState('');
  const [lessonTopicId, setLessonTopicId] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicTitle) return;
    const newTopic: Topic = {
      id: Date.now().toString(),
      title: topicTitle,
      description: topicDesc,
      icon: topicIcon
    };
    onUpdateTopics([...topics, newTopic]);
    setTopicTitle('');
    setTopicDesc('');
  };

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonTitle || !lessonTopicId) return;
    const newLesson: Lesson = {
      id: Date.now().toString(),
      topicId: lessonTopicId,
      title: lessonTitle,
      description: lessonDesc,
      youtubeUrl: lessonUrl
    };
    onUpdateLessons([...lessons, newLesson]);
    setLessonTitle('');
    setLessonDesc('');
    setLessonUrl('');
  };

  const deleteTopic = (id: string) => {
    onUpdateTopics(topics.filter(t => t.id !== id));
    onUpdateLessons(lessons.filter(l => l.topicId !== id));
  };

  const deleteLesson = (id: string) => {
    onUpdateLessons(lessons.filter(l => l.id !== id));
  };

  const autoFillDescription = async () => {
    if (!lessonTitle) return;
    setIsGenerating(true);
    const context = topics.find(t => t.id === lessonTopicId)?.title || "AI";
    const desc = await generateAIdescription(lessonTitle, context);
    setLessonDesc(desc);
    setIsGenerating(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="flex border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('topics')}
          className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'topics' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          Manage Topics
        </button>
        <button 
          onClick={() => setActiveTab('lessons')}
          className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'lessons' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          Manage Lessons
        </button>
      </div>

      <div className="p-6">
        {activeTab === 'topics' ? (
          <div className="space-y-8">
            <form onSubmit={handleAddTopic} className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl">
              <input 
                type="text" placeholder="Title" value={topicTitle} onChange={e => setTopicTitle(e.target.value)}
                className="p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <input 
                type="text" placeholder="Description" value={topicDesc} onChange={e => setTopicDesc(e.target.value)}
                className="p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <input 
                type="text" placeholder="Icon (e.g. 🧠)" value={topicIcon} onChange={e => setTopicIcon(e.target.value)}
                className="p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button type="submit" className="bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700 transition-colors">
                Add Topic
              </button>
            </form>

            <div className="space-y-3">
              <h3 className="font-semibold text-slate-700">Existing Topics ({topics.length})</h3>
              <div className="divide-y border rounded-xl overflow-hidden">
                {topics.map(topic => (
                  <div key={topic.id} className="flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{topic.icon}</span>
                      <div>
                        <p className="font-medium">{topic.title}</p>
                        <p className="text-xs text-slate-500">{topic.description}</p>
                      </div>
                    </div>
                    <button onClick={() => deleteTopic(topic.id)} className="text-red-500 hover:text-red-700 p-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <form onSubmit={handleAddLesson} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl">
              <select 
                value={lessonTopicId} onChange={e => setLessonTopicId(e.target.value)}
                className="p-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="">Select Topic</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
              </select>
              <input 
                type="text" placeholder="Lesson Title" value={lessonTitle} onChange={e => setLessonTitle(e.target.value)}
                className="p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <input 
                type="text" placeholder="YouTube URL" value={lessonUrl} onChange={e => setLessonUrl(e.target.value)}
                className="p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <div className="relative">
                <input 
                  type="text" placeholder="Description" value={lessonDesc} onChange={e => setLessonDesc(e.target.value)}
                  className="w-full p-2 pr-24 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <button 
                  type="button" 
                  onClick={autoFillDescription}
                  disabled={isGenerating || !lessonTitle}
                  className="absolute right-1 top-1 bottom-1 px-2 text-[10px] bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 disabled:opacity-50"
                >
                  {isGenerating ? '...' : 'AI Generate'}
                </button>
              </div>
              <button type="submit" className="md:col-span-2 bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700 transition-colors">
                Add Lesson
              </button>
            </form>

            <div className="space-y-3">
              <h3 className="font-semibold text-slate-700">Existing Lessons ({lessons.length})</h3>
              <div className="divide-y border rounded-xl overflow-hidden">
                {lessons.map(lesson => (
                  <div key={lesson.id} className="flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors">
                    <div className="flex-grow">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
                          {topics.find(t => t.id === lesson.topicId)?.title || 'Unknown Topic'}
                        </span>
                        <p className="font-medium">{lesson.title}</p>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 truncate max-w-md">{lesson.description}</p>
                    </div>
                    <button onClick={() => deleteLesson(lesson.id)} className="text-red-500 hover:text-red-700 p-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
