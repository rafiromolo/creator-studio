<script lang="ts" setup>
import { computed } from 'vue';
import { formatShortDate, buildMonthGrid, type ISODate } from '@/lib/calendar';
import type { ScheduledContent } from '@/data/schedule';
import { chipClasses } from '@/components/calendar/statusStyles';

const props = defineProps<{
  anchor: ISODate;
  selected: ISODate;
  today: ISODate;
  contentsByDate: Map<ISODate, ScheduledContent[]>;
}>();

const emit = defineEmits<{
  select: [date: ISODate];
}>();

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const maxChips = 2;

const cells = computed(() => buildMonthGrid(props.anchor));

const itemsOf = (iso: ISODate) => props.contentsByDate.get(iso) ?? [];

const labelOf = (iso: ISODate) => {
  const count = itemsOf(iso).length;
  return `${formatShortDate(iso)}, ${count ? `${count} scheduled` : 'nothing scheduled'}`;
};
</script>

<template>
  <section
    id="monthly-view"
    role="tabpanel"
    aria-label="Monthly calendar grid"
    class="border-border bg-card overflow-hidden rounded-lg border shadow-sm"
  >
    <div class="bg-surface-container border-border grid grid-cols-7 border-b">
      <div v-for="day in weekdays" :key="day" class="px-3 py-2 text-center">
        <span class="text-label-md text-muted-foreground">{{ day }}</span>
      </div>
    </div>

    <div class="divide-border grid grid-cols-7 divide-x divide-y">
      <template v-for="cell in cells" :key="cell.iso">
        <div
          v-if="!cell.inMonth"
          class="bg-surface-container-low text-outline min-h-24 p-2"
          aria-hidden="true"
        >
          <span class="text-label-sm tabular-nums">{{ cell.day }}</span>
        </div>

        <button
          v-else
          type="button"
          :aria-label="labelOf(cell.iso)"
          :aria-pressed="cell.iso === selected"
          :aria-current="cell.iso === today ? 'date' : undefined"
          :class="[
            'transition-state focus-visible:ring-ring flex min-h-24 min-w-0 cursor-pointer flex-col gap-1 p-2 text-left focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset',
            cell.iso === selected
              ? 'bg-primary-container/30 ring-primary ring-2 ring-inset'
              : 'hover:bg-surface-container-low',
          ]"
          @click="emit('select', cell.iso)"
        >
          <div v-if="cell.iso === today" class="flex w-full items-center justify-between">
            <span
              class="bg-primary text-primary-foreground text-label-sm flex size-6 items-center justify-center rounded-full tabular-nums"
            >
              {{ cell.day }}
            </span>
            <span class="text-label-sm text-primary">Today</span>
          </div>
          <span v-else class="text-label-sm text-foreground tabular-nums">{{ cell.day }}</span>

          <span
            v-for="item in itemsOf(cell.iso).slice(0, maxChips)"
            :key="item.id"
            :class="[
              'text-label-sm w-full truncate rounded-md px-2 py-1',
              chipClasses[item.status],
            ]"
          >
            {{ item.title }}
          </span>
          <span
            v-if="itemsOf(cell.iso).length > maxChips"
            class="text-label-sm text-muted-foreground"
          >
            +{{ itemsOf(cell.iso).length - maxChips }} more
          </span>
        </button>
      </template>
    </div>
  </section>
</template>
