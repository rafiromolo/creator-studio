<script lang="ts" setup>
import { Plus } from '@lucide/vue';
import { formatLongDate, type ISODate } from '@/lib/calendar';
import { scheduleStatusLabels, type ScheduledContent } from '@/data/schedule';
import { badgeClasses } from '@/components/calendar/statusStyles';

defineProps<{
  date: ISODate;
  items: ScheduledContent[];
}>();

const emit = defineEmits<{
  create: [];
  reschedule: [item: ScheduledContent];
}>();
</script>

<template>
  <section
    aria-label="Selected date schedule"
    class="border-border bg-card flex flex-col gap-4 rounded-lg border p-6 shadow-sm"
  >
    <header class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div class="flex flex-col gap-1">
        <h3 class="text-title-lg text-foreground" aria-live="polite">
          Scheduled for {{ formatLongDate(date) }}
        </h3>
        <p class="text-body-sm text-muted-foreground">
          Review or adjust publication details for the selected date.
        </p>
      </div>

      <button
        type="button"
        class="border-border bg-card text-foreground text-label-md hover:bg-muted transition-state focus-visible:ring-ring inline-flex cursor-pointer items-center gap-2 self-start rounded-md border px-3 py-2 focus-visible:ring-2 focus-visible:outline-none sm:self-auto"
        @click="emit('create')"
      >
        <Plus class="size-3.5" aria-hidden="true" />
        <span>Schedule on this date</span>
      </button>
    </header>

    <div class="flex flex-col gap-3">
      <p v-if="!items.length" class="text-body-md text-muted-foreground py-4">
        No content scheduled for this date yet.
      </p>

      <div
        v-for="item in items"
        :key="item.id"
        class="border-border bg-surface-container-low flex flex-col justify-between gap-4 rounded-md border p-4 sm:flex-row sm:items-center"
      >
        <div class="flex min-w-0 flex-col gap-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-title-md text-foreground">{{ item.title }}</span>
            <span
              role="status"
              :class="[
                'inline-flex items-center rounded-full px-2 py-1',
                badgeClasses[item.status],
              ]"
            >
              <span class="text-label-sm">{{ scheduleStatusLabels[item.status] }}</span>
            </span>
          </div>
          <span class="text-body-sm text-muted-foreground tabular-nums">
            {{ item.platform }} · {{ item.time }} WIB
          </span>
        </div>

        <button
          type="button"
          class="border-border bg-card text-foreground text-label-md hover:bg-muted transition-state focus-visible:ring-ring cursor-pointer rounded-md border px-3 py-1 focus-visible:ring-2 focus-visible:outline-none"
          @click="emit('reschedule', item)"
        >
          Reschedule
        </button>
      </div>
    </div>
  </section>
</template>
