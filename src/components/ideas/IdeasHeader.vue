<script lang="ts" setup>
import { ref, computed } from 'vue';
import { Plus } from '@lucide/vue';
import IdeaFromDialog from '@/components/ideas/IdeaFormDialog.vue';
import { contentIdeas } from '@/data/ideas';

const isDialogOpen = ref(false);

const categories = computed(() => {
  const categoryMap = new Map();

  contentIdeas.forEach((idea) => {
    categoryMap.set(idea.category.id, {
      id: idea.category.id,
      name: idea.category.name,
    });
  });

  return Array.from(categoryMap.values());
});

const openIdeaFormDialog = () => {
  isDialogOpen.value = true;
};

const closeIdeaFormDialog = () => {
  isDialogOpen.value = false;
};

const handleCreateIdea = (payload: {
  title: string;
  description: string;
  categoryId: string;
  priority: 'low' | 'medium' | 'high';
}) => {
  closeIdeaFormDialog();
};
</script>

<template>
  <section class="mb-6">
    <div class="flex items-center justify-between">
      <div class="flex flex-col gap-1">
        <h2 class="text-2xl font-bold text-slate-900">Content Ideas</h2>
        <p class="text-sm text-slate-500">Manage and develop your creative ideas.</p>
      </div>

      <button
        type="button"
        class="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
        @click="openIdeaFormDialog"
      >
        <Plus class="w-4" />
        <span class="text-sm font-semibold">New Idea</span>
      </button>
    </div>

    <IdeaFromDialog
      :is-open="isDialogOpen"
      :categories="categories"
      @close="closeIdeaFormDialog"
      @submit="handleCreateIdea"
    />
  </section>
</template>
