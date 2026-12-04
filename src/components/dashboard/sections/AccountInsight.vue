<script setup lang="ts">
import { ref, computed } from 'vue';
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

type MetricKey = 'views' | 'likes' | 'comments' | 'followers';

const selectedMetric = ref<MetricKey>('views');

const metrics: Record<
  MetricKey,
  {
    label: string;
    value: string;
    change: string;
    color: string;
    fill: string;
    data: number[];
  }
> = {
  views: {
    label: 'Total Views',
    value: '128.4K',
    change: '+18.5%',
    color: '#3b82f6',
    fill: 'rgba(59, 130, 246, 0.10)',
    data: [12000, 18500, 15000, 22000, 19000, 27000, 32000],
  },
  likes: {
    label: 'Total Likes',
    value: '7,612',
    change: '+12.8%',
    color: '#ef4444',
    fill: 'rgba(239, 68, 68, 0.10)',
    data: [850, 1100, 950, 1250, 1150, 1400, 1650],
  },
  comments: {
    label: 'Total Comments',
    value: '842',
    change: '+8.2%',
    color: '#22c55e',
    fill: 'rgba(34, 197, 94, 0.10)',
    data: [90, 110, 100, 125, 115, 140, 162],
  },
  followers: {
    label: 'Followers Growth',
    value: '+1,240',
    change: '+20.1%',
    color: '#a855f7',
    fill: 'rgba(168, 85, 247, 0.10)',
    data: [120, 150, 130, 180, 190, 210, 260],
  },
};

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const activeMetric = computed(() => metrics[selectedMetric.value]);

const chartData = computed(() => ({
  labels: days,
  datasets: [
    {
      data: activeMetric.value.data,
      borderColor: activeMetric.value.color,
      backgroundColor: activeMetric.value.fill,
      fill: true,
      tension: 0.4,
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
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#0f172a',
      padding: 12,
      displayColors: false,
      titleFont: {
        size: 12,
      },
      bodyFont: {
        size: 13,
        weight: 'bold' as const,
      },
    },
  },
  interaction: {
    intersect: false,
    mode: 'index' as const,
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        color: '#94a3b8',
        font: {
          size: 11,
        },
      },
    },
    y: {
      beginAtZero: true,
      border: {
        display: false,
      },
      grid: {
        color: '#f1f5f9',
      },
      ticks: {
        color: '#94a3b8',
        font: {
          size: 11,
        },
      },
    },
  },
};
</script>

<template>
  <section class="flex flex-1 flex-col py-4">
    <div class="flex-1 rounded-lg bg-white p-4 shadow-md">
      <!-- Header -->
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h5 class="text-lg font-bold text-slate-800">Account Insight</h5>
          <p class="mt-1 text-sm text-slate-500">Monitor your account performance</p>
        </div>

        <span class="rounded-md bg-slate-100 px-3 py-2 text-xs font-medium text-slate-500">
          Last 7 days
        </span>
      </div>

      <div class="mt-6 flex flex-wrap gap-2">
        <button
          v-for="(metric, key) in metrics"
          :key="key"
          @click="selectedMetric = key"
          class="rounded-md px-3 py-2 text-xs font-semibold transition-colors"
          :class="
            selectedMetric === key
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
          "
        >
          {{ metric.label }}
        </button>
      </div>

      <div class="mt-6">
        <p class="text-sm text-slate-500">
          {{ activeMetric.label }}
        </p>

        <div class="mt-1 flex items-center gap-3">
          <h3 class="text-3xl font-bold text-slate-800">
            {{ activeMetric.value }}
          </h3>

          <span class="rounded-md bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
            {{ activeMetric.change }}
          </span>
        </div>

        <p class="mt-1 text-xs text-slate-400">Compared to previous 7 days</p>
      </div>

      <div class="relative mt-6 h-64">
        <Line :data="chartData" :options="chartOptions" />
      </div>
    </div>
  </section>
</template>
