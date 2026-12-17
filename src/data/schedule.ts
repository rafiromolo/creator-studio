import type { ISODate } from '@/lib/calendar';

export type ScheduleStatus = 'published' | 'scheduled' | 'ready' | 'needs_review';

export const scheduleStatusLabels: Record<ScheduleStatus, string> = {
  published: 'Published',
  scheduled: 'Scheduled',
  ready: 'Ready',
  needs_review: 'Needs Review',
};

export const schedulePlatforms = ['YouTube', 'Instagram', 'TikTok'] as const;
export type SchedulePlatform = (typeof schedulePlatforms)[number];

export interface ScheduledContent {
  id: string;
  title: string;
  platform: SchedulePlatform;
  /** YYYY-MM-DD */
  date: ISODate;
  /** HH:mm, 24 jam, waktu WIB */
  time: string;
  status: ScheduleStatus;
}

export const scheduledContents: ScheduledContent[] = [
  {
    id: '1',
    title: 'Minimalist Desk Setup Tour 2026',
    platform: 'YouTube',
    date: '2026-12-04',
    time: '18:00',
    status: 'published',
  },
  {
    id: '2',
    title: 'Color Grading Workflow in 10 Minutes',
    platform: 'YouTube',
    date: '2026-12-11',
    time: '18:00',
    status: 'published',
  },
  {
    id: '3',
    title: 'Wireless Mic Outdoor Wind Test',
    platform: 'TikTok',
    date: '2026-12-14',
    time: '17:00',
    status: 'scheduled',
  },
  {
    id: '4',
    title: 'Studio Lighting Breakdown',
    platform: 'YouTube',
    date: '2026-12-16',
    time: '18:00',
    status: 'ready',
  },
  {
    id: '5',
    title: '3 Audio Tricks for Reels',
    platform: 'Instagram',
    date: '2026-12-18',
    time: '12:00',
    status: 'scheduled',
  },
  {
    id: '6',
    title: 'Behind the Scenes: Travel Kit',
    platform: 'TikTok',
    date: '2026-12-20',
    time: '19:30',
    status: 'needs_review',
  },
  {
    id: '7',
    title: '2026 Creator Year-End Recap',
    platform: 'YouTube',
    date: '2026-12-23',
    time: '18:00',
    status: 'scheduled',
  },
  {
    id: '8',
    title: '2027 Gear & Studio Plan',
    platform: 'YouTube',
    date: '2026-12-30',
    time: '18:00',
    status: 'scheduled',
  },
];
