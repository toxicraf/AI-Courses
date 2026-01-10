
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
      <div className="text-center py-24 bg-white/50 border-2 border-dashed border-slate-200 rounded-[3rem]">
        <div className="text-6xl mb-4 opacity-30">📚</div>
        <h3 className="text-xl font-bold text-slate-400">Expanding Curriculum...</h3>
        <p className="text-slate-400 max-w-xs mx-auto mt-2">No lessons have been published for this domain yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-8">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900">
            Current Module: <span className="text-indigo-600 underline decoration-indigo-200 decoration-8 underline-offset-4">{topicTitle}</span>
          </h2>
          <p className="text-slate-500 font-medium">Step-by-step guidance through complex concepts.</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="px-4 py-2 bg-indigo-50 text-indigo-700 text-xs font-black uppercase rounded-full border border-indigo-100">
            {lessons.length} Modules
          </span>
          <span className="px-4 py-2 bg-slate-100 text-slate-600 text-xs font-black uppercase rounded-full border border-slate-200">
            Avg 12m each
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {lessons.map((lesson, idx) => (
          <div key={lesson.id} className="group bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 flex flex-col">
            <div className="aspect-video bg-slate-900 relative">
              {getEmbedUrl(lesson.youtubeUrl) ? (
                <iframe
                  className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity"
                  src={getEmbedUrl(lesson.youtubeUrl)!}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 space-y-4">
                  <svg className="w-16 h-16 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-bold">Video Feed Unavailable</span>
                </div>
              )}
              <div className="absolute top-4 left-4">
                <span className="bg-slate-900/60 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest border border-white/10">
                  Unit {idx + 1}
                </span>
              </div>
            </div>
            
            <div className="p-8 flex-grow flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">{lesson.title}</h3>
                <div className="flex-shrink-0 bg-indigo-50 p-2 rounded-xl">
                   <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                     <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                     <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                   </svg>
                </div>
              </div>
              <p className="text-slate-500 font-medium leading-relaxed mb-6 line-clamp-3">
                {lesson.description}
              </p>
              
              <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                <a 
                  href={lesson.youtubeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center space-x-2 text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors"
                >
                  <div className="bg-red-50 p-1.5 rounded-lg">
                    <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                       <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    </svg>
                  </div>
                  <span>Watch on YouTube</span>
                </a>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <svg key={s} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonList;
