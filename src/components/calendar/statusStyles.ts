import type { ScheduleStatus } from '@/data/schedule';

/** Chip judul di sel kalender bulanan (solid, sesuai desain). */
export const chipClasses: Record<ScheduleStatus, string> = {
  published: 'bg-success text-success-foreground',
  ready: 'bg-success text-success-foreground',
  scheduled: 'bg-primary-container text-on-primary-container',
  needs_review: 'bg-warning text-warning-foreground',
};

/** Badge status di panel tanggal terpilih. */
export const badgeClasses: Record<ScheduleStatus, string> = {
  published: 'bg-success text-success-foreground',
  ready: 'bg-success/15 text-success',
  scheduled: 'bg-primary-container text-on-primary-container',
  needs_review: 'bg-warning/15 text-warning',
};

/** Warna jam di kartu tampilan mingguan. */
export const timeClasses: Record<ScheduleStatus, string> = {
  published: 'text-success',
  ready: 'text-success',
  scheduled: 'text-primary',
  needs_review: 'text-warning',
};
