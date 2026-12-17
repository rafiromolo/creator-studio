/**
 * Utilitas tanggal untuk halaman Calendar.
 *
 * Semua tanggal direpresentasikan sebagai string ISO `YYYY-MM-DD` dan dihitung
 * lewat `Date.UTC`, sehingga hasilnya tidak bergantung pada zona waktu
 * server/browser (tidak ada geser hari saat DST atau lintas zona).
 */

export type ISODate = string;

export interface MonthCell {
  iso: ISODate;
  day: number;
  inMonth: boolean;
}

const pad = (n: number) => String(n).padStart(2, '0');

export const toISO = (year: number, monthIndex: number, day: number): ISODate => {
  const d = new Date(Date.UTC(year, monthIndex, day));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
};

export const parseISO = (iso: ISODate) => {
  const [year, month, day] = iso.split('-').map(Number);
  return { year, monthIndex: month - 1, day };
};

const toDate = (iso: ISODate) => {
  const { year, monthIndex, day } = parseISO(iso);
  return new Date(Date.UTC(year, monthIndex, day));
};

export const addDays = (iso: ISODate, amount: number): ISODate => {
  const { year, monthIndex, day } = parseISO(iso);
  return toISO(year, monthIndex, day + amount);
};

/** Pindah bulan, hari dipertahankan (dipotong ke hari terakhir bulan tujuan). */
export const addMonths = (iso: ISODate, amount: number): ISODate => {
  const { year, monthIndex, day } = parseISO(iso);
  const lastDay = new Date(Date.UTC(year, monthIndex + amount + 1, 0)).getUTCDate();
  return toISO(year, monthIndex + amount, Math.min(day, lastDay));
};

/** Hari dalam seminggu, 0 = Minggu. */
export const weekdayOf = (iso: ISODate) => toDate(iso).getUTCDay();

export const startOfWeek = (iso: ISODate): ISODate => addDays(iso, -weekdayOf(iso));

export const weekDays = (iso: ISODate): ISODate[] => {
  const start = startOfWeek(iso);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
};

/** Grid bulanan penuh (kelipatan 7 hari, awal pekan Minggu). */
export const buildMonthGrid = (iso: ISODate): MonthCell[] => {
  const { year, monthIndex } = parseISO(iso);
  const first = toISO(year, monthIndex, 1);
  const lastDate = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const last = toISO(year, monthIndex, lastDate);

  const gridStart = startOfWeek(first);
  const gridEnd = addDays(startOfWeek(last), 6);
  const total = (toDate(gridEnd).getTime() - toDate(gridStart).getTime()) / 86_400_000 + 1;

  return Array.from({ length: total }, (_, i) => {
    const cellIso = addDays(gridStart, i);
    const { monthIndex: m, day } = parseISO(cellIso);
    return { iso: cellIso, day, inMonth: m === monthIndex };
  });
};

/** Tanggal lokal hari ini. Hanya panggil di browser. */
export const todayISO = (): ISODate => {
  const now = new Date();
  return toISO(now.getFullYear(), now.getMonth(), now.getDate());
};

const format = (iso: ISODate, options: Intl.DateTimeFormatOptions) =>
  toDate(iso).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

/** "December 2026" */
export const formatMonthYear = (iso: ISODate) => format(iso, { month: 'long', year: 'numeric' });

/** "Monday, Dec 14, 2026" */
export const formatLongDate = (iso: ISODate) =>
  format(iso, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });

/** "Mon, Dec 14" */
export const formatWeekday = (iso: ISODate) =>
  format(iso, { weekday: 'short', month: 'short', day: 'numeric' });

/** "Dec 14, 2026" */
export const formatShortDate = (iso: ISODate) =>
  format(iso, { month: 'short', day: 'numeric', year: 'numeric' });

/** "Dec 13 – 19, 2026" atau "Dec 27, 2026 – Jan 2, 2027" bila lintas bulan/tahun. */
export const formatWeekRange = (iso: ISODate) => {
  const days = weekDays(iso);
  const start = parseISO(days[0]);
  const end = parseISO(days[6]);

  if (start.year !== end.year) {
    return `${formatShortDate(days[0])} – ${formatShortDate(days[6])}`;
  }
  if (start.monthIndex !== end.monthIndex) {
    return `${format(days[0], { month: 'short', day: 'numeric' })} – ${format(days[6], { month: 'short', day: 'numeric' })}, ${end.year}`;
  }
  return `${format(days[0], { month: 'short', day: 'numeric' })} – ${end.day}, ${end.year}`;
};
