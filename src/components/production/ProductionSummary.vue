<script lang="ts" setup>
import { computed } from 'vue';
import type { ProductionTask } from '@/data/production';

const props = defineProps<{
  tasks: ProductionTask[];
}>();

const cards = computed(() => {
  const count = (status: ProductionTask['status']) =>
    props.tasks.filter((task) => task.status === status).length;

  return [
    { label: 'Total Production', value: props.tasks.length, valueClass: 'text-foreground' },
    { label: 'To Do', value: count('todo'), valueClass: 'text-foreground' },
    { label: 'In Progress', value: count('in_progress'), valueClass: 'text-primary' },
    { label: 'Completed', value: count('completed'), valueClass: 'text-success' },
  ];
});
</script>

<template>
  <section
    aria-label="Production summary"
    class="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4"
  >
    <article
      v-for="card in cards"
      :key="card.label"
      class="border-border bg-card flex h-full flex-col justify-between gap-2 rounded-lg border p-4 shadow-sm"
    >
      <span class="text-label-md text-muted-foreground">{{ card.label }}</span>
      <span :class="['text-headline-lg tabular-nums', card.valueClass]">{{ card.value }}</span>
    </article>
  </section>
</template>
