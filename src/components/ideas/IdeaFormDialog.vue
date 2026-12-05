<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { ContentIdea } from '@/data/ideas';

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  close: [];
  submit: [idea: Omit<ContentIdea, 'id' | 'updatedAt'>];
}>();

const title = ref('');
const description = ref('');
const categoryId = ref('');
const priority = ref<'low' | 'medium' | 'high'>('medium');

const categories = [
  {
    id: '1',
    name: 'Fragrance',
    color: 'bg-pink-500',
  },
  {
    id: '2',
    name: 'Fitness',
    color: 'bg-green-500',
  },
  {
    id: '3',
    name: 'Lifestyle',
    color: 'bg-blue-500',
  },
];

const selectedCategory = computed(() =>
  categories.find((category) => category.id === categoryId.value)
);

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      resetForm();
    }
  }
);

const resetForm = () => {
  title.value = '';
  description.value = '';
  categoryId.value = '';
  priority.value = 'medium';
};

const handleSubmit = () => {
  if (!title.value.trim() || !selectedCategory.value) {
    return;
  }

  emit('submit', {
    title: title.value.trim(),
    description: description.value.trim(),
    status: 'inbox',
    category: selectedCategory.value,
    priority: priority.value,
  });

  resetForm();
};
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4"
    @click.self="emit('close')"
  >
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="idea-dialog-title"
      class="my-auto w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
    >
      <!-- Dialog Header -->
      <div class="mb-5 flex items-center justify-between">
        <div>
          <h2 id="idea-dialog-title" class="text-lg font-semibold text-slate-900">New Idea</h2>

          <p class="mt-1 text-sm text-slate-500">Capture a new content idea.</p>
        </div>

        <button
          type="button"
          aria-label="Close dialog"
          @click="emit('close')"
          class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        >
          ✕
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Title -->
        <div>
          <label for="idea-title" class="mb-1 block text-sm font-medium text-slate-700">
            Idea title <span class="text-red-500">*</span>
          </label>

          <input
            id="idea-title"
            v-model="title"
            required
            maxlength="120"
            placeholder="e.g. 5 Parfum untuk Pemula"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <!-- Description -->
        <div>
          <label for="idea-description" class="mb-1 block text-sm font-medium text-slate-700">
            Description
          </label>

          <textarea
            id="idea-description"
            v-model="description"
            rows="3"
            maxlength="1000"
            placeholder="Describe your content idea..."
            class="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <!-- Category -->
        <div>
          <label for="idea-category" class="mb-1 block text-sm font-medium text-slate-700">
            Category <span class="text-red-500">*</span>
          </label>

          <select
            id="idea-category"
            v-model="categoryId"
            required
            class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="" disabled>Select category</option>

            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
        </div>

        <!-- Priority -->
        <div>
          <label for="idea-priority" class="mb-1 block text-sm font-medium text-slate-700">
            Priority
          </label>

          <select
            id="idea-priority"
            v-model="priority"
            class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <!-- Actions -->
        <div class="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            @click="emit('close')"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            :disabled="!title.trim() || !categoryId"
            class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Create Idea
          </button>
        </div>
      </form>
    </section>
  </div>
</template>
