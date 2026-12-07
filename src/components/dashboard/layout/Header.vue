<script setup lang="ts">
import { PanelLeftClose, PanelLeftOpen, ChevronDown, Bell, Menu } from '@lucide/vue';

const props = defineProps<{
  pageTitle: string;
  isCollapsed: boolean;
  isMobile: boolean;
}>();

const emit = defineEmits<{
  toggleSidebar: [];
}>();
</script>

<template>
  <header
    class="sticky top-3 z-30 mx-3 flex h-16 shrink-0 items-center justify-between rounded-2xl border border-slate-200 bg-white px-2 shadow-sm backdrop-blur-md transition-all duration-300 md:mx-6 md:px-6"
  >
    <div class="flex min-w-0 items-center gap-3">
      <button
        type="button"
        :aria-label="
          isMobile ? 'Open sidebar' : isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
        "
        @click="emit('toggleSidebar')"
        class="shrink-0 rounded-lg p-2 text-slate-600 transition-colors hover:cursor-pointer hover:bg-slate-100"
      >
        <Menu v-if="isMobile" :size="20" />

        <PanelLeftOpen v-if="isCollapsed" :size="20" />

        <PanelLeftClose v-else :size="20" />
      </button>
      <h2 class="truncate text-lg font-semibold">{{ props.pageTitle }}</h2>
    </div>

    <div class="flex shrink-0 items-center gap-2 md:gap-4">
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

        <ChevronDown :size="16" class="hidden text-slate-400 sm:block" />
      </button>
    </div>
  </header>
</template>
