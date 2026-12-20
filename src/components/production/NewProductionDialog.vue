<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';
import { X } from '@lucide/vue';
import { todayISO } from '@/lib/date';
import {
  productionPlatforms,
  productionPriorityLabels,
  type ProductionPlatform,
  type ProductionPriority,
} from '@/data/production';

export interface NewProductionForm {
  title: string;
  platform: ProductionPlatform;
  priority: ProductionPriority;
  dueDate: string;
}

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  close: [];
  submit: [payload: NewProductionForm];
}>();

const priorities = ['high', 'medium', 'low'] as const;

const titleInput = ref<HTMLInputElement | null>(null);

const emptyForm = (): NewProductionForm => ({
  title: '',
  platform: productionPlatforms[0],
  priority: 'medium',
  dueDate: todayISO(),
});

const form = ref<NewProductionForm>(emptyForm());

watch(
  () => props.isOpen,
  async (isOpen) => {
    if (!isOpen) return;
    form.value = emptyForm();
    await nextTick();
    titleInput.value?.focus();
  }
);

const closeModal = () => {
  emit('close');
};

const handleSubmit = () => {
  if (!form.value.title.trim() || !form.value.dueDate) return;

  emit('submit', { ...form.value, title: form.value.title.trim() });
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
          aria-labelledby="new-production-title"
          class="border-border bg-card flex w-full max-w-lg flex-col gap-5 rounded-lg border p-6 shadow-lg"
        >
          <header class="flex items-start justify-between gap-4">
            <div class="flex flex-col gap-1">
              <h2 id="new-production-title" class="text-headline-md text-foreground">
                New Production
              </h2>
              <p class="text-body-sm text-muted-foreground">
                Create a production task and assign its platform and due date.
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
              <label for="production-title" class="text-label-md text-foreground">
                Title <span class="text-destructive">*</span>
              </label>
              <input
                id="production-title"
                ref="titleInput"
                v-model="form.title"
                type="text"
                maxlength="150"
                required
                placeholder="e.g., Q1 Desk Tour"
                :class="[fieldClasses, 'placeholder:text-outline']"
              />
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="flex flex-col gap-1">
                <label for="production-platform" class="text-label-md text-foreground">
                  Platform
                </label>
                <select id="production-platform" v-model="form.platform" :class="fieldClasses">
                  <option v-for="platform in productionPlatforms" :key="platform" :value="platform">
                    {{ platform }}
                  </option>
                </select>
              </div>

              <div class="flex flex-col gap-1">
                <label for="production-priority" class="text-label-md text-foreground">
                  Priority
                </label>
                <select id="production-priority" v-model="form.priority" :class="fieldClasses">
                  <option v-for="priority in priorities" :key="priority" :value="priority">
                    {{ productionPriorityLabels[priority] }}
                  </option>
                </select>
              </div>
            </div>

            <div class="flex flex-col gap-1">
              <label for="production-due-date" class="text-label-md text-foreground">
                Due Date
              </label>
              <input
                id="production-due-date"
                v-model="form.dueDate"
                type="date"
                required
                :class="fieldClasses"
              />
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
                :disabled="!form.title.trim() || !form.dueDate"
                class="bg-primary text-primary-foreground text-label-lg transition-state focus-visible:ring-ring cursor-pointer rounded-md px-4 py-2 hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                Create Production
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
