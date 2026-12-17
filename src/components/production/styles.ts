import type { ProductionPriority, ProductionStatus } from '@/data/production';

/** Badge prioritas (kartu board & tabel list). */
export const priorityClasses: Record<ProductionPriority, string> = {
  high: 'bg-destructive text-destructive-foreground',
  medium: 'bg-primary-container text-on-primary-container',
  low: 'bg-surface-container text-muted-foreground',
};

/** Badge status (tabel list). */
export const statusClasses: Record<ProductionStatus, string> = {
  todo: 'bg-surface-container text-muted-foreground',
  in_progress: 'bg-primary-container text-on-primary-container',
  review: 'bg-warning text-warning-foreground',
  completed: 'bg-success text-success-foreground',
};

/** Penghitung jumlah kartu di header kolom board. */
export const columnCountClasses: Record<ProductionStatus, string> = {
  todo: 'bg-card text-muted-foreground border border-border',
  in_progress: 'bg-primary text-primary-foreground',
  review: 'bg-warning text-warning-foreground',
  completed: 'bg-success text-success-foreground',
};

/** Warna isi progress bar. */
export const progressBarClasses: Record<ProductionStatus, string> = {
  todo: 'bg-primary',
  in_progress: 'bg-primary',
  review: 'bg-warning',
  completed: 'bg-success',
};
