
import { Topic, Lesson } from '../types';

const TOPICS_KEY = 'nexus_ai_topics_v2';
const LESSONS_KEY = 'nexus_ai_lessons_v2';

const defaultTopics: Topic[] = [
  { 
    id: '1', 
    title: 'Machine Learning Basics', 
    description: 'Master the fundamentals of supervised, unsupervised, and reinforcement learning.', 
    icon: '🧠' 
  },
  { 
    id: '2', 
    title: 'Generative AI & LLMs', 
    description: 'Explore the architecture behind GPT, Claude, and Gemini transformer models.', 
    icon: '✨' 
  },
  { 
    id: '3', 
    title: 'Natural Language Processing', 
    description: 'Learn how machines process, analyze, and generate human language.', 
    icon: '💬' 
  },
  { 
    id: '4', 
    title: 'Computer Vision', 
    description: 'Teach machines to interpret and understand the visual world around them.', 
    icon: '👁️' 
  },
  { 
    id: '5', 
    title: 'AI Ethics & Safety', 
    description: 'Critical perspectives on bias, alignment, and the future of responsible AI.', 
    icon: '⚖️' 
  }
];

const defaultLessons: Lesson[] = [
  { 
    id: '101', 
    topicId: '1', 
    title: 'Foundations of ML', 
    description: 'A comprehensive dive into the math and logic behind basic algorithms.', 
    youtubeUrl: 'https://www.youtube.com/watch?v=HcqpanDadyQ' 
  },
  { 
    id: '201', 
    topicId: '2', 
    title: 'Introduction to Transformers', 
    description: 'The breakthrough architecture that enabled the generative AI revolution.', 
    youtubeUrl: 'https://www.youtube.com/watch?v=zjkBMFhNj_g' 
  },
  { 
    id: '301', 
    topicId: '3', 
    title: 'Tokenization Explained', 
    description: 'How text is broken down into numerical representations for models.', 
    youtubeUrl: 'https://www.youtube.com/watch?v=5asL562788M' 
  }
];

export const db = {
  getTopics: (): Topic[] => {
    if (typeof window === 'undefined') return defaultTopics;
    const data = localStorage.getItem(TOPICS_KEY);
    if (!data) {
      localStorage.setItem(TOPICS_KEY, JSON.stringify(defaultTopics));
      return defaultTopics;
    }
    return JSON.parse(data);
  },
  
  saveTopics: (topics: Topic[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
  },

  getLessons: (): Lesson[] => {
    if (typeof window === 'undefined') return defaultLessons;
    const data = localStorage.getItem(LESSONS_KEY);
    if (!data) {
      localStorage.setItem(LESSONS_KEY, JSON.stringify(defaultLessons));
      return defaultLessons;
    }
    return JSON.parse(data);
  },

  saveLessons: (lessons: Lesson[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(LESSONS_KEY, JSON.stringify(lessons));
  }
};
