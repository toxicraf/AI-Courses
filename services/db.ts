
import { Topic, Lesson } from '../types';

const TOPICS_KEY = 'nexus_ai_topics';
const LESSONS_KEY = 'nexus_ai_lessons';

const defaultTopics: Topic[] = [
  { id: '1', title: 'Machine Learning Basics', description: 'Core concepts of supervised and unsupervised learning.', icon: '🧠' },
  { id: '2', title: 'Natural Language Processing', description: 'How computers understand and generate human language.', icon: '💬' },
  { id: '3', title: 'Computer Vision', description: 'Enabling machines to see and interpret visual data.', icon: '👁️' },
];

const defaultLessons: Lesson[] = [
  { id: '101', topicId: '1', title: 'What is ML?', description: 'A gentle introduction to machine learning.', youtubeUrl: 'https://www.youtube.com/watch?v=HcqpanDadyQ' },
  { id: '201', topicId: '2', title: 'Intro to LLMs', description: 'Understanding Large Language Models like GPT.', youtubeUrl: 'https://www.youtube.com/watch?v=zjkBMFhNj_g' },
];

export const db = {
  getTopics: (): Topic[] => {
    const data = localStorage.getItem(TOPICS_KEY);
    if (!data) {
      localStorage.setItem(TOPICS_KEY, JSON.stringify(defaultTopics));
      return defaultTopics;
    }
    return JSON.parse(data);
  },
  
  saveTopics: (topics: Topic[]) => {
    localStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
  },

  getLessons: (): Lesson[] => {
    const data = localStorage.getItem(LESSONS_KEY);
    if (!data) {
      localStorage.setItem(LESSONS_KEY, JSON.stringify(defaultLessons));
      return defaultLessons;
    }
    return JSON.parse(data);
  },

  saveLessons: (lessons: Lesson[]) => {
    localStorage.setItem(LESSONS_KEY, JSON.stringify(lessons));
  }
};
