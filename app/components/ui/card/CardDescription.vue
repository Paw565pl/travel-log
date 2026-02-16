<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "@/utils/cn";
import type { AsTag } from "reka-ui";

const props = defineProps<{
  as?: AsTag;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <component
    :is="props.as || 'p'"
    data-slot="card-description"
    :class="cn('text-sm text-muted-foreground', props.class)"
  >
    <slot />
  </component>
</template>
