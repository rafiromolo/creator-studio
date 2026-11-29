<script setup lang="ts">
import { PanelLeftClose, PanelLeftOpen, ChevronDown, Bell } from '@lucide/vue';

const props = defineProps<{
  pageTitle: string;
  isCollapsed: boolean;
}>();

const emit = defineEmits<{
  toggleSidebar: [];
}>();
</script>

<template>
  <header class="flex h-16 items-center justify-between border-b border-slate-200 px-6">
    <div class="flex items-center gap-3">
      <button
        type="button"
        aria-label="Toggle sidebar"
        @click="emit('toggleSidebar')"
        class="rounded-lg p-2 text-slate-600 transition-colors hover:cursor-pointer hover:bg-slate-100"
      >
        <PanelLeftOpen v-if="isCollapsed" :size="20" />
        <PanelLeftClose v-else :size="20" />
      </button>
      <h2 class="text-lg font-semibold">{{ props.pageTitle }}</h2>
    </div>

    <div class="flex items-center gap-4">
      <button
        type="button"
        aria-label="Notifications"
        class="rounded-lg p-2 text-slate-600 transition-colors hover:cursor-pointer hover:bg-slate-100"
      >
        <Bell :size="20" />
      </button>

      <button
        type="button"
        aria-label="User profile menu"
        class="flex items-center gap-2 rounded-lg p-1 transition-colors hover:cursor-pointer hover:bg-slate-100"
      >
        <div class="flex size-8 items-center justify-center rounded-full bg-blue-200 text-blue-700">
          <span class="text-lg font-bold">U</span>
        </div>

        <div class="flex flex-col">
          <span class="font-semibold">User</span>
          <span class="text-xs font-normal text-slate-500">Creator</span>
        </div>

        <ChevronDown size="20" />
      </button>
    </div>
  </header>
</template>
