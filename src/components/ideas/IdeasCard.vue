<script setup lang="ts">
import { computed, ref } from 'vue';
import { contentIdeas } from '@/data/ideas';

const activeTab = ref('all');

const tabs = [
  { label: 'All Ideas', value: 'all' },
  { label: 'Inbox', value: 'inbox' },
  { label: 'In Development', value: 'in_development' },
  { label: 'Ready to Produce', value: 'ready' },
];

const statusConfig = {
  inbox: {
    label: 'Inbox',
    class: 'bg-slate-100 text-slate-600',
  },
  in_development: {
    label: 'In Development',
    class: 'bg-blue-100 text-blue-700',
  },
  ready: {
    label: 'Ready to Produce',
    class: 'bg-green-100 text-green-700',
  },
  archived: {
    label: 'Archived',
    class: 'bg-gray-100 text-gray-500',
  },
} as const;

const filteredIdeas = computed(() => {
  if (activeTab.value === 'all') {
    return contentIdeas.filter((idea) => idea.status !== 'archived');
  }

  return contentIdeas.filter((idea) => idea.status === activeTab.value);
});

const getStatusLabel = (status: string) => {
  return tabs.find((tab) => tab.value === status)?.label ?? status;
};
</script>

<template>
  <div class="mt-4 flex gap-6 border-b">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      @click="activeTab = tab.value"
      class="border-b-2 px-1 pb-3 text-sm font-medium transition-colors"
      :class="
        activeTab === tab.value
          ? 'border-blue-600 text-blue-600'
          : 'border-transparent text-slate-500 hover:text-slate-800'
      "
    >
      {{ tab.label }}
    </button>
  </div>

  <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <article v-for="idea in filteredIdeas" :key="idea.id" class="rounded-lg bg-white p-4 shadow-sm">
      <span class="text-xs font-medium text-blue-600">
        {{ getStatusLabel(idea.status) }}
      </span>

      <h3 class="mt-2 font-semibold text-slate-900">{{ idea.title }}</h3>

      <p class="mt-1 text-sm text-slate-500">{{ idea.description }}</p>

      <span class="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs">{{
        idea.category.name
      }}</span>
    </article>
  </div>
</template>
