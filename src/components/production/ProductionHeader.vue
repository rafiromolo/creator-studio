<script lang="ts" setup>
import { Plus } from '@lucide/vue';

const emit = defineEmits<{
    create: [];
}>();
</script>

<template>
    <section aria-label="Page header" class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div class="flex flex-col gap-1">
            <h2 class="text-headline-lg text-foreground">Production Pipeline</h2>
            <p class="text-body-md text-muted-foreground">
                Track scripting, filming, editing, and review tasks until content is ready to schedule.
            </p>
        </div>

        <button
            type="button"
            class="bg-primary text-primary-foreground text-label-lg transition-state focus-visible:ring-ring focus-visible:ring-offset-background inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]"
            @click="emit('create')"
            >
            <Plus class="size-4" aria-hidden="true" />
            <span>New Production</span>
        </button>
    </section>
</template>