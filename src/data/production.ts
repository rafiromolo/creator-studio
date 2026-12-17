import type { ISODate } from '@/lib/date';

export type ProductionStatus = 'todo' | 'in_progress' | 'review' | 'completed';
export type ProductionPriority = 'high' | 'medium' | 'low';

export const productionPlatforms = ['YouTube', 'Instagram', 'TikTok'] as const;
export type ProductionPlatform = (typeof productionPlatforms)[number];

export const productionStatusLabels: Record<ProductionStatus, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  review: 'Review',
  completed: 'Completed',
};

export const productionPriorityLabels: Record<ProductionPriority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

/** Urutan kolom di board. */
export const productionStatuses: ProductionStatus[] = [
  'todo',
  'in_progress',
  'review',
  'completed',
];

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface ProductionTask {
  id: string;
  title: string;
  description: string;
  platform: ProductionPlatform;
  /** Jenis konten, mis. "Long-form" atau "Reel". Opsional. */
  format?: string;
  priority: ProductionPriority;
  status: ProductionStatus;
  dueDate: ISODate;
  checklist: ChecklistItem[];
}

export const fullChecklistSteps = [
  'Prepare concept',
  'Write script',
  'Prepare equipment',
  'Recording',
  'Editing',
  'Final review',
];

/** Versi ringkas tanpa persiapan peralatan, dipakai untuk konten pendek. */
export const leanChecklistSteps = fullChecklistSteps.filter((step) => step !== 'Prepare equipment');

/** Membuat checklist dengan `doneCount` langkah pertama sudah selesai. */
export const buildChecklist = (
  taskId: string,
  steps: string[] = fullChecklistSteps,
  doneCount = 0
): ChecklistItem[] =>
  steps.map((label, index) => ({
    id: `${taskId}-step-${index + 1}`,
    label,
    done: index < doneCount,
  }));

export const getProgress = (task: ProductionTask) => {
  const total = task.checklist.length;
  const done = task.checklist.filter((item) => item.done).length;

  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
};

export const productionTasks: ProductionTask[] = [
  {
    id: 'prod-1',
    title: '2026 Creator Year-End Recap',
    description: 'Outline top 5 lessons learned and studio upgrades.',
    platform: 'YouTube',
    format: 'Long-form',
    priority: 'medium',
    status: 'todo',
    dueDate: '2026-12-23',
    checklist: buildChecklist('prod-1', fullChecklistSteps, 1),
  },
  {
    id: 'prod-2',
    title: '60-Second Hook Workflow',
    description: 'Record teleprompter setup and script structure.',
    platform: 'TikTok',
    format: 'Short',
    priority: 'low',
    status: 'todo',
    dueDate: '2026-12-26',
    checklist: buildChecklist('prod-2', leanChecklistSteps, 0),
  },
  {
    id: 'prod-3',
    title: 'Wireless Lavalier Mic Comparison',
    description: 'Audio normalization and A/B waveform overlay edit.',
    platform: 'YouTube',
    format: 'Review',
    priority: 'high',
    status: 'in_progress',
    dueDate: '2026-12-18',
    checklist: buildChecklist('prod-3', fullChecklistSteps, 4),
  },
  {
    id: 'prod-4',
    title: '3 Audio Tricks for Reels',
    description: 'Adding motion captions and sound design stems.',
    platform: 'Instagram',
    format: 'Reel',
    priority: 'medium',
    status: 'in_progress',
    dueDate: '2026-12-18',
    checklist: buildChecklist('prod-4', leanChecklistSteps, 3),
  },
  {
    id: 'prod-5',
    title: 'Behind the Scenes: Travel Kit',
    description: 'Final color pass and sponsor mention check.',
    platform: 'TikTok',
    format: 'Short',
    priority: 'high',
    status: 'review',
    dueDate: '2026-12-20',
    checklist: buildChecklist('prod-5', fullChecklistSteps, 5),
  },
  {
    id: 'prod-6',
    title: 'Studio Lighting Breakdown',
    description: 'Exported 4K master and uploaded thumbnail variants.',
    platform: 'YouTube',
    format: 'Long-form',
    priority: 'high',
    status: 'completed',
    dueDate: '2026-12-16',
    checklist: buildChecklist('prod-6', fullChecklistSteps, 6),
  },
];
