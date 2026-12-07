<script setup lang="ts">
import { ref, watch } from 'vue';
import { X } from '@lucide/vue';

interface Category {
  id: string;
  name: string;
}

interface IdeaForm {
  title: string;
  description: string;
  categoryId: string;
  priority: 'low' | 'medium' | 'high';
}

const props = defineProps<{
  isOpen: boolean;
  categories: Category[];
}>();

const emit = defineEmits<{
  close: [];
  submit: [payload: IdeaForm];
}>();

const form = ref<IdeaForm>({
  title: '',
  description: '',
  categoryId: '',
  priority: 'medium',
});

const resetForm = () => {
  form.value = {
    title: '',
    description: '',
    categoryId: '',
    priority: 'medium',
  };
};

watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) resetForm();
  }
);

const closeModal = () => {
  emit('close');
};

const handleSubmit = () => {
  if (!form.value.title.trim() || !form.value.categoryId) return;

  emit('submit', {
    ...form.value,
    title: form.value.title.trim(),
    description: form.value.description.trim(),
  });
};
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
        @click.self="closeModal"
        @keydown.esc="closeModal"
      >
        <div
          class="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        >
          <!-- Modal Header -->
          <div class="flex items-center justify-between border-b border-slate-100 px-6 py-5">
            <div>
              <h2 class="text-lg font-semibold text-slate-900">New Idea</h2>
              <p class="mt-1 text-sm text-slate-500">Capture and organize your content idea.</p>
            </div>

            <button
              type="button"
              aria-label="Close modal"
              class="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              @click="closeModal"
            >
              <X :size="20" />
            </button>
          </div>

          <!-- Modal Form -->
          <form @submit.prevent="handleSubmit">
            <div class="space-y-5 px-6 py-5">
              <!-- Title -->
              <div class="space-y-2">
                <label for="idea-title" class="text-sm font-medium text-slate-700">
                  Title <span class="text-red-500">*</span>
                </label>

                <input
                  id="idea-title"
                  v-model="form.title"
                  type="text"
                  maxlength="150"
                  required
                  autofocus
                  placeholder="Give your idea a clear title..."
                  class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm transition outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>

              <!-- Description -->
              <div class="space-y-2">
                <label for="idea-description" class="text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  id="idea-description"
                  v-model="form.description"
                  rows="4"
                  placeholder="Describe your content idea..."
                  class="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm transition outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>

              <!-- Category -->
              <div class="space-y-2">
                <label for="idea-category" class="text-sm font-medium text-slate-700">
                  Category <span class="text-red-500">*</span>
                </label>

                <select
                  id="idea-category"
                  v-model="form.categoryId"
                  required
                  class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                >
                  <option value="" disabled>Select category</option>

                  <option v-for="category in categories" :key="category.id" :value="category.id">
                    {{ category.name }}
                  </option>
                </select>
              </div>

              <!-- Priority -->
              <div class="space-y-2">
                <label for="idea-priority" class="text-sm font-medium text-slate-700">
                  Priority
                </label>

                <select
                  id="idea-priority"
                  v-model="form.priority"
                  class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <!-- Modal Footer -->
            <div class="flex justify-end gap-3 border-t border-slate-100 bg-slate-50/50 px-6 py-4">
              <button
                type="button"
                class="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                @click="closeModal"
              >
                Cancel
              </button>

              <button
                type="submit"
                :disabled="!form.title.trim() || !form.categoryId"
                class="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Create Idea
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from > div,
.modal-leave-to > div {
  transform: translateY(8px);
}
</style>
