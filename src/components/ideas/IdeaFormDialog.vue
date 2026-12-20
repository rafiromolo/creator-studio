<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { X } from '@lucide/vue';
import { ideaPlatforms, type ContentIdea, type IdeaPlatform } from '@/data/ideas';

interface Category {
  id: string;
  name: string;
}

export interface IdeaForm {
  title: string;
  description: string;
  categoryId: string;
  platform: IdeaPlatform;
}

const props = defineProps<{
  isOpen: boolean;
  categories: Category[];
  idea?: ContentIdea | null;
}>();

const emit = defineEmits<{
  close: [];
  submit: [payload: IdeaForm];
}>();

const isEditing = computed(() => !!props.idea);

const emptyForm = (): IdeaForm => ({
  title: '',
  description: '',
  categoryId: '',
  platform: ideaPlatforms[0],
});

const form = ref<IdeaForm>(emptyForm());

const resetForm = () => {
  form.value = props.idea
    ? {
        title: props.idea.title,
        description: props.idea.description,
        categoryId: props.idea.category.id,
        platform: props.idea.platform,
      }
    : emptyForm();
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

const fieldClasses =
  'border-border bg-card text-foreground text-body-md focus:border-primary focus:ring-primary-container transition-state w-full rounded-md border px-3 py-2 focus:ring-2 focus:outline-none';
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="bg-scrim fixed inset-0 z-100 flex items-center justify-center p-4"
        @click.self="closeModal"
        @keydown.esc="closeModal"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="idea-dialog-title"
          class="border-border bg-card flex w-full max-w-lg flex-col gap-5 rounded-lg border p-6 shadow-lg"
        >
          <header class="flex items-start justify-between gap-4">
            <div class="flex flex-col gap-1">
              <h2 id="idea-dialog-title" class="text-headline-md text-foreground">
                {{ isEditing ? 'Edit Content Idea' : 'New Content Idea' }}
              </h2>
              <p class="text-body-sm text-muted-foreground">
                Save a concept with its category and target platform.
              </p>
            </div>

            <button
              type="button"
              aria-label="Close dialog"
              class="text-muted-foreground hover:bg-muted hover:text-foreground transition-state focus-visible:ring-ring inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md focus-visible:ring-2 focus-visible:outline-none"
              @click="closeModal"
            >
              <X class="size-4" aria-hidden="true" />
            </button>
          </header>

          <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
            <div class="flex flex-col gap-1">
              <label for="idea-title" class="text-label-md text-foreground">
                Title <span class="text-destructive">*</span>
              </label>
              <input
                id="idea-title"
                v-model="form.title"
                type="text"
                maxlength="150"
                required
                autofocus
                placeholder="e.g., Studio Acoustic Panel DIY"
                :class="[fieldClasses, 'placeholder:text-outline']"
              />
            </div>

            <div class="flex flex-col gap-1">
              <label for="idea-description" class="text-label-md text-foreground">
                Description
              </label>
              <textarea
                id="idea-description"
                v-model="form.description"
                rows="3"
                placeholder="Brief summary of the hook, angle, or key takeaways..."
                :class="[fieldClasses, 'placeholder:text-outline resize-none']"
              />
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="flex flex-col gap-1">
                <label for="idea-category" class="text-label-md text-foreground">
                  Category <span class="text-destructive">*</span>
                </label>
                <select id="idea-category" v-model="form.categoryId" required :class="fieldClasses">
                  <option value="" disabled>Select category</option>
                  <option v-for="category in categories" :key="category.id" :value="category.id">
                    {{ category.name }}
                  </option>
                </select>
              </div>

              <div class="flex flex-col gap-1">
                <label for="idea-platform" class="text-label-md text-foreground">Platform</label>
                <select id="idea-platform" v-model="form.platform" :class="fieldClasses">
                  <option v-for="platform in ideaPlatforms" :key="platform" :value="platform">
                    {{ platform }}
                  </option>
                </select>
              </div>
            </div>

            <footer class="border-border flex items-center justify-end gap-3 border-t pt-3">
              <button
                type="button"
                class="border-border bg-card text-foreground text-label-lg hover:bg-muted transition-state focus-visible:ring-ring cursor-pointer rounded-md border px-4 py-2 focus-visible:ring-2 focus-visible:outline-none"
                @click="closeModal"
              >
                Cancel
              </button>

              <button
                type="submit"
                :disabled="!form.title.trim() || !form.categoryId"
                class="bg-primary text-primary-foreground text-label-lg transition-state focus-visible:ring-ring cursor-pointer rounded-md px-4 py-2 hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                Save Idea
              </button>
            </footer>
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
