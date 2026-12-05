export type IdeaStatus = 'inbox' | 'in_development' | 'ready' | 'archived';

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  status: IdeaStatus;
  category: {
    id: string;
    name: string;
    color: string;
  };
  // tags: string[];
  priority: 'low' | 'medium' | 'high';
  updatedAt: string;
  coverUrl?: string;
}

export const contentIdeas: ContentIdea[] = [
  {
    id: '1',
    title: '5 Parfum untuk Pemula',
    description: 'Rekomendasi parfum untuk pemula.',
    status: 'in_development',
    category: {
      id: '1',
      name: 'Fragrance',
      color: 'bg-pink-500',
    },
    priority: 'medium',
    updatedAt: '2023-06-15T10:30:00Z',
  },
  {
    id: '2',
    title: 'Perjalanan Kembali Lari 5K',
    description: 'Dokumentasi proses kembali berlari.',
    status: 'ready',
    category: {
      id: '2',
      name: 'Fitness',
      color: 'bg-green-500',
    },
    priority: 'high',
    updatedAt: '2023-06-16T14:45:00Z',
  },
  {
    id: '3',
    title: 'Rutinitas Pagi yang Produktif',
    description: 'Membangun kebiasaan pagi.',
    status: 'inbox',
    category: {
      id: '3',
      name: 'Lifestyle',
      color: 'bg-blue-500',
    },
    priority: 'low',
    updatedAt: '2023-06-17T09:15:00Z',
  },
];
