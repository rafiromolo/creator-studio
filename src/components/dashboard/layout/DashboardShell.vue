<script setup lang="ts">
import { ref } from 'vue';
import Sidebar from './Sidebar.vue';
import Header from './Header.vue';

defineProps<{
  currentPath: string;
  pageTitle: string;
}>();

const isCollapsed = ref(false);

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value;
};
</script>

<template>
  <div class="flex min-h-screen bg-slate-50">
    <Sidebar :current-path="currentPath" :isCollapsed="isCollapsed" />

    <main class="flex min-w-0 flex-1 flex-col">
      <Header :pageTitle="pageTitle" :isCollapsed="isCollapsed" @toggle-sidebar="toggleSidebar" />

      <div class="flex-1 p-6">
        <slot />
      </div>
    </main>
  </div>
</template>
