<script setup lang="ts">
import { computed, ref } from 'vue';
import { Line } from 'vue-chartjs';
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
    color: '#6d28d9',
    fill: 'rgba(109, 40, 217, 0.10)',
  },
  engagement: {
    label: 'Engagement',
    data: [4.2, 4.5, 4.3, 5.1, 5.4, 5.8, 6.2],
    color: '#6d28d9',
    fill: 'rgba(109, 40, 217, 0.10)',
  },
};

const days = ['Dec 1', 'Dec 5', 'Dec 9', 'Dec 13', 'Dec 17', 'Dec 21', 'Dec 28'];

const activeMetric = computed(() => metrics[selectedMetric.value]);

const chartData = computed(() => ({
  labels: days,
  datasets: [
    {
      label: activeMetric.value.label,
      data: activeMetric.value.data,
      borderColor: activeMetric.value.color,
      backgroundColor: activeMetric.value.fill,
      fill: true,
      tension: 0.35,
      borderWidth: 2.5,
      pointRadius: 3,
      pointHoverRadius: 6,
      pointBackgroundColor: '#ffffff',
      pointBorderColor: activeMetric.value.color,
      pointBorderWidth: 2,
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#0f172a',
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
      ticks: { color: '#64748b', font: { size: 11 } },
    },
    y: {
      beginAtZero: false,
      border: { display: false },
      grid: { color: '#e2e8f0' },
      ticks: { color: '#64748b', font: { size: 11 } },
    },
  },
};
</script>

<template>
  <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg font-semibold text-slate-900">Account Insight</h2>
        <p class="mt-1 text-sm text-slate-500">Weekly growth across your social accounts</p>
      </div>

      <div
        class="inline-flex w-fit items-center rounded-lg border border-slate-200 bg-slate-50 p-1"
      >
        <button
          v-for="metric in ['followers', 'engagement'] as MetricKey[]"
          :key="metric"
          type="button"
          :aria-pressed="selectedMetric === metric"
          @click="selectedMetric = metric"
          class="rounded-md px-3 py-1.5 text-xs font-medium capitalize transition"
          :class="
            selectedMetric === metric
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          "
        >
          {{ metric }}
        </button>
      </div>
    </header>

    <div class="mt-5 h-64 w-full">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </section>
</template>
