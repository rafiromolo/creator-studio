<script setup lang="ts">
import { ref } from 'vue';
import { contentIdeas, type ContentIdea } from '@/data/ideas';
import { Plus } from '@lucide/vue';

import IdeaFormDialog from './IdeaFormDialog.vue';

// Dialog state
const ideas = ref<ContentIdea[]>([...contentIdeas]);
const isFormOpen = ref(false);

const openFormDialog = () => {
  isFormOpen.value = true;
};

const closeFormDialog = () => {
  isFormOpen.value = false;
};

const handleCreateIdea = (idea: Omit<ContentIdea, 'id' | 'updatedAt'>) => {
  const newIdea: ContentIdea = {
    ...idea,
    id: crypto.randomUUID(),
    updatedAt: new Date().toISOString(),
  };

  ideas.value.unshift(newIdea);

  closeFormDialog();
};
</script>

<template class="py-4">
  <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div class="flex flex-col gap-1">
      <h2 class="text-xl font-bold text-slate-900">Content Ideas</h2>
      <p class="text-sm text-slate-500">Manage and develop your creative ideas</p>
    </div>

    <div>
      <button
        type="button"
        @click="openFormDialog"
        class="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        <Plus class="h-5 w-5" />
        <span class="font-semibold">New idea</span>
      </button>
    </div>

    <IdeaFormDialog :open="isFormOpen" @close="closeFormDialog" @submit="handleCreateIdea" />
  </div>
</template>
