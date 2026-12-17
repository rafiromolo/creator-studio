<script lang="ts" setup>
import { computed } from 'vue';
import { formatWeekday, weekDays, type ISODate } from '@/lib/calendar';
import type { ScheduledContent } from '@/data/schedule';
import { timeClasses } from '@/components/calendar/statusStyles';

const props = defineProps<{
  anchor: ISODate;
  today: ISODate;
  contentsByDate: Map<ISODate, ScheduledContent[]>;
}>();

const days = computed(() => weekDays(props.anchor));

const itemsOf = (iso: ISODate) => props.contentsByDate.get(iso) ?? [];
</script>

<template>
  <section
    id="weekly-view"
    role="tabpanel"
    aria-label="Weekly calendar view"
    class="border-border bg-card overflow-hidden rounded-lg border shadow-sm"
  >
    <div class="divide-border grid grid-cols-1 divide-y md:grid-cols-7 md:divide-x md:divide-y-0">
      <div
        v-for="iso in days"
        :key="iso"
        :class="['flex flex-col gap-3 p-4', iso === today ? 'bg-primary-container/20' : '']"
      >
        <span :class="['text-label-md', iso === today ? 'text-primary' : 'text-muted-foreground']">
          {{ formatWeekday(iso) }}<template v-if="iso === today"> · Today</template>
        </span>

        <p v-if="!itemsOf(iso).length" class="text-body-sm text-outline">No posts scheduled</p>

        <div
          v-for="item in itemsOf(iso)"
          :key="item.id"
          class="border-border bg-card flex flex-col gap-1 rounded-md border p-3"
        >
          <span :class="['text-label-sm tabular-nums', timeClasses[item.status]]">
            {{ item.time }} WIB
          </span>
          <span class="text-label-md text-foreground">{{ item.title }}</span>
          <span class="text-body-sm text-muted-foreground">{{ item.platform }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
