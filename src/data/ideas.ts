export type IdeaStatus = 'inbox' | 'in_development' | 'ready' | 'in_production' | 'archived';

export const ideaStatusLabels: Record<IdeaStatus, string> = {
  inbox: 'Inbox',
  in_development: 'In Development',
  ready: 'Ready to Produce',
  in_production: 'In Production',
  archived: 'Archived',
};

export const ideaPlatforms = ['YouTube', 'Instagram', 'TikTok'] as const;
export type IdeaPlatform = (typeof ideaPlatforms)[number];

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  status: IdeaStatus;
  platform: IdeaPlatform;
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
    platform: 'Instagram',
    category: {
      id: '1',
      name: 'Fragrance',
      color: 'bg-chart-3',
    },
    priority: 'medium',
    updatedAt: '2023-06-15T10:30:00Z',
  },
  {
    id: '2',
    title: 'Perjalanan Kembali Lari 5K',
    description: 'Dokumentasi proses kembali berlari.',
    status: 'ready',
    platform: 'YouTube',
    category: {
      id: '2',
      name: 'Fitness',
      color: 'bg-chart-4',
    },
    priority: 'high',
    updatedAt: '2023-06-16T14:45:00Z',
  },
  {
    id: '3',
    title: 'Rutinitas Pagi yang Produktif',
    description: 'Membangun kebiasaan pagi.',
    status: 'inbox',
    platform: 'TikTok',
    category: {
      id: '3',
      name: 'Lifestyle',
      color: 'bg-chart-2',
    },
    priority: 'low',
    updatedAt: '2023-06-17T09:15:00Z',
  },
];
