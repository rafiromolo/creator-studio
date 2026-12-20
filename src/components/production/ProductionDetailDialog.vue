<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { X } from '@lucide/vue';
import { formatFullDate } from '@/lib/date';
import { getProgress, productionPriorityLabels, type ProductionTask } from '@/data/production';

const props = defineProps<{
  isOpen: boolean;
  task: ProductionTask | null;
}>();

const emit = defineEmits<{
  close: [];
  toggle: [itemId: string];
}>();

const panel = ref<HTMLElement | null>(null);
const progress = computed(() => (props.task ? getProgress(props.task) : null));

// Fokus dipindah ke dialog saat dibuka agar tombol Esc langsung berfungsi.
watch(
  () => props.isOpen,
  async (isOpen) => {
    if (!isOpen) return;
    await nextTick();
    panel.value?.focus();
  }
);

const closeModal = () => {
  emit('close');
};
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen && task"
        class="bg-scrim fixed inset-0 z-100 flex items-center justify-center p-4"
        @click.self="closeModal"
        @keydown.esc="closeModal"
      >
        <div
          ref="panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-title"
          tabindex="-1"
          class="border-border bg-card flex w-full max-w-lg flex-col gap-5 rounded-lg border p-6 shadow-lg focus:outline-none"
        >
          <header class="flex items-start justify-between gap-4">
            <div class="flex flex-col gap-1">
              <h2 id="detail-title" class="text-headline-md text-foreground">{{ task.title }}</h2>
              <p class="text-body-sm text-muted-foreground">
                {{ task.platform }} · Due {{ formatFullDate(task.dueDate) }} ·
                {{ productionPriorityLabels[task.priority] }} Priority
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

          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <h3 class="text-title-md text-foreground">Production Checklist</h3>
              <span class="text-label-md text-primary tabular-nums" aria-live="polite">
                {{ progress?.done }}/{{ progress?.total }} completed
              </span>
            </div>

            <ul class="flex flex-col gap-2">
              <li v-for="item in task.checklist" :key="item.id">
                <label
                  class="hover:bg-surface-container-low flex cursor-pointer items-center gap-3 rounded-md p-2"
                >
                  <input
                    type="checkbox"
                    :checked="item.done"
                    class="accent-primary size-4 cursor-pointer"
                    @change="emit('toggle', item.id)"
                  />
                  <span
                    :class="[
                      'text-body-md',
                      item.done ? 'text-muted-foreground' : 'text-foreground',
                    ]"
                  >
                    {{ item.label }}
                  </span>
                </label>
              </li>
            </ul>
          </div>

          <footer class="border-border flex items-center justify-end gap-3 border-t pt-3">
            <button
              type="button"
              class="bg-primary text-primary-foreground text-label-lg transition-state focus-visible:ring-ring cursor-pointer rounded-md px-4 py-2 hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
              @click="closeModal"
            >
              Done
            </button>
          </footer>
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
