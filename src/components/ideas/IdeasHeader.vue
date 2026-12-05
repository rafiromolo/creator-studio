<script setup lang="ts">
import { Plus } from '@lucide/vue';

const emit = defineEmits<{
  'new-idea': [];
}>();
</script>

<template>
  <section class="py-4">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-col gap-1">
        <h2 class="text-xl font-bold text-slate-900">Content Ideas</h2>

        <p class="text-sm text-slate-500">Manage and develop your creative ideas</p>
      </div>

      <button
        type="button"
        @click="emit('new-idea')"
        class="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
      >
        <Plus class="h-5 w-5" />
        <span class="font-semibold">New idea</span>
      </button>
    </div>
  </section>
</template>
