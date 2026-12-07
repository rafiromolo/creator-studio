<script setup lang="ts">
import {
  LayoutDashboard,
  Lightbulb,
  CalendarDays,
  Clapperboard,
  Library,
  ChartNoAxesCombined,
  Settings,
  X,
} from '@lucide/vue';

const props = defineProps<{
  currentPath: string;
  isCollapsed: boolean;
  isMobileOpen: boolean;
}>();

const emit = defineEmits<{
  navigate: [];
  closeMobile: [];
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
      'fixed inset-y-3 left-3 z-50 flex h-[calc(100vh-24px)] shrink-0 flex-col rounded-3xl border border-slate-200 bg-white px-3 py-5 shadow-sm transition-all duration-300 ease-in-out md:translate-x-0',
      isCollapsed ? 'w-18' : 'w-54',
      isMobileOpen ? 'translate-x-0' : '-translate-x-full',
    ]"
  >
    <!-- Brand / Logo -->
    <div class="mb-8 flex h-8 shrink-0 items-center gap-2 px-2">
      <div
        class="bg-primary text-primary-foreground flex size-6 shrink-0 items-center justify-center rounded-lg"
      >
        <span class="text-base font-bold tracking-tight">C</span>
      </div>

      <span
        :class="[
          'text-base font-semibold tracking-tight whitespace-nowrap',
          isCollapsed ? 'md:hidden' : '',
        ]"
        >Creator Studio</span
      >
    </div>

    <button
      type="button"
      class="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 md:hidden"
      aria-label="Close sidebar"
      @click="emit('closeMobile')"
    >
      <X :size="20" />
    </button>

    <!-- Main Navigation -->
    <div class="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto">
      <nav aria-label="Main navigation" class="space-y-1">
        <!-- Navigation Items -->
        <a
          v-for="item in navigation"
          :key="item.href"
          :href="item.href"
          :aria-current="isActive(item.href) ? 'page' : undefined"
          :title="isCollapsed ? item.label : undefined"
          :class="[
            'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
            isCollapsed ? 'md:justify-center md:px-0' : '',
            isActive(item.href)
              ? 'bg-blue-100 text-blue-700'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
          ]"
          @click="emit('navigate')"
        >
          <component :is="item.icon" size="20" class="shrink-0" />
          <span :class="['whitespace-nowrap', isCollapsed ? 'md:hidden' : '']">{{
            item.label
          }}</span>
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
            'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
            isCollapsed ? 'md:justify-center md:px-0' : '',
            isActive(item.href)
              ? 'bg-blue-100 text-blue-700'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
          ]"
          @click="emit('navigate')"
        >
          <component :is="item.icon" size="20" class="shrink-0" />
          <span :class="['whitespace-nowrap', isCollapsed ? 'md:hidden' : '']">{{
            item.label
          }}</span>
        </a>
      </nav>
    </div>
  </aside>
</template>
