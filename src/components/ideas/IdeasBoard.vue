<script lang="ts" setup>
import { computed, ref } from 'vue';
import { Lightbulb } from '@lucide/vue';
import { contentIdeas, type ContentIdea, type IdeaPlatform, type IdeaStatus } from '@/data/ideas';
import IdeasHeader from '@/components/ideas/IdeasHeader.vue';
import IdeasFilters from '@/components/ideas/IdeasFilters.vue';
import IdeasCard from '@/components/ideas/IdeasCard.vue';
import IdeaFormDialog, { type IdeaForm } from '@/components/ideas/IdeaFormDialog.vue';

// State disimpan di memori. Belum ada persistensi (API/database).
const ideas = ref<ContentIdea[]>(contentIdeas.map((idea) => ({ ...idea })));

const query = ref('');
const category = ref('all');
const platform = ref<IdeaPlatform | 'all'>('all');
const status = ref<Exclude<IdeaStatus, 'archived'> | 'all'>('all');

const isDialogOpen = ref(false);
const editingIdea = ref<ContentIdea | null>(null);

const categories = computed(() => {
  const map = new Map<string, ContentIdea['category']>();
  ideas.value.forEach((idea) => map.set(idea.category.id, idea.category));
  return Array.from(map.values());
});

const filteredIdeas = computed(() => {
  const q = query.value.trim().toLowerCase();

  return ideas.value.filter((idea) => {
    if (idea.status === 'archived') return false;
    if (category.value !== 'all' && idea.category.id !== category.value) return false;
    if (platform.value !== 'all' && idea.platform !== platform.value) return false;
    if (status.value !== 'all' && idea.status !== status.value) return false;
    if (!q) return true;

    return [idea.title, idea.description, idea.category.name, idea.platform]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });
});

const openNewIdea = () => {
  editingIdea.value = null;
  isDialogOpen.value = true;
};

const openEditIdea = (idea: ContentIdea) => {
  editingIdea.value = idea;
  isDialogOpen.value = true;
};

const closeDialog = () => {
  isDialogOpen.value = false;
};

const saveIdea = (payload: IdeaForm) => {
  const selectedCategory = categories.value.find((item) => item.id === payload.categoryId);
  if (!selectedCategory) return;

  const now = new Date().toISOString();

  if (editingIdea.value) {
    Object.assign(editingIdea.value, {
      title: payload.title,
      description: payload.description,
      platform: payload.platform,
      category: selectedCategory,
      updatedAt: now,
    });
  } else {
    ideas.value.unshift({
      id: String(Date.now()),
      title: payload.title,
      description: payload.description,
      platform: payload.platform,
      category: selectedCategory,
      status: 'inbox',
      priority: 'medium',
      updatedAt: now,
    });
  }

  closeDialog();
};

const moveToProduction = (id: string) => {
  const idea = ideas.value.find((item) => item.id === id);
  if (idea) idea.status = 'in_production';
};

const clearFilters = () => {
  query.value = '';
  category.value = 'all';
  platform.value = 'all';
  status.value = 'all';
};
</script>

<template>
  <div class="mx-auto flex w-full max-w-7xl flex-col gap-6">
    <IdeasHeader @add="openNewIdea" />

    <IdeasFilters
      v-model:query="query"
      v-model:category="category"
      v-model:platform="platform"
      v-model:status="status"
      :categories="categories"
    />

    <section
      v-if="filteredIdeas.length"
      aria-label="Content ideas list"
      class="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      <IdeasCard
        v-for="idea in filteredIdeas"
        :key="idea.id"
        :idea="idea"
        @edit="openEditIdea"
        @move="moveToProduction"
      />
    </section>

    <section
      v-else
      class="border-border bg-card flex flex-col items-center gap-3 rounded-lg border p-12 text-center"
    >
      <span
        class="bg-primary-container text-on-primary-container flex size-12 items-center justify-center rounded-full"
      >
        <Lightbulb class="size-6" aria-hidden="true" />
      </span>
      <h3 class="text-title-lg text-foreground">No matching ideas</h3>
      <p class="text-body-md text-muted-foreground max-w-md">
        Try clearing your search or filters, or capture a new content idea right now.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          class="border-border bg-card text-foreground text-label-lg hover:bg-muted transition-state cursor-pointer rounded-md border px-4 py-2"
          @click="clearFilters"
        >
          Clear filters
        </button>
        <button
          type="button"
          class="bg-primary text-primary-foreground text-label-lg cursor-pointer rounded-md px-4 py-2 hover:opacity-90"
          @click="openNewIdea"
        >
          Add New Idea
        </button>
      </div>
    </section>

    <IdeaFormDialog
      :is-open="isDialogOpen"
      :categories="categories"
      :idea="editingIdea"
      @close="closeDialog"
      @submit="saveIdea"
    />
  </div>
</template>
