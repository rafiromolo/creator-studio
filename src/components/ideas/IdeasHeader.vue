<script lang="ts" setup>
import { ref, watch } from 'vue';
import { Plus } from '@lucide/vue';
import IdeaFromDialog from '@/components/ideas/IdeaFormDialog.vue';

const isDialogOpen = ref(false);

const openIdeaFormDialog = () => {
  isDialogOpen.value = true;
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
        class="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-2 py-1 text-white hover:bg-blue-700"
        @click="openIdeaFormDialog"
      >
        <Plus class="w-4" />
        <span class="text-sm font-semibold">New Idea</span>
      </button>
    </div>

    <IdeaFromDialog :is-open="isDialogOpen" />
  </section>
</template>
