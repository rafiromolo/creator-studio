<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import Sidebar from './Sidebar.vue';
import Header from './Header.vue';

defineProps<{
  currentPath: string;
  pageTitle: string;
}>();

const isCollapsed = ref(false);
const isMobileOpen = ref(false);
const isMobile = ref(false);

let mediaQuery: MediaQueryList | null = null;

const toggleSidebar = () => {
  if (isMobile.value) {
    isMobileOpen.value = !isMobileOpen.value;
    return;
  }

  isCollapsed.value = !isCollapsed.value;
};

const closeMobileSidebar = () => {
  isMobileOpen.value = false;
};

const handleMediaChange = (event: MediaQueryListEvent) => {
  isMobile.value = event.matches;

  if (!event.matches) {
    isMobileOpen.value = false;
  }
};

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeMobileSidebar();
  }
};

watch(isMobileOpen, (isOpen) => {
  if (typeof document === 'undefined') return;

  document.body.style.overflow = isOpen ? 'hidden' : '';
});

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 767px)');
  isMobile.value = mediaQuery.matches;

  mediaQuery.addEventListener('change', handleMediaChange);
  window.addEventListener('keydown', handleEscape);
});

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', handleMediaChange);
  window.removeEventListener('keydown', handleEscape);

  document.body.style.overflow = '';
});
</script>

<template>
  <div class="flex min-h-screen bg-blue-500/10">
    <Transition name="fade">
      <button
        v-if="isMobileOpen"
        type="button"
        class="fixed inset-0 z-40 bg-slate-950/40 md:hidden"
        aria-label="Close sidebar"
        @click="closeMobileSidebar"
      />
    </Transition>

    <Sidebar
      :current-path="currentPath"
      :isCollapsed="isCollapsed"
      :isMobileOpen="isMobileOpen"
      @navigate="closeMobileSidebar"
      @close-mobile="closeMobileSidebar"
    />

    <main
      :class="[
        'min-h-screen flex-1 transition-all duration-300',
        isCollapsed ? 'md:ml-18' : 'md:ml-54',
      ]"
    >
      <div
        :class="[
          'top-0 right-0 z-30 transition-all duration-300',
          isCollapsed ? 'md:left-18' : 'md:left-64',
          'left-0',
        ]"
      ></div>
      <Header
        :pageTitle="pageTitle"
        :isCollapsed="isCollapsed"
        :isMobile="isMobile"
        @toggle-sidebar="toggleSidebar"
      />

      <div class="min-w-0 flex-1 p-4 md:p-6">
        <slot />
      </div>
    </main>
  </div>
</template>
