
'use client';

import React, { useState, useEffect } from 'react';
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
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);
  const [topicForm, setTopicForm] = useState({ title: '', description: '', icon: '🧠' });
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [lessonForm, setLessonForm] = useState({ title: '', description: '', youtubeUrl: '', topicId: '' });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (editingTopic) {
      setTopicForm({ title: editingTopic.title, description: editingTopic.description, icon: editingTopic.icon });
    } else {
      setTopicForm({ title: '', description: '', icon: '🧠' });
    }
  }, [editingTopic]);

  useEffect(() => {
    if (editingLesson) {
      setLessonForm({ 
        title: editingLesson.title, 
        description: editingLesson.description, 
        youtubeUrl: editingLesson.youtubeUrl, 
        topicId: editingLesson.topicId 
      });
    } else {
      setLessonForm({ title: '', description: '', youtubeUrl: '', topicId: '' });
    }
  }, [editingLesson]);

  const handleTopicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicForm.title) return;
    if (editingTopic) {
      onUpdateTopics(topics.map(t => t.id === editingTopic.id ? { ...t, ...topicForm } : t));
      setEditingTopic(null);
    } else {
      const newTopic: Topic = { id: Date.now().toString(), ...topicForm };
      onUpdateTopics([...topics, newTopic]);
    }
    setTopicForm({ title: '', description: '', icon: '🧠' });
  };

  const handleLessonSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonForm.title || !lessonForm.topicId) return;
    if (editingLesson) {
      onUpdateLessons(lessons.map(l => l.id === editingLesson.id ? { ...l, ...lessonForm } : l));
      setEditingLesson(null);
    } else {
      const newLesson: Lesson = { id: Date.now().toString(), ...lessonForm };
      onUpdateLessons([...lessons, newLesson]);
    }
    setLessonForm({ title: '', description: '', youtubeUrl: '', topicId: '' });
  };

  const autoFillDescription = async () => {
    if (!lessonForm.title) return;
    setIsGenerating(true);
    const context = topics.find(t => t.id === lessonForm.topicId)?.title || "AI";
    const desc = await generateAIdescription(lessonForm.title, context);
    setLessonForm(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden transition-all">
      <div className="flex bg-slate-50/50 border-b border-slate-200 p-2">
        <button 
          onClick={() => { setActiveTab('topics'); setEditingTopic(null); }} 
          className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 rounded-2xl text-sm font-black transition-all ${
            activeTab === 'topics' 
              ? 'bg-white text-indigo-600 shadow-xl shadow-indigo-100 ring-1 ring-slate-200' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span>Curriculum Domains</span>
        </button>
        <button 
          onClick={() => { setActiveTab('lessons'); setEditingLesson(null); }} 
          className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 rounded-2xl text-sm font-black transition-all ${
            activeTab === 'lessons' 
              ? 'bg-white text-indigo-600 shadow-xl shadow-indigo-100 ring-1 ring-slate-200' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span>Course Modules</span>
        </button>
      </div>

      <div className="p-10">
        {activeTab === 'topics' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-8">
              <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-200">
                <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center space-x-2">
                  <span className="bg-indigo-600 w-2 h-6 rounded-full inline-block"></span>
                  <span>{editingTopic ? 'Edit Topic' : 'New Topic'}</span>
                </h3>
                <form onSubmit={handleTopicSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Title</label>
                    <input type="text" placeholder="e.g. Applied Robotics" value={topicForm.title} onChange={e => setTopicForm({...topicForm, title: e.target.value})} className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none font-bold" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Icon (Emoji)</label>
                    <input type="text" placeholder="🧠" value={topicForm.icon} onChange={e => setTopicForm({...topicForm, icon: e.target.value})} className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-2xl" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Overview</label>
                    <textarea rows={4} placeholder="What will they learn?" value={topicForm.description} onChange={e => setTopicForm({...topicForm, description: e.target.value})} className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none font-medium text-slate-600" />
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button type="submit" className="flex-grow bg-slate-900 text-white font-black rounded-2xl py-4 hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">{editingTopic ? 'Save Changes' : 'Create Topic'}</button>
                    {editingTopic && <button type="button" onClick={() => setEditingTopic(null)} className="px-6 py-4 bg-white border border-slate-200 rounded-2xl font-bold hover:bg-slate-50">Cancel</button>}
                  </div>
                </form>
              </div>
            </div>
            
            <div className="lg:col-span-8 space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">{topics.length} Domains Active</span>
              </div>
              {topics.map(topic => (
                <div key={topic.id} className="group flex items-center justify-between p-6 bg-white rounded-3xl border border-slate-200 hover:border-indigo-400 transition-all shadow-sm hover:shadow-lg">
                  <div className="flex items-center space-x-6">
                    <div className="text-4xl bg-slate-50 p-4 rounded-2xl group-hover:scale-110 transition-transform">{topic.icon}</div>
                    <div>
                      <h4 className="font-black text-lg text-slate-900 leading-none mb-1">{topic.title}</h4>
                      <p className="text-sm text-slate-500 font-medium line-clamp-1">{topic.description}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => setEditingTopic(topic)} className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                    <button onClick={() => onUpdateTopics(topics.filter(t => t.id !== topic.id))} className="p-3 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-8">
              <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-200">
                <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center space-x-2">
                  <span className="bg-purple-600 w-2 h-6 rounded-full inline-block"></span>
                  <span>{editingLesson ? 'Edit Module' : 'Add Module'}</span>
                </h3>
                <form onSubmit={handleLessonSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Domain</label>
                    <select value={lessonForm.topicId} onChange={e => setLessonForm({...lessonForm, topicId: e.target.value})} className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold appearance-none">
                      <option value="">Select a Domain...</option>
                      {topics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Lesson Title</label>
                    <input type="text" placeholder="e.g. Deep Learning Intro" value={lessonForm.title} onChange={e => setLessonForm({...lessonForm, title: e.target.value})} className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Video Source (YouTube URL)</label>
                    <input type="text" placeholder="https://youtube.com/..." value={lessonForm.youtubeUrl} onChange={e => setLessonForm({...lessonForm, youtubeUrl: e.target.value})} className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium text-slate-500" />
                  </div>
                  <div className="space-y-1 relative">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Summary</label>
                      <button type="button" onClick={autoFillDescription} disabled={isGenerating || !lessonForm.title} className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-800 disabled:text-slate-300 flex items-center space-x-1">
                        {isGenerating ? <div className="animate-spin w-3 h-3 border-2 border-indigo-600 border-t-transparent rounded-full"></div> : <span>Magic Fill ✨</span>}
                      </button>
                    </div>
                    <textarea rows={4} placeholder="Lesson objectives and outcomes..." value={lessonForm.description} onChange={e => setLessonForm({...lessonForm, description: e.target.value})} className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium text-slate-600 text-sm" />
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button type="submit" className="flex-grow bg-slate-900 text-white font-black rounded-2xl py-4 hover:bg-slate-800 shadow-lg shadow-slate-200">{editingLesson ? 'Sync Changes' : 'Publish Module'}</button>
                    {editingLesson && <button type="button" onClick={() => setEditingLesson(null)} className="px-6 py-4 bg-white border border-slate-200 rounded-2xl font-bold">Cancel</button>}
                  </div>
                </form>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
               <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">{lessons.length} Modules Published</span>
              </div>
              {lessons.map(lesson => (
                <div key={lesson.id} className="group flex items-center justify-between p-6 bg-white rounded-3xl border border-slate-200 hover:border-purple-400 transition-all shadow-sm hover:shadow-lg">
                  <div className="flex items-center space-x-6">
                    <div className="w-24 aspect-video bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
                       <svg className="w-8 h-8 text-slate-300" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>
                    </div>
                    <div>
                      <h4 className="font-black text-lg text-slate-900 leading-none mb-1">{lesson.title}</h4>
                      <p className="text-xs text-indigo-600 font-black uppercase tracking-widest">{topics.find(t => t.id === lesson.topicId)?.title}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => setEditingLesson(lesson)} className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                    <button onClick={() => onUpdateLessons(lessons.filter(l => l.id !== lesson.id))} className="p-3 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
