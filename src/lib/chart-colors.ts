/**
 * Membaca design token (CSS variable) dan mengubahnya ke `rgb()/rgba()`.
 *
 * Chart.js menggambar di <canvas> sehingga tidak bisa memakai class Tailwind,
 * dan tidak semua bagian Chart.js bisa mem-parse `oklch()`. Canvas sendiri
 * mengonversi warna CSS apa pun ke sRGB, jadi kita pakai itu sebagai penerjemah.
 *
 * Hanya dipanggil di browser (mis. di onMounted), bukan saat SSR.
 */

let ctx: CanvasRenderingContext2D | null = null;

const getContext = () => {
  if (!ctx) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    ctx = canvas.getContext('2d', { willReadFrequently: true });
  }
  return ctx;
};

/** Ambil nilai token, mis. `token('chart-1')` atau `token('--primary')`. */
export const token = (name: string): string =>
  getComputedStyle(document.documentElement)
    .getPropertyValue(name.startsWith('--') ? name : `--${name}`)
    .trim();

/** Token → `rgba(r, g, b, a)`. `alpha` (0–1) menimpa alpha bawaan token. */
export const tokenToRgb = (name: string, alpha?: number): string => {
  const c = getContext();
  const raw = token(name);
  if (!c || !raw) return raw;

  c.clearRect(0, 0, 1, 1);
  c.fillStyle = '#000';
  c.fillStyle = raw;
  c.fillRect(0, 0, 1, 1);

  const [r, g, b, a] = c.getImageData(0, 0, 1, 1).data;
  return `rgba(${r}, ${g}, ${b}, ${alpha ?? +(a / 255).toFixed(3)})`;
};
