<script setup lang="ts">
import { ref, watch } from 'vue';
import type { ContentIdea } from '@/data/ideas';

const props = defineProps<{ open: boolean }>();

const emit = defineEmits<{
  close: [];
  submit: [idea: Omit<ContentIdea, 'id' | 'updatedAt'>];
}>();

const title = ref('');
const description = ref('');
const category = ref('');
const priority = ref<'low' | 'medium' | 'high'>('medium');

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      title.value = '';
      description.value = '';
      category.value = '';
      priority.value = 'medium';
    }
  }
);

const handleSubmit = () => {
  emit('submit', {
    title: title.value,
    description: description.value,
    status: 'inbox',
    category: {
      id: category.value,
      name: category.value,
      color: 'bg-blue-500',
    },
    priority: priority.value,
  });
};
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    @click.self="emit('close')"
  >
    <div class="w-full max-w-lg rounded-xl bg-white p-4 shadow-xl">
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-lg font-semibold text-slate-900">New Idea</h2>

        <button type="button" @click="emit('close')">✕</button>
      </div>
    </div>
  </div>
</template>
