<script setup lang="ts">
import { ref } from 'vue';
import { contentIdeas, type ContentIdea } from '@/data/ideas';

import IdeasHeader from './IdeasHeader.vue';
import IdeasCard from './IdeasCard.vue';
import IdeaFormDialog from './IdeaFormDialog.vue';

const ideas = ref<ContentIdea[]>([...contentIdeas]);
const isFormOpen = ref(false);

const openCreateDialog = () => {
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

<template>
  <div class="min-w-0">
    <IdeasHeader @new-idea="openCreateDialog" />

    <IdeasCard :ideas="ideas" />

    <IdeaFormDialog :open="isFormOpen" @close="closeFormDialog" @submit="handleCreateIdea" />
  </div>
</template>
