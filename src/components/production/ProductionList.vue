<script lang="ts" setup>
import { formatFullDate } from '@/lib/date';
import {
  getProgress,
  productionPriorityLabels,
  productionStatusLabels,
  type ProductionTask,
} from '@/data/production';
import { priorityClasses, statusClasses } from '@/components/production/styles';

defineProps<{
  tasks: ProductionTask[];
}>();

const emit = defineEmits<{
  open: [id: string];
}>();

const columns = ['Title', 'Platform', 'Status', 'Priority', 'Due Date', 'Progress'];

const isComplete = (task: ProductionTask) => {
  const { done, total } = getProgress(task);
  return total > 0 && done === total;
};
</script>

<template>
  <section id="list-view" role="tabpanel" aria-label="Production list table">
    <div class="border-border bg-card w-full overflow-x-auto rounded-lg border shadow-sm">
      <table class="w-full border-collapse text-left">
        <thead class="bg-surface-container border-border border-b">
          <tr>
            <th
              v-for="(column, index) in columns"
              :key="column"
              scope="col"
              :class="[
                'text-muted-foreground px-4 py-3',
                index === columns.length - 1 ? 'text-right' : '',
              ]"
            >
              <span class="text-label-md">{{ column }}</span>
            </th>
          </tr>
        </thead>

        <tbody class="divide-border divide-y">
          <tr v-if="!tasks.length">
            <td
              :colspan="columns.length"
              class="text-body-md text-muted-foreground px-4 py-8 text-center"
            >
              No production tasks match your filters.
            </td>
          </tr>

          <tr
            v-for="task in tasks"
            :key="task.id"
            class="hover:bg-surface-container-low transition-state cursor-pointer"
            @click="emit('open', task.id)"
          >
            <td class="text-foreground px-4 py-3">
              <button
                type="button"
                class="text-body-md focus-visible:ring-ring cursor-pointer rounded-sm text-left focus-visible:ring-2 focus-visible:outline-none"
                @click.stop="emit('open', task.id)"
              >
                {{ task.title }}
              </button>
            </td>
            <td class="text-body-md text-muted-foreground px-4 py-3">{{ task.platform }}</td>
            <td class="px-4 py-3">
              <span :class="['text-label-sm rounded-full px-2 py-1', statusClasses[task.status]]">
                {{ productionStatusLabels[task.status] }}
              </span>
            </td>
            <td class="px-4 py-3">
              <span
                :class="['text-label-sm rounded-full px-2 py-1', priorityClasses[task.priority]]"
              >
                {{ productionPriorityLabels[task.priority] }}
              </span>
            </td>
            <td class="text-body-sm text-muted-foreground px-4 py-3 tabular-nums">
              {{ formatFullDate(task.dueDate) }}
            </td>
            <td class="px-4 py-3 text-right tabular-nums">
              <span
                :class="['text-label-md', isComplete(task) ? 'text-success' : 'text-foreground']"
              >
                {{ getProgress(task).done }}/{{ getProgress(task).total }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
