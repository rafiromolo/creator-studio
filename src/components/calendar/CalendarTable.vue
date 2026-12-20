<script setup lang="ts">
import { ChevronLeft, ChevronRight, Plus } from '@lucide/vue';
</script>

<template>
  <section>
    <div class="flex items-start justify-between gap-1">
      <div>
        <p class="text-lg font-semibold">December 2026</p>
        <p class="text-xs text-slate-500">Dec 1, 2026 - Dec 31, 2026</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          class="flex cursor-pointer items-center gap-2 rounded-md border border-blue-600 px-3 py-1 text-blue-600 hover:bg-blue-700 hover:text-white"
        >
          <span class="text-sm font-semibold">Month view</span>
        </button>
        <button
          class="flex cursor-pointer items-center gap-1 rounded-md bg-blue-600 py-1 ps-1 pe-3 text-white hover:bg-blue-700"
        >
          <Plus class="h-4" />
          <span class="text-sm font-semibold">Add Post</span>
        </button>
      </div>
    </div>
  </section>
</template>
