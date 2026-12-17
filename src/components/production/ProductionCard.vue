<script lang="ts" setup>
import { computed } from 'vue';
import { formatMonthDay } from '@/lib/date';
import { getProgress, productionPriorityLabels, type ProductionTask } from '@/data/production';
import { priorityClasses, progressBarClasses } from '@/components/production/styles';

const props = defineProps<{
  task: ProductionTask;
}>();

const emit = defineEmits<{
  open: [id: string];
}>();

const progress = computed(() => getProgress(props.task));
const isCompleted = computed(() => props.task.status === 'completed');
</script>

<template>
  <article
    role="button"
    tabindex="0"
    :aria-label="`Open checklist for ${task.title}`"
    class="border-border bg-card hover:border-primary transition-state focus-visible:ring-ring flex cursor-pointer flex-col gap-3 rounded-md border p-4 focus-visible:ring-2 focus-visible:outline-none"
    @click="emit('open', task.id)"
    @keydown.enter.self.prevent="emit('open', task.id)"
    @keydown.space.self.prevent="emit('open', task.id)"
  >
    <div class="flex items-center justify-between gap-2">
      <span
        v-if="isCompleted"
        class="bg-success text-success-foreground text-label-sm rounded-full px-2 py-1"
      >
        Ready
      </span>
      <span
        v-else
        :class="['text-label-sm rounded-full px-2 py-1', priorityClasses[task.priority]]"
      >
        {{ productionPriorityLabels[task.priority] }}
      </span>
      <span class="text-body-sm text-muted-foreground tabular-nums">
        {{ formatMonthDay(task.dueDate) }}
      </span>
    </div>

    <div class="flex flex-col gap-1">
      <h3 class="text-title-md text-foreground">{{ task.title }}</h3>
      <p v-if="task.description" class="text-body-sm text-muted-foreground">
        {{ task.description }}
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <span class="text-label-sm bg-surface-container text-muted-foreground rounded-md px-2 py-1">
        {{ task.platform }}
      </span>
      <span
        v-if="task.format"
        class="text-label-sm bg-surface-container text-muted-foreground rounded-md px-2 py-1"
      >
        {{ task.format }}
      </span>
    </div>

    <div class="border-border flex flex-col gap-1 border-t pt-2">
      <div class="flex items-center justify-between">
        <span class="text-label-sm text-muted-foreground">Checklist</span>
        <span class="text-label-sm text-foreground tabular-nums">
          {{ progress.done }}/{{ progress.total }}
        </span>
      </div>
      <div
        role="progressbar"
        :aria-valuenow="progress.percent"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-label="`${task.title} checklist progress`"
        class="bg-surface-container h-1.5 w-full overflow-hidden rounded-full"
      >
        <div
          :class="['h-full', progressBarClasses[task.status]]"
          :style="{ width: `${progress.percent}%` }"
        />
      </div>
    </div>
  </article>
</template>
