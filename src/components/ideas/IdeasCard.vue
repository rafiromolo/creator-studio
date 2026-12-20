<script lang="ts" setup>
import { computed } from 'vue';
import { ArrowRight, CircleCheck } from '@lucide/vue';
import { ideaStatusLabels, type ContentIdea, type IdeaStatus } from '@/data/ideas';

const props = defineProps<{
  idea: ContentIdea;
}>();

const emit = defineEmits<{
  edit: [idea: ContentIdea];
  move: [id: string];
}>();

const badgeClasses: Record<IdeaStatus, string> = {
  inbox: 'bg-surface-container text-muted-foreground',
  in_development: 'bg-secondary text-secondary-foreground',
  ready: 'bg-primary-container text-on-primary-container',
  in_production: 'bg-success text-success-foreground',
  archived: 'bg-surface-container text-muted-foreground',
};

// UTC agar hasil render server dan browser sama (menghindari hydration mismatch).
const formattedDate = computed(() =>
  new Date(props.idea.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
);

const isInProduction = computed(() => props.idea.status === 'in_production');
</script>

<template>
  <article
    class="border-border bg-card flex h-full flex-col justify-between gap-4 rounded-lg border p-6 shadow-sm"
  >
    <div class="flex flex-col gap-3">
      <header class="flex items-start justify-between gap-2">
        <span
          role="status"
          :class="[
            'inline-flex items-center gap-1 rounded-full px-2 py-1',
            badgeClasses[idea.status],
          ]"
        >
          <CircleCheck v-if="isInProduction" class="size-3" aria-hidden="true" />
          <span class="text-label-sm">{{ ideaStatusLabels[idea.status] }}</span>
        </span>
        <span class="text-body-sm text-muted-foreground">{{ formattedDate }}</span>
      </header>

      <div class="flex flex-col gap-1">
        <h3 class="text-title-lg text-foreground">{{ idea.title }}</h3>
        <p class="text-body-md text-muted-foreground">{{ idea.description }}</p>
      </div>

      <div class="flex flex-wrap items-center gap-2 pt-1">
        <span class="text-label-sm bg-surface-container text-muted-foreground rounded-md px-2 py-1">
          {{ idea.category.name }}
        </span>
        <span class="text-label-sm bg-surface-container text-muted-foreground rounded-md px-2 py-1">
          {{ idea.platform }}
        </span>
      </div>
    </div>

    <footer class="border-border flex items-center justify-between gap-2 border-t pt-3">
      <button
        type="button"
        class="border-border bg-card text-foreground text-label-md hover:bg-muted transition-state focus-visible:ring-ring inline-flex cursor-pointer items-center gap-1 rounded-md border px-3 py-1 focus-visible:ring-2 focus-visible:outline-none"
        @click="emit('edit', idea)"
      >
        Edit
      </button>

      <span v-if="isInProduction" class="text-label-md text-success">Moved to Board</span>
      <button
        v-else
        type="button"
        class="bg-primary text-primary-foreground text-label-md transition-state focus-visible:ring-ring inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1 hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
        @click="emit('move', idea.id)"
      >
        <span>Move to Production</span>
        <ArrowRight class="size-3.5" aria-hidden="true" />
      </button>
    </footer>
  </article>
</template>
