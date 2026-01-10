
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
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden transition-all">
      <div className="flex bg-slate-50 border-b border-slate-200 p-1">
        <button onClick={() => { setActiveTab('topics'); setEditingTopic(null); }} className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all ${activeTab === 'topics' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Curriculum Topics</button>
        <button onClick={() => { setActiveTab('lessons'); setEditingLesson(null); }} className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all ${activeTab === 'lessons' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Lesson Modules</button>
      </div>
      <div className="p-8">
        {activeTab === 'topics' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">{editingTopic ? 'Update Topic' : 'Create New Topic'}</h3>
              <form onSubmit={handleTopicSubmit} className="space-y-4">
                <input type="text" placeholder="Title" value={topicForm.title} onChange={e => setTopicForm({...topicForm, title: e.target.value})} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
                <input type="text" placeholder="Icon" value={topicForm.icon} onChange={e => setTopicForm({...topicForm, icon: e.target.value})} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
                <textarea rows={3} placeholder="Description" value={topicForm.description} onChange={e => setTopicForm({...topicForm, description: e.target.value})} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
                <div className="flex gap-2">
                  <button type="submit" className="flex-grow bg-indigo-600 text-white font-bold rounded-xl py-3">{editingTopic ? 'Update' : 'Add'}</button>
                  {editingTopic && <button type="button" onClick={() => setEditingTopic(null)} className="px-4 py-3 bg-slate-100 rounded-xl">Cancel</button>}
                </div>
              </form>
            </div>
            <div className="lg:col-span-2 space-y-3">
              {topics.map(topic => (
                <div key={topic.id} className="flex items-center justify-between p-4 bg-white rounded-xl border group hover:border-indigo-300 transition-all">
                  <div className="flex items-center space-x-4"><span className="text-3xl">{topic.icon}</span><div><p className="font-bold">{topic.title}</p></div></div>
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setEditingTopic(topic)} className="p-2 text-indigo-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                    <button onClick={() => onUpdateTopics(topics.filter(t => t.id !== topic.id))} className="p-2 text-red-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">{editingLesson ? 'Edit Lesson' : 'Add New Lesson'}</h3>
              <form onSubmit={handleLessonSubmit} className="space-y-4">
                <select value={lessonForm.topicId} onChange={e => setLessonForm({...lessonForm, topicId: e.target.value})} className="w-full p-2.5 bg-slate-50 border rounded-xl appearance-none">
                  <option value="">Choose Topic...</option>
                  {topics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
                </select>
                <input type="text" placeholder="Title" value={lessonForm.title} onChange={e => setLessonForm({...lessonForm, title: e.target.value})} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
                <input type="text" placeholder="YouTube URL" value={lessonForm.youtubeUrl} onChange={e => setLessonForm({...lessonForm, youtubeUrl: e.target.value})} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
                <div className="relative">
                  <label className="flex justify-between text-xs font-bold mb-1"><span>Summary</span><button type="button" onClick={autoFillDescription} className="text-indigo-600">{isGenerating ? 'Synthesizing...' : 'AI Generate'}</button></label>
                  <textarea rows={4} value={lessonForm.description} onChange={e => setLessonForm({...lessonForm, description: e.target.value})} className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="flex-grow bg-indigo-600 text-white font-bold rounded-xl py-3">{editingLesson ? 'Update' : 'Publish'}</button>
                  {editingLesson && <button type="button" onClick={() => setEditingLesson(null)} className="px-4 py-3 bg-slate-100 rounded-xl">Cancel</button>}
                </div>
              </form>
            </div>
            <div className="lg:col-span-2 space-y-3">
              {lessons.map(lesson => (
                <div key={lesson.id} className="group flex items-center justify-between p-4 bg-white rounded-xl border hover:border-indigo-300 transition-all">
                  <div><p className="font-bold">{lesson.title}</p><p className="text-xs text-slate-400">{topics.find(t => t.id === lesson.topicId)?.title}</p></div>
                  <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setEditingLesson(lesson)} className="p-2 text-indigo-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                    <button onClick={() => onUpdateLessons(lessons.filter(l => l.id !== lesson.id))} className="p-2 text-red-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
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
