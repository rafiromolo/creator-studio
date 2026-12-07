<script lang="ts" setup>
import { computed, ref } from 'vue';
import { contentIdeas } from '@/data/ideas';

type TabValue = (typeof tabs)[number]['value'];
const activeTab = ref<TabValue>('all');

const tabs = [
  { label: 'All Ideas', value: 'all' },
  { label: 'Inbox', value: 'inbox' },
  { label: 'In Development', value: 'in_development' },
  { label: 'Ready to Produce', value: 'ready' },
] as const;

const filteredIdeas = computed(() => {
  if (activeTab.value === 'all') {
    return contentIdeas.filter((idea) => idea.status !== 'archived');
  }

  return contentIdeas.filter((idea) => idea.status === activeTab.value);
});

const tabCounts = computed(() => ({
  all: contentIdeas.filter((idea) => idea.status !== 'archived').length,

  inbox: contentIdeas.filter((idea) => idea.status === 'inbox').length,

  in_development: contentIdeas.filter((idea) => idea.status === 'in_development').length,

  ready: contentIdeas.filter((idea) => idea.status === 'ready').length,
}));

const getStatusLabel = (status: string) => {
  return tabs.find((tab) => tab.value === status)?.label ?? status;
};
</script>

<template>
  <div class="mb-4 flex gap-6 border-b">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      @click="activeTab = tab.value"
      class="cursor-pointer border-b-2 px-1 pb-3 text-sm font-medium transition-colors"
      :class="
        activeTab === tab.value
          ? 'border-blue-600 text-blue-600'
          : 'border-transparent text-slate-500 hover:text-slate-800'
      "
    >
      {{ tab.label }}
      <span>({{ tabCounts[tab.value] }})</span>
    </button>
  </div>

  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <article
      v-for="idea in filteredIdeas"
      :key="idea.id"
      class="rounded-2xl border border-slate-200 bg-blue-200/10 px-3 pt-2 pb-3 shadow-md backdrop-blur-xl"
    >
      <span class="text-xs font-medium text-blue-600">{{ getStatusLabel(idea.status) }}</span>

      <h3 class="mt-2 font-semibold text-slate-900">{{ idea.title }}</h3>

      <p class="mt-1 text-sm text-slate-500">{{ idea.description }}</p>

      <span
        class="mt-3 inline-block rounded-full border border-slate-700/10 bg-blue-100/40 px-3 py-1 text-xs font-semibold backdrop-blur-2xl"
        >{{ idea.category.name }}</span
      >
    </article>
  </div>
</template>
