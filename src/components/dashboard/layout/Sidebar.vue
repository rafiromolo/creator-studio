<script setup lang="ts">
import {
  LayoutDashboard,
  Lightbulb,
  CalendarDays,
  Clapperboard,
  Library,
  ChartNoAxesCombined,
  Settings,
} from '@lucide/vue';
import { ref } from 'vue';

const props = defineProps<{
  currentPath: string;
  isCollapsed: boolean;
}>();

const navigation = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Content Ideas',
    href: '/ideas',
    icon: Lightbulb,
  },
  {
    label: 'Content Calendar',
    href: '/calendar',
    icon: CalendarDays,
  },
  {
    label: 'Production',
    href: '/production',
    icon: Clapperboard,
  },
  {
    label: 'Content Library',
    href: '/library',
    icon: Library,
  },
  {
    label: 'Analytics',
    href: '/analytics',
    icon: ChartNoAxesCombined,
  },
];

const bottomNavigation = [
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
  },
];

const isActive = (href: string) => {
  if (href === '/dashboard') {
    return props.currentPath === href;
  }

  return props.currentPath === href || props.currentPath.startsWith(`${href}/`);
};
</script>

<template>
  <aside
    :class="[
      'flex h-screen shrink-0 flex-col border-r border-slate-200 px-3 py-4',
      isCollapsed ? 'w-18' : 'w-[256px]',
    ]"
  >
    <!-- Brand / Logo -->
    <div class="mb-8 flex h-8 shrink-0 items-center gap-2 px-2">
      <div
        class="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-lg"
      >
        <span class="text-base font-bold tracking-tight">C</span>
      </div>

      <span v-if="!isCollapsed" class="text-base font-semibold tracking-tight">Creator Studio</span>
    </div>

    <!-- Main Navigation -->
    <div class="flex min-h-0 flex-1 flex-col justify-between">
      <nav aria-label="Main navigation" class="flex flex-col gap-2">
        <!-- Navigation Items -->
        <a
          v-for="item in navigation"
          :key="item.href"
          :href="item.href"
          :aria-current="isActive(item.href) ? 'page' : undefined"
          :title="isCollapsed ? item.label : undefined"
          :class="[
            'flex items-center gap-2 rounded-lg py-2 transition-colors',
            isCollapsed ? 'justify-center px-2' : 'px-2',
            isActive(item.href)
              ? 'bg-blue-100 text-blue-700'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
          ]"
        >
          <component :is="item.icon" size="20" class="shrink-0" />
          <span v-if="!isCollapsed" class="text-sm font-semibold">{{ item.label }}</span>
        </a>
      </nav>

      <nav aria-label="Bottom navigation">
        <!-- Settings -->
        <a
          v-for="item in bottomNavigation"
          :key="item.href"
          :href="item.href"
          :aria-current="isActive(item.href) ? 'page' : undefined"
          :title="isCollapsed ? item.label : undefined"
          :class="[
            'flex items-center gap-2 rounded-lg py-2 transition-colors',
            isCollapsed ? 'justify-center px-2' : 'px-2',
            isActive(item.href)
              ? 'bg-blue-100 text-blue-700'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
          ]"
        >
          <component :is="item.icon" size="20" class="shrink-0" />
          <span v-if="!isCollapsed" class="text-sm font-semibold">{{ item.label }}</span>
        </a>
      </nav>
    </div>
  </aside>
</template>
