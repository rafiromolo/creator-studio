<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { Line } from 'vue-chartjs';
import { tokenToRgb } from '@/lib/chart-colors';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

type MetricKey = 'followers' | 'engagement';

const selectedMetric = ref<MetricKey>('followers');

const metrics = {
  followers: {
    label: 'Followers',
    data: [121000, 122200, 123100, 124000, 125500, 126800, 128450],
    token: 'primary',
  },
  engagement: {
    label: 'Engagement',
    data: [4.2, 4.5, 4.3, 5.1, 5.4, 5.8, 6.2],
    token: 'primary',
  },
};

const days = ['Dec 1', 'Dec 5', 'Dec 9', 'Dec 13', 'Dec 17', 'Dec 21', 'Dec 28'];

const activeMetric = computed(() => metrics[selectedMetric.value]);

// Chart.js menggambar di canvas, jadi warna dibaca dari design token saat runtime.
// Nilainya baru tersedia di browser, bukan saat SSR.
const ready = ref(false);
const palette = ref({
  card: '',
  foreground: '',
  background: '',
  tick: '',
  grid: '',
  series: {} as Record<MetricKey, { line: string; fill: string }>,
});

onMounted(() => {
  const series = {} as Record<MetricKey, { line: string; fill: string }>;
  (Object.keys(metrics) as MetricKey[]).forEach((key) => {
    series[key] = {
      line: tokenToRgb(metrics[key].token),
      fill: tokenToRgb(metrics[key].token, 0.1),
    };
  });

  palette.value = {
    card: tokenToRgb('card'),
    foreground: tokenToRgb('foreground'),
    background: tokenToRgb('background'),
    tick: tokenToRgb('outline'),
    grid: tokenToRgb('border'),
    series,
  };
  ready.value = true;
});

const chartData = computed(() => {
  const color = palette.value.series[selectedMetric.value];

  return {
    labels: days,
    datasets: [
      {
        label: activeMetric.value.label,
        data: activeMetric.value.data,
        borderColor: color.line,
        backgroundColor: color.fill,
        fill: true,
        tension: 0.35,
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: palette.value.card,
        pointBorderColor: color.line,
        pointBorderWidth: 2,
      },
    ],
  };
});

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: palette.value.foreground,
      titleColor: palette.value.background,
      bodyColor: palette.value.background,
      padding: 12,
      displayColors: false,
    },
  },
  interaction: {
    intersect: false,
    mode: 'index' as const,
  },
  scales: {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: { color: palette.value.tick, font: { size: 11 } },
    },
    y: {
      beginAtZero: false,
      border: { display: false },
      grid: { color: palette.value.grid },
      ticks: { color: palette.value.tick, font: { size: 11 } },
    },
  },
}));
</script>

<template>
  <section class="border-border bg-card rounded-xl border p-5 shadow-sm">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-foreground text-lg font-semibold">Account Insight</h2>
        <p class="text-muted-foreground mt-1 text-sm">Weekly growth across your social accounts</p>
      </div>

      <div class="border-border bg-muted/50 inline-flex w-fit items-center rounded-lg border p-1">
        <button
          v-for="metric in ['followers', 'engagement'] as MetricKey[]"
          :key="metric"
          type="button"
          :aria-pressed="selectedMetric === metric"
          @click="selectedMetric = metric"
          class="rounded-md px-3 py-1.5 text-xs font-medium capitalize transition"
          :class="
            selectedMetric === metric
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          "
        >
          {{ metric }}
        </button>
      </div>
    </header>

    <div class="mt-5 h-64 w-full">
      <Line v-if="ready" :data="chartData" :options="chartOptions" />
    </div>
  </section>
</template>
