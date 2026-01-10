
import React from 'react';
import { Lesson } from '../types';

interface LessonListProps {
  lessons: Lesson[];
  topicTitle: string;
}

const LessonList: React.FC<LessonListProps> = ({ lessons, topicTitle }) => {
  const getEmbedUrl = (url: string) => {
    try {
      const videoId = url.split('v=')[1]?.split('&')[0] || url.split('youtu.be/')[1];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    } catch (e) {
      return null;
    }
  };

  if (lessons.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
        <p className="text-slate-400">No lessons available for this topic yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">
          Lessons in <span className="text-indigo-600">{topicTitle}</span>
        </h2>
        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full">
          {lessons.length} Modules
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-video bg-slate-100 relative group">
              {getEmbedUrl(lesson.youtubeUrl) ? (
                <iframe
                  className="w-full h-full"
                  src={getEmbedUrl(lesson.youtubeUrl)!}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-2">{lesson.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-2">{lesson.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <a 
                  href={lesson.youtubeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1"
                >
                  <span>Watch on YouTube</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">NexusAI Certified</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonList;
