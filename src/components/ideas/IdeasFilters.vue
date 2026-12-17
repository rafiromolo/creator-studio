<script lang="ts" setup>
import type { Component } from 'vue';
import { Dumbbell, Layers, Search, SprayCan, Sun, Tag } from '@lucide/vue';
import { ideaPlatforms, ideaStatusLabels, type IdeaPlatform, type IdeaStatus } from '@/data/ideas';

defineProps<{
  categories: { id: string; name: string }[];
}>();

type StatusFilter = Exclude<IdeaStatus, 'archived'> | 'all';

const query = defineModel<string>('query', { required: true });
const category = defineModel<string>('category', { required: true });
const platform = defineModel<IdeaPlatform | 'all'>('platform', { required: true });
const status = defineModel<StatusFilter>('status', { required: true });

const statusOptions = ['inbox', 'in_development', 'ready', 'in_production'] as const;

// Ikon per kategori; kategori baru otomatis memakai ikon Tag.
const categoryIcons: Record<string, Component> = {
  Fragrance: SprayCan,
  Fitness: Dumbbell,
  Lifestyle: Sun,
};

const pillBase =
  'text-label-md transition-state focus-visible:ring-ring inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 focus-visible:ring-2 focus-visible:outline-none';
const pillActive = 'bg-primary text-primary-foreground';
const pillIdle =
  'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground border';

const fieldBase =
  'border-border bg-card text-foreground focus:border-primary focus:ring-primary-container rounded-md border focus:ring-2 focus:outline-none';
</script>

<template>
  <section aria-label="Category navigation" class="flex flex-wrap items-center gap-2">
    <button
      type="button"
      :aria-pressed="category === 'all'"
      :class="[pillBase, category === 'all' ? pillActive : pillIdle]"
      @click="category = 'all'"
    >
      <Layers class="size-3.5" aria-hidden="true" />
      <span>All Categories</span>
    </button>

    <button
      v-for="item in categories"
      :key="item.id"
      type="button"
      :aria-pressed="category === item.id"
      :class="[pillBase, category === item.id ? pillActive : pillIdle]"
      @click="category = item.id"
    >
      <component :is="categoryIcons[item.name] ?? Tag" class="size-3.5" aria-hidden="true" />
      <span>{{ item.name }}</span>
    </button>
  </section>

  <section
    aria-label="Search and filter ideas"
    class="border-border bg-card flex flex-col items-stretch justify-between gap-4 rounded-lg border p-4 md:flex-row md:items-center"
  >
    <label class="relative flex max-w-md flex-1 items-center">
      <span
        aria-hidden="true"
        class="text-outline pointer-events-none absolute left-3 flex items-center"
      >
        <Search class="size-4" />
      </span>
      <input
        v-model="query"
        type="search"
        aria-label="Search ideas"
        placeholder="Search ideas by title or keyword..."
        :class="[
          fieldBase,
          'text-body-md placeholder:text-outline transition-state w-full py-2 pr-3 pl-10',
        ]"
      />
    </label>

    <div class="flex flex-wrap items-center gap-3">
      <div class="flex items-center gap-2">
        <label for="platform-filter" class="text-label-md text-muted-foreground">Platform</label>
        <select
          id="platform-filter"
          v-model="platform"
          :class="[fieldBase, 'text-label-md px-3 py-2']"
        >
          <option value="all">All Platforms</option>
          <option v-for="item in ideaPlatforms" :key="item" :value="item">{{ item }}</option>
        </select>
      </div>

      <div class="flex items-center gap-2">
        <label for="status-filter" class="text-label-md text-muted-foreground">Status</label>
        <select id="status-filter" v-model="status" :class="[fieldBase, 'text-label-md px-3 py-2']">
          <option value="all">All Statuses</option>
          <option v-for="item in statusOptions" :key="item" :value="item">
            {{ ideaStatusLabels[item] }}
          </option>
        </select>
      </div>
    </div>
  </section>
</template>
