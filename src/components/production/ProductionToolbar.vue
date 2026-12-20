<script lang="ts" setup>
import { Columns3, List, Search } from '@lucide/vue';
import {
  productionPlatforms,
  productionPriorityLabels,
  type ProductionPlatform,
  type ProductionPriority,
} from '@/data/production';

export type ProductionView = 'board' | 'list';

const query = defineModel<string>('query', { required: true });
const platform = defineModel<ProductionPlatform | 'all'>('platform', { required: true });
const priority = defineModel<ProductionPriority | 'all'>('priority', { required: true });
const view = defineModel<ProductionView>('view', { required: true });

const priorities = ['high', 'medium', 'low'] as const;

const views = [
  { value: 'board', label: 'Board', icon: Columns3 },
  { value: 'list', label: 'List', icon: List },
] as const;

const selectClasses =
  'border-border bg-card text-foreground text-label-md focus:border-primary focus:ring-primary-container rounded-md border px-3 py-2 focus:ring-2 focus:outline-none';
</script>

<template>
  <section
    aria-label="Production toolbar"
    class="border-border bg-card flex flex-col items-stretch justify-between gap-4 rounded-lg border p-4 lg:flex-row lg:items-center"
  >
    <div class="flex flex-1 flex-col flex-wrap items-stretch gap-3 sm:flex-row sm:items-center">
      <label class="relative flex max-w-sm min-w-55 flex-1 items-center">
        <span
          aria-hidden="true"
          class="text-outline pointer-events-none absolute left-3 flex items-center"
        >
          <Search class="size-4" />
        </span>
        <input
          v-model="query"
          type="search"
          aria-label="Search production tasks"
          placeholder="Search production tasks..."
          class="border-border bg-card text-foreground text-body-md placeholder:text-outline focus:border-primary focus:ring-primary-container w-full rounded-md border py-2 pr-3 pl-10 focus:ring-2 focus:outline-none"
        />
      </label>

      <select v-model="platform" aria-label="Filter by platform" :class="selectClasses">
        <option value="all">All Platforms</option>
        <option v-for="item in productionPlatforms" :key="item" :value="item">{{ item }}</option>
      </select>

      <select v-model="priority" aria-label="Filter by priority" :class="selectClasses">
        <option value="all">All Priorities</option>
        <option v-for="item in priorities" :key="item" :value="item">
          {{ productionPriorityLabels[item] }}
        </option>
      </select>
    </div>

    <div
      role="tablist"
      aria-label="Production workspace view"
      class="bg-surface-container border-border inline-flex items-center gap-1 self-start rounded-md border p-1 lg:self-auto"
    >
      <button
        v-for="item in views"
        :key="item.value"
        type="button"
        role="tab"
        :aria-selected="view === item.value"
        :aria-controls="`${item.value}-view`"
        :class="[
          'text-label-md transition-state focus-visible:ring-ring inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1 focus-visible:ring-2 focus-visible:outline-none',
          view === item.value
            ? 'bg-card text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground',
        ]"
        @click="view = item.value"
      >
        <component :is="item.icon" class="size-3.5" aria-hidden="true" />
        <span>{{ item.label }}</span>
      </button>
    </div>
  </section>
</template>
