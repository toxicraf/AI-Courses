
export interface Topic {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Lesson {
  id: string;
  topicId: string;
  title: string;
  description: string;
  youtubeUrl: string;
}

export type ViewMode = 'client' | 'admin';
