<script lang="ts" setup>
import {
  productionStatusLabels,
  type ProductionStatus,
  type ProductionTask,
} from '@/data/production';
import { columnCountClasses } from '@/components/production/styles';
import ProductionCard from '@/components/production/ProductionCard.vue';

defineProps<{
  status: ProductionStatus;
  tasks: ProductionTask[];
}>();

const emit = defineEmits<{
  open: [id: string];
}>();
</script>

<template>
  <div class="bg-surface-container border-border flex flex-col gap-3 rounded-lg border p-4">
    <header class="flex items-center justify-between">
      <h3 class="text-title-md text-foreground">{{ productionStatusLabels[status] }}</h3>
      <span
        :class="[
          'inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2',
          columnCountClasses[status],
        ]"
        :aria-label="`${tasks.length} tasks`"
      >
        <span class="text-label-sm tabular-nums">{{ tasks.length }}</span>
      </span>
    </header>

    <div class="flex flex-col gap-3">
      <p v-if="!tasks.length" class="text-body-sm text-muted-foreground py-2 text-center">
        No tasks here
      </p>
      <ProductionCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @open="emit('open', $event)"
      />
    </div>
  </div>
</template>
