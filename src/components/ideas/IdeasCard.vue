<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ContentIdea, IdeaStatus } from '@/data/ideas';

const props = defineProps<{
  ideas: ContentIdea[];
}>();

const activeTab = ref('all');

const tabs = [
  { label: 'All Ideas', value: 'all' },
  { label: 'Inbox', value: 'inbox' },
  { label: 'In Development', value: 'in_development' },
  { label: 'Ready to Produce', value: 'ready' },
];

const statusConfig: Record<IdeaStatus, { label: string; class: string }> = {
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
};

const filteredIdeas = computed(() => {
  if (activeTab.value === 'all') {
    return props.ideas.filter((idea) => idea.status !== 'archived');
  }

  return props.ideas.filter((idea) => idea.status === activeTab.value);
});
</script>

<template>
  <!-- Status Tabs -->
  <div class="mt-4 flex gap-6 overflow-x-auto border-b">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      type="button"
      @click="activeTab = tab.value"
      class="shrink-0 border-b-2 px-1 pb-3 text-sm font-medium transition-colors"
      :class="
        activeTab === tab.value
          ? 'border-blue-600 text-blue-600'
          : 'border-transparent text-slate-500 hover:text-slate-800'
      "
    >
      {{ tab.label }}
    </button>
  </div>

  <!-- Ideas Grid -->
  <div
    v-if="filteredIdeas.length"
    class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
  >
    <article
      v-for="idea in filteredIdeas"
      :key="idea.id"
      class="rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <span
        class="inline-flex rounded-full px-3 py-1 text-xs font-medium"
        :class="statusConfig[idea.status].class"
      >
        {{ statusConfig[idea.status].label }}
      </span>

      <h3 class="mt-2 font-semibold text-slate-900">
        {{ idea.title }}
      </h3>

      <p class="mt-1 text-sm text-slate-500">
        {{ idea.description }}
      </p>

      <span class="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
        {{ idea.category.name }}
      </span>
    </article>
  </div>

  <!-- Empty State -->
  <div v-else class="mt-4 rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center">
    <h3 class="font-semibold text-slate-900">No ideas found</h3>

    <p class="mt-1 text-sm text-slate-500">There are no ideas in this status yet.</p>
  </div>
</template>
