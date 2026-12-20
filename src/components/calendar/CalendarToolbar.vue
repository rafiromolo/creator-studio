<script lang="ts" setup>
import { CalendarDays, ChevronLeft, ChevronRight } from '@lucide/vue';

defineProps<{
  title: string;
}>();

const emit = defineEmits<{
  prev: [];
  next: [];
  today: [];
}>();

export type CalendarView = 'monthly' | 'weekly';

const view = defineModel<CalendarView>('view', { required: true });

const views: { value: CalendarView; label: string }[] = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'weekly', label: 'Weekly' },
];

const navButton =
  'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-state focus-visible:ring-ring inline-flex size-8 cursor-pointer items-center justify-center rounded-md border focus-visible:ring-2 focus-visible:outline-none';
</script>

<template>
  <section
    aria-label="Calendar controls"
    class="border-border bg-card flex flex-col items-stretch justify-between gap-4 rounded-lg border p-4 sm:flex-row sm:items-center"
  >
    <div class="flex items-center gap-3">
      <span
        class="bg-primary-container text-on-primary-container flex size-9 shrink-0 items-center justify-center rounded-md"
      >
        <CalendarDays class="size-4" aria-hidden="true" />
      </span>

      <h3 class="text-title-lg text-foreground" aria-live="polite">{{ title }}</h3>

      <div class="ml-2 flex items-center gap-1">
        <button type="button" aria-label="Previous period" :class="navButton" @click="emit('prev')">
          <ChevronLeft class="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="border-border bg-card text-foreground text-label-md hover:bg-muted transition-state focus-visible:ring-ring cursor-pointer rounded-md border px-3 py-1 focus-visible:ring-2 focus-visible:outline-none"
          @click="emit('today')"
        >
          Today
        </button>
        <button type="button" aria-label="Next period" :class="navButton" @click="emit('next')">
          <ChevronRight class="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div
      role="tablist"
      aria-label="Calendar view"
      class="bg-surface-container border-border inline-flex items-center gap-1 self-start rounded-md border p-1 sm:self-auto"
    >
      <button
        v-for="item in views"
        :key="item.value"
        type="button"
        role="tab"
        :aria-selected="view === item.value"
        :aria-controls="`${item.value}-view`"
        :class="[
          'text-label-md transition-state focus-visible:ring-ring cursor-pointer rounded-md px-3 py-1 focus-visible:ring-2 focus-visible:outline-none',
          view === item.value
            ? 'bg-card text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground',
        ]"
        @click="view = item.value"
      >
        {{ item.label }}
      </button>
    </div>
  </section>
</template>
