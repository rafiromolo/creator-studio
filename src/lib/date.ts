/**
 * Utilitas tanggal ringan untuk string ISO `YYYY-MM-DD`.
 * Pemformatan memakai zona UTC agar hasilnya sama di server dan browser.
 */

export type ISODate = string;

const toUTCDate = (iso: ISODate) => {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
};

/** "Dec 23" */
export const formatMonthDay = (iso: ISODate) =>
  toUTCDate(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

/** "Dec 23, 2026" */
export const formatFullDate = (iso: ISODate) =>
  toUTCDate(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** Tanggal lokal hari ini. Hanya panggil di browser (mis. saat dialog dibuka). */
export const todayISO = (): ISODate => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};
