<script lang="ts" setup>
import { computed, ref } from 'vue';
import {
  addDays,
  addMonths,
  formatMonthYear,
  formatWeekRange,
  todayISO,
  type ISODate,
} from '@/lib/calendar';
import { scheduledContents, type ScheduledContent } from '@/data/schedule';
import CalendarHeader from '@/components/calendar/CalendarHeader.vue';
import CalendarToolbar, { type CalendarView } from '@/components/calendar/CalendarToolbar.vue';
import CalendarMonthView from '@/components/calendar/CalendarMonthView.vue';
import CalendarWeekView from '@/components/calendar/CalendarWeekView.vue';
import CalendarDayPanel from '@/components/calendar/CalendarDayPanel.vue';
import ScheduleFormDialog, {
  type ScheduleForm,
} from '@/components/calendar/ScheduleFormDialog.vue';

// Komponen ini dirender di browser saja (client:only), jadi "hari ini" aman dibaca
// langsung dari jam perangkat tanpa risiko hydration mismatch.
const today = todayISO();

// State disimpan di memori. Belum ada persistensi (API/database).
const contents = ref<ScheduledContent[]>(scheduledContents.map((item) => ({ ...item })));

const view = ref<CalendarView>('monthly');
const anchor = ref<ISODate>(today);
const selected = ref<ISODate>(today);

const isDialogOpen = ref(false);
const editingContent = ref<ScheduledContent | null>(null);

const contentsByDate = computed(() => {
  const map = new Map<ISODate, ScheduledContent[]>();

  [...contents.value]
    .sort((a, b) => a.time.localeCompare(b.time))
    .forEach((item) => {
      map.set(item.date, [...(map.get(item.date) ?? []), item]);
    });

  return map;
});

const selectedItems = computed(() => contentsByDate.value.get(selected.value) ?? []);

const periodTitle = computed(() =>
  view.value === 'monthly' ? formatMonthYear(anchor.value) : formatWeekRange(anchor.value)
);

const shiftPeriod = (direction: 1 | -1) => {
  anchor.value =
    view.value === 'monthly'
      ? addMonths(anchor.value, direction)
      : addDays(anchor.value, direction * 7);
};

const goToday = () => {
  anchor.value = today;
  selected.value = today;
};

const openCreate = () => {
  editingContent.value = null;
  isDialogOpen.value = true;
};

const openReschedule = (item: ScheduledContent) => {
  editingContent.value = item;
  isDialogOpen.value = true;
};

const closeDialog = () => {
  isDialogOpen.value = false;
};

const saveSchedule = (payload: ScheduleForm) => {
  if (editingContent.value) {
    Object.assign(editingContent.value, payload);
  } else {
    contents.value.push({ id: String(Date.now()), ...payload });
  }

  // Tampilkan hasilnya: pilih tanggalnya dan arahkan kalender ke sana.
  selected.value = payload.date;
  anchor.value = payload.date;
  closeDialog();
};
</script>

<template>
  <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
    <CalendarHeader @create="openCreate" />

    <CalendarToolbar
      v-model:view="view"
      :title="periodTitle"
      @prev="shiftPeriod(-1)"
      @next="shiftPeriod(1)"
      @today="goToday"
    />

    <CalendarMonthView
      v-if="view === 'monthly'"
      :anchor="anchor"
      :selected="selected"
      :today="today"
      :contents-by-date="contentsByDate"
      @select="selected = $event"
    />
    <CalendarWeekView v-else :anchor="anchor" :today="today" :contents-by-date="contentsByDate" />

    <CalendarDayPanel
      :date="selected"
      :items="selectedItems"
      @create="openCreate"
      @reschedule="openReschedule"
    />

    <ScheduleFormDialog
      :is-open="isDialogOpen"
      :schedule="editingContent"
      :default-date="selected"
      @close="closeDialog"
      @submit="saveSchedule"
    />
  </div>
</template>
