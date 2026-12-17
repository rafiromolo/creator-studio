<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { X } from '@lucide/vue';
import {
  schedulePlatforms,
  scheduleStatusLabels,
  type ScheduledContent,
  type SchedulePlatform,
  type ScheduleStatus,
} from '@/data/schedule';

export interface ScheduleForm {
  title: string;
  date: string;
  time: string;
  platform: SchedulePlatform;
  status: ScheduleStatus;
}

const props = defineProps<{
  isOpen: boolean;
  /** Diisi saat reschedule; kosong saat membuat jadwal baru. */
  schedule?: ScheduledContent | null;
  /** Tanggal bawaan untuk jadwal baru (tanggal yang sedang dipilih). */
  defaultDate: string;
}>();

const emit = defineEmits<{
  close: [];
  submit: [payload: ScheduleForm];
}>();

const isEditing = computed(() => !!props.schedule);

const emptyForm = (): ScheduleForm => ({
  title: '',
  date: props.defaultDate,
  time: '18:00',
  platform: schedulePlatforms[0],
  status: 'scheduled',
});

const form = ref<ScheduleForm>(emptyForm());

const resetForm = () => {
  form.value = props.schedule
    ? {
        title: props.schedule.title,
        date: props.schedule.date,
        time: props.schedule.time,
        platform: props.schedule.platform,
        status: props.schedule.status,
      }
    : emptyForm();
};

watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) resetForm();
  }
);

// "Published" tidak bisa dipilih saat menjadwalkan, tapi tetap tampil bila item yang
// diedit memang sudah published (agar select tidak kosong).
const statusOptions = computed<ScheduleStatus[]>(() => {
  const base: ScheduleStatus[] = ['scheduled', 'ready', 'needs_review'];
  return props.schedule?.status === 'published' ? ['published', ...base] : base;
});

const closeModal = () => {
  emit('close');
};

const handleSubmit = () => {
  if (!form.value.title.trim() || !form.value.date || !form.value.time) return;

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
          aria-labelledby="schedule-dialog-title"
          class="border-border bg-card flex w-full max-w-lg flex-col gap-5 rounded-lg border p-6 shadow-lg"
        >
          <header class="flex items-start justify-between gap-4">
            <div class="flex flex-col gap-1">
              <h2 id="schedule-dialog-title" class="text-headline-md text-foreground">
                {{ isEditing ? 'Reschedule Content' : 'Schedule Content' }}
              </h2>
              <p class="text-body-sm text-muted-foreground">
                Assign a publication date, time, and target channel.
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
              <label for="schedule-title" class="text-label-md text-foreground">
                Content Title <span class="text-destructive">*</span>
              </label>
              <input
                id="schedule-title"
                v-model="form.title"
                type="text"
                maxlength="150"
                required
                autofocus
                placeholder="e.g., Studio Lighting Breakdown"
                :class="[fieldClasses, 'placeholder:text-outline']"
              />
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="flex flex-col gap-1">
                <label for="schedule-date" class="text-label-md text-foreground">Date</label>
                <input
                  id="schedule-date"
                  v-model="form.date"
                  type="date"
                  required
                  :class="fieldClasses"
                />
              </div>

              <div class="flex flex-col gap-1">
                <label for="schedule-time" class="text-label-md text-foreground">Time</label>
                <input
                  id="schedule-time"
                  v-model="form.time"
                  type="time"
                  required
                  :class="fieldClasses"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="flex flex-col gap-1">
                <label for="schedule-platform" class="text-label-md text-foreground"
                  >Platform</label
                >
                <select id="schedule-platform" v-model="form.platform" :class="fieldClasses">
                  <option v-for="platform in schedulePlatforms" :key="platform" :value="platform">
                    {{ platform }}
                  </option>
                </select>
              </div>

              <div class="flex flex-col gap-1">
                <label for="schedule-status" class="text-label-md text-foreground">Status</label>
                <select id="schedule-status" v-model="form.status" :class="fieldClasses">
                  <option v-for="status in statusOptions" :key="status" :value="status">
                    {{ scheduleStatusLabels[status] }}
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
                :disabled="!form.title.trim() || !form.date || !form.time"
                class="bg-primary text-primary-foreground text-label-lg transition-state focus-visible:ring-ring cursor-pointer rounded-md px-4 py-2 hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                Save Schedule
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
