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
    class="border-border bg-card sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b px-4 md:px-8"
  >
    <div class="flex min-w-0 items-center gap-3">
      <button
        type="button"
        :aria-label="
          isMobile ? 'Open sidebar' : isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
        "
        @click="emit('toggleSidebar')"
        class="text-muted-foreground hover:bg-muted shrink-0 rounded-lg p-2 transition-colors hover:cursor-pointer"
      >
        <Menu v-if="isMobile" :size="20" />
        <PanelLeftOpen v-else-if="isCollapsed" :size="20" />
        <PanelLeftClose v-else :size="20" />
      </button>
      <h2 class="truncate text-lg font-semibold">{{ props.pageTitle }}</h2>
    </div>

    <div class="flex shrink-0 items-center gap-2 md:gap-4">
      <button
        type="button"
        aria-label="Notifications"
        class="text-muted-foreground hover:bg-muted rounded-lg p-2 transition-colors hover:cursor-pointer"
      >
        <Bell :size="20" />
      </button>

      <button
        type="button"
        aria-label="User profile menu"
        class="hover:bg-muted flex items-center gap-2 rounded-lg p-1 transition-colors hover:cursor-pointer"
      >
        <div
          class="bg-primary-container text-on-primary-container flex size-8 items-center justify-center rounded-full"
        >
          <span class="text-lg font-bold">U</span>
        </div>

        <div class="flex flex-col">
          <span class="font-semibold">User</span>
          <span class="text-muted-foreground text-xs font-normal">Creator</span>
        </div>

        <ChevronDown :size="16" class="text-outline hidden sm:block" />
      </button>
    </div>
  </header>
</template>
