<script lang="ts" setup>
import { computed, ref } from 'vue';
import {
  buildChecklist,
  productionPriorityLabels,
  productionStatusLabels,
  productionStatuses,
  productionTasks,
  type ProductionPlatform,
  type ProductionPriority,
  type ProductionStatus,
  type ProductionTask,
} from '@/data/production';
import ProductionHeader from '@/components/production/ProductionHeader.vue';
import ProductionSummary from '@/components/production/ProductionSummary.vue';
import ProductionToolbar, {
  type ProductionView,
} from '@/components/production/ProductionToolbar.vue';
import ProductionColumn from '@/components/production/ProductionColumn.vue';
import ProductionList from '@/components/production/ProductionList.vue';
import ProductionDetailDialog from '@/components/production/ProductionDetailDialog.vue';
import NewProductionDialog, {
  type NewProductionForm,
} from '@/components/production/NewProductionDialog.vue';

// State disimpan di memori. Belum ada persistensi (API/database).
const tasks = ref<ProductionTask[]>(
  productionTasks.map((task) => ({
    ...task,
    checklist: task.checklist.map((item) => ({ ...item })),
  }))
);

const query = ref('');
const platform = ref<ProductionPlatform | 'all'>('all');
const priority = ref<ProductionPriority | 'all'>('all');
const view = ref<ProductionView>('board');

const selectedId = ref<string | null>(null);
const isNewDialogOpen = ref(false);

const filteredTasks = computed(() => {
  const q = query.value.trim().toLowerCase();

  return tasks.value.filter((task) => {
    if (platform.value !== 'all' && task.platform !== platform.value) return false;
    if (priority.value !== 'all' && task.priority !== priority.value) return false;
    if (!q) return true;

    return [
      task.title,
      task.description,
      task.platform,
      task.format ?? '',
      productionPriorityLabels[task.priority],
      productionStatusLabels[task.status],
    ]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });
});

const tasksByStatus = computed(() => {
  const groups = {} as Record<ProductionStatus, ProductionTask[]>;
  productionStatuses.forEach((status) => {
    groups[status] = filteredTasks.value.filter((task) => task.status === status);
  });
  return groups;
});

const selectedTask = computed(
  () => tasks.value.find((task) => task.id === selectedId.value) ?? null
);

const openDetail = (id: string) => {
  selectedId.value = id;
};

const closeDetail = () => {
  selectedId.value = null;
};

const toggleChecklistItem = (itemId: string) => {
  const item = selectedTask.value?.checklist.find((entry) => entry.id === itemId);
  if (item) item.done = !item.done;
};

const createProduction = (payload: NewProductionForm) => {
  const id = `prod-${Date.now()}`;

  tasks.value.unshift({
    id,
    title: payload.title,
    description: '',
    platform: payload.platform,
    priority: payload.priority,
    status: 'todo',
    dueDate: payload.dueDate,
    checklist: buildChecklist(id),
  });

  // Pastikan tugas baru terlihat, bukan tersembunyi oleh filter yang sedang aktif.
  query.value = '';
  platform.value = 'all';
  priority.value = 'all';
  isNewDialogOpen.value = false;
};
</script>

<template>
  <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
    <ProductionHeader @create="isNewDialogOpen = true" />

    <ProductionSummary :tasks="tasks" />

    <ProductionToolbar
      v-model:query="query"
      v-model:platform="platform"
      v-model:priority="priority"
      v-model:view="view"
    />

    <section
      v-if="view === 'board'"
      id="board-view"
      role="tabpanel"
      aria-label="Production Kanban board"
      class="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-4"
    >
      <ProductionColumn
        v-for="status in productionStatuses"
        :key="status"
        :status="status"
        :tasks="tasksByStatus[status]"
        @open="openDetail"
      />
    </section>

    <ProductionList v-else :tasks="filteredTasks" @open="openDetail" />

    <ProductionDetailDialog
      :is-open="!!selectedTask"
      :task="selectedTask"
      @close="closeDetail"
      @toggle="toggleChecklistItem"
    />

    <NewProductionDialog
      :is-open="isNewDialogOpen"
      @close="isNewDialogOpen = false"
      @submit="createProduction"
    />
  </div>
</template>
