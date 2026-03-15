<script setup lang="ts">
import type { AsTag } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { cn } from "@/utils/cn";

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
